import { CohereClientV2, type Cohere } from 'cohere-ai'

import { ProviderCompletionParams } from '../chat/index.js'
import {
  ConfigOptions,
  CompletionResponse,
  CompletionResponseChunk,
  StreamCompletionResponse,
} from '../userTypes/index.js'
import { getTimestamp } from './utils.js'

const usage = (value?: Cohere.Usage): CompletionResponse['usage'] => {
  const tokens = value?.tokens ?? value?.billedUnits
  if (tokens?.inputTokens === undefined || tokens.outputTokens === undefined) {
    return undefined
  }
  return {
    prompt_tokens: tokens.inputTokens,
    completion_tokens: tokens.outputTokens,
    total_tokens: tokens.inputTokens + tokens.outputTokens,
  }
}

const finishReason = (
  value?: Cohere.ChatFinishReason
): CompletionResponse['choices'][0]['finish_reason'] => {
  if (value === 'MAX_TOKENS') {
    return 'length'
  }
  if (value === 'TOOL_CALL') {
    return 'tool_calls'
  }
  if (value === 'ERROR' || value === 'TIMEOUT') {
    throw new Error(`Cohere generation failed: ${value}`)
  }
  return value ? 'stop' : 'unknown'
}

const toolCalls = (calls?: Cohere.ToolCallV2[]) =>
  calls?.map((call) => ({
    id: call.id,
    type: 'function' as const,
    function: {
      name: call.function?.name ?? '',
      arguments: call.function?.arguments ?? '',
    },
  }))

async function* streamResponse(
  events: AsyncIterable<Cohere.V2ChatStreamResponse>,
  body: ProviderCompletionParams<'cohere'>,
  opts: ConfigOptions
): StreamCompletionResponse {
  const created = getTimestamp()
  let id: string | null = null
  for await (const event of events) {
    let delta: CompletionResponseChunk['choices'][0]['delta'] = {}
    let finish: CompletionResponse['choices'][0]['finish_reason'] | null = null
    let tokens: CompletionResponse['usage']
    if (event.type === 'message-start') {
      id = event.id ?? null
    }
    if (event.type === 'content-delta') {
      const content = event.delta?.message?.content
      delta = {
        ...(content?.text !== undefined ? { content: content.text } : {}),
        ...(content?.thinking !== undefined
          ? { reasoning_content: content.thinking }
          : {}),
      }
    }
    if (event.type === 'tool-call-start') {
      const call = event.delta?.message?.toolCalls
      if (call) {
        delta = {
          tool_calls: [{ index: event.index ?? 0, ...toolCalls([call])![0] }],
        }
      }
    }
    if (event.type === 'tool-call-delta') {
      delta = {
        tool_calls: [
          {
            index: event.index ?? 0,
            function: {
              arguments:
                event.delta?.message?.toolCalls?.function?.arguments ?? '',
            },
          },
        ],
      }
    }
    if (event.type === 'message-end') {
      if (event.delta?.error) {
        throw new Error(event.delta.error)
      }
      finish = finishReason(event.delta?.finishReason)
      if (body.stream_options?.include_usage) {
        tokens = usage(event.delta?.usage)
      }
    }
    yield {
      id,
      created,
      model: body.model,
      object: 'chat.completion.chunk',
      choices: [{ index: 0, logprobs: null, finish_reason: finish, delta }],
      ...(tokens ? { usage: tokens } : {}),
      ...(opts.includeRawResponse ? { raw: event } : {}),
    }
  }
}

export const createCohereV2 = async (
  body: ProviderCompletionParams<'cohere'>,
  opts: ConfigOptions,
  apiKey: string
): Promise<CompletionResponse | StreamCompletionResponse> => {
  const client = new CohereClientV2({
    token: apiKey,
    baseUrl: opts.baseURL ?? undefined,
    fetch: opts.fetch,
    maxRetries: opts.maxRetries,
    timeoutInSeconds:
      typeof opts.timeout === 'number' ? opts.timeout / 1000 : undefined,
  })
  const messages = body.messages.map((message) => {
    if (message.role === 'function') {
      throw new Error('Use tool messages with tool_call_id for Cohere v2.')
    }
    const role = message.role === 'developer' ? 'system' : message.role
    const content =
      typeof message.content === 'string'
        ? message.content
        : Array.isArray(message.content)
        ? message.content
            .map((part) =>
              part.type === 'text'
                ? part.text
                : part.type === 'refusal'
                ? part.refusal
                : ''
            )
            .join('\n')
        : ''
    if (message.role === 'tool') {
      return { role, content, toolCallId: message.tool_call_id }
    }
    if (message.role === 'assistant') {
      return { role, content, toolCalls: message.tool_calls }
    }
    return { role, content }
  }) as Cohere.ChatMessages
  const input: Cohere.V2ChatRequest = {
    model: body.model,
    messages,
    maxTokens: body.max_tokens ?? undefined,
    temperature:
      typeof body.temperature === 'number' ? body.temperature / 2 : undefined,
    p: body.top_p ?? undefined,
    stopSequences:
      typeof body.stop === 'string' ? [body.stop] : body.stop ?? undefined,
    tools:
      body.tool_choice === 'none'
        ? undefined
        : body.tools?.map((tool) => ({
            ...tool,
            function: {
              ...tool.function,
              parameters: tool.function.parameters ?? {},
            },
          })),
    ...(body.tool_choice === 'required' ? { toolChoice: 'REQUIRED' } : {}),
    ...(body.tool_choice && typeof body.tool_choice === 'object'
      ? {
          tools: body.tools
            ?.filter(
              (tool) =>
                tool.function.name ===
                (body.tool_choice as { function: { name: string } }).function
                  .name
            )
            .map((tool) => ({
              ...tool,
              function: {
                ...tool.function,
                parameters: tool.function.parameters ?? {},
              },
            })),
          toolChoice: 'REQUIRED',
        }
      : {}),
    ...body.providerOptions,
  }
  if (body.stream) {
    return streamResponse(await client.chatStream(input), body, opts)
  }
  const response = await client.chat(input)
  const parts =
    typeof response.message.content === 'string'
      ? [{ type: 'text' as const, text: response.message.content }]
      : response.message.content ?? []
  const reasoning = parts
    .filter((part) => part.type === 'thinking')
    .map((part) => part.thinking)
    .join('')
  return {
    id: response.id,
    model: body.model,
    created: getTimestamp(),
    object: 'chat.completion',
    choices: [
      {
        index: 0,
        logprobs: null,
        finish_reason: finishReason(response.finishReason),
        message: {
          role: 'assistant',
          content: parts
            .filter((part) => part.type === 'text')
            .map((part) => part.text)
            .join(''),
          tool_calls: toolCalls(response.message.toolCalls),
          ...(reasoning ? { reasoning_content: reasoning } : {}),
        },
      },
    ],
    usage: usage(response.usage),
    ...(opts.includeRawResponse ? { raw: response } : {}),
  }
}
