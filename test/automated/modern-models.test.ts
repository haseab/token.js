import { beforeEach, describe, expect, it, vi } from 'vitest'

import { TokenJS, models } from '../../src/index'

const gemini = vi.hoisted(() => ({
  calls: [] as unknown[],
  response: {
    candidates: [
      {
        index: 0,
        content: {
          role: 'model',
          parts: [
            {
              text: 'private reasoning',
              thought: true,
              thoughtSignature: 'test-signature',
            },
            { text: 'Answer' },
          ],
        },
        finishReason: 'STOP',
      },
    ],
    usageMetadata: {
      promptTokenCount: 2,
      candidatesTokenCount: 1,
      thoughtsTokenCount: 3,
      totalTokenCount: 6,
    },
  },
}))
vi.mock('@google/genai', () => ({
  GoogleGenAI: vi.fn().mockImplementation(() => ({
    models: {
      generateContent: async (params: unknown) => {
        gemini.calls.push(params)
        return gemini.response
      },
      generateContentStream: async (params: unknown) => {
        gemini.calls.push(params)
        return (async function* () {
          yield gemini.response
        })()
      },
    },
  })),
}))

const messages = [
  { role: 'user' as const, content: 'Return JSON with an answer.' },
]
const completion = {
  id: 'test-response',
  object: 'chat.completion',
  model: 'future-model',
  created: 0,
  choices: [
    {
      index: 0,
      finish_reason: 'stop',
      message: { role: 'assistant', content: 'Answer', refusal: null },
      logprobs: null,
    },
  ],
  usage: { prompt_tokens: 2, completion_tokens: 1, total_tokens: 3 },
}
const claudeReply = {
  id: 'test-message',
  type: 'message',
  role: 'assistant',
  model: 'claude-sonnet-5-5',
  content: [
    { type: 'thinking', thinking: 'Reasoning', signature: 'test-signature' },
    { type: 'text', text: 'Answer' },
  ],
  stop_reason: 'end_turn',
  stop_sequence: null,
  usage: { input_tokens: 2, output_tokens: 3 },
}
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json' },
  })
const sse = (events: unknown[]) =>
  new Response(
    events
      .map(
        (event) =>
          `${
            typeof event === 'object' && event !== null && 'type' in event
              ? `event: ${event.type}\n`
              : ''
          }data: ${JSON.stringify(event)}\n\n`
      )
      .join(''),
    { headers: { 'content-type': 'text/event-stream' } }
  )

beforeEach(() => {
  gemini.calls.length = 0
})

describe('current model catalogs', () => {
  it.each([
    ['openai', 'gpt-6.1-terra'],
    ['openai', 'gpt-6.2-sol'],
    ['anthropic', 'claude-sonnet-5-5'],
    ['anthropic', 'claude-haiku-5-5'],
    ['gemini', 'gemini-4-hydrogen'],
    ['ai21', 'jamba-mini-2'],
    ['cohere', 'command-a-plus-05-2026'],
    ['bedrock', 'anthropic.claude-sonnet-5-5'],
    ['mistral', 'mistral-large-4-0'],
    ['groq', 'openai/gpt-oss-120b'],
    ['perplexity', 'sonar'],
  ] as const)('includes %s / %s', (provider, model) => {
    expect(models[provider].models).toContain(model)
  })
})

describe('thin OpenAI-compatible requests', () => {
  it('accepts unlisted IDs, forwards reasoning and native fields, and preserves input', async () => {
    let body: Record<string, unknown> = {}
    const fetch = vi.fn(async (_input, init) => {
      body = JSON.parse(String(init?.body))
      return json(completion)
    })
    const client = new TokenJS({ apiKey: 'test-key', fetch, maxRetries: 0 })
    const input = Object.freeze({
      provider: 'openai' as const,
      model: 'future-model',
      messages,
      reasoning_effort: 'low',
      max_completion_tokens: 128,
      providerOptions: { verbosity: 'low' },
    })
    const response = await client.chat.completions.create(input)
    expect(response.choices[0].message.content).toBe('Answer')
    expect(body).toEqual({
      model: 'future-model',
      messages,
      reasoning_effort: 'low',
      max_completion_tokens: 128,
      verbosity: 'low',
    })
    expect(input.provider).toBe('openai')
    expect(input.providerOptions).toEqual({ verbosity: 'low' })
  })

  it.each(['groq', 'openrouter', 'perplexity', 'openai-compatible'] as const)(
    'forwards native fields through %s without wrapper metadata',
    async (provider) => {
      let request: Record<string, unknown> = {}
      const client = new TokenJS({
        apiKey: 'test-key',
        baseURL: 'https://api.example.com/v1',
        maxRetries: 0,
        fetch: async (_input, init) => {
          request = JSON.parse(String(init?.body))
          return json(completion)
        },
      })
      await client.chat.completions.create({
        provider,
        model: 'future-model',
        messages,
        providerOptions: {
          model: 'native-override',
          reasoning_effort: 'high',
          custom_field: true,
        },
      })
      expect(request).toMatchObject({
        model: 'native-override',
        reasoning_effort: 'high',
        custom_field: true,
      })
      expect(request).not.toHaveProperty('providerOptions')
      expect(request).not.toHaveProperty('provider')
    }
  )

  it('supports explicit strict validation without making a provider request', async () => {
    const fetch = vi.fn()
    const client = new TokenJS({
      apiKey: 'test-key',
      fetch,
      strictModelValidation: true,
    })
    await expect(
      client.chat.completions.create({
        provider: 'openai',
        model: 'future-model',
        messages,
      })
    ).rejects.toThrow("Invalid 'model' field")
    expect(fetch).not.toHaveBeenCalled()
  })

  it('rejects HTTP failures before yielding a stream', async () => {
    const client = new TokenJS({
      apiKey: 'test-key',
      maxRetries: 0,
      fetch: async () => json({ error: { message: 'model unavailable' } }, 404),
    })
    await expect(
      client.chat.completions.create({
        provider: 'openai',
        model: 'gpt-6.1-terra',
        messages,
        stream: true,
      })
    ).rejects.toHaveProperty('status', 404)
  })

  it('preserves native OpenAI streaming events and usage', async () => {
    const event = {
      id: 'test',
      object: 'chat.completion.chunk',
      model: 'gpt-6.1-terra',
      created: 0,
      choices: [
        {
          index: 0,
          delta: { content: 'Answer' },
          finish_reason: null,
          logprobs: null,
        },
      ],
      usage: completion.usage,
    }
    const client = new TokenJS({
      apiKey: 'test-key',
      fetch: async () => sse([event]),
    })
    const chunks = []
    for await (const chunk of await client.chat.completions.create({
      provider: 'openai',
      model: 'gpt-6.1-terra',
      messages,
      stream: true,
      stream_options: { include_usage: true },
    })) {
      chunks.push(chunk)
    }
    expect(chunks).toEqual([event])
  })
})

describe('Claude thinking and native API compatibility', () => {
  it('forwards between-tools, effort, and native options without exposing thinking as answer text', async () => {
    let body: Record<string, unknown> = {}
    const client = new TokenJS({
      apiKey: 'test-key',
      includeRawResponse: true,
      fetch: async (_input, init) => {
        body = JSON.parse(String(init?.body))
        return json(claudeReply)
      },
    })
    const response = await client.chat.completions.create({
      provider: 'anthropic',
      model: 'claude-sonnet-5-5',
      messages,
      max_tokens: 8192,
      thinking: { type: 'between_tools' },
      output_config: { effort: 'low' },
      providerOptions: { metadata: { user_id: 'test-user' } },
    })
    expect(body.thinking).toEqual({ type: 'between_tools' })
    expect(body.output_config).toEqual({ effort: 'low' })
    expect(body.metadata).toEqual({ user_id: 'test-user' })
    expect(body).not.toHaveProperty('providerOptions')
    expect(body).not.toHaveProperty('temperature')
    expect(response.choices[0].message.content).toBe('Answer')
    expect(response.choices[0].message.reasoning_content).toBe('Reasoning')
    expect(response.raw).toEqual(claudeReply)
  })

  it('keeps thinking, signatures, answer deltas, and usage distinct in a real SDK stream', async () => {
    const events = [
      {
        type: 'message_start',
        message: {
          ...claudeReply,
          content: [],
          stop_reason: null,
          usage: { input_tokens: 2, output_tokens: 0 },
        },
      },
      {
        type: 'content_block_start',
        index: 0,
        content_block: { type: 'thinking', thinking: '', signature: '' },
      },
      {
        type: 'content_block_delta',
        index: 0,
        delta: { type: 'thinking_delta', thinking: 'Reasoning' },
      },
      {
        type: 'content_block_delta',
        index: 0,
        delta: { type: 'signature_delta', signature: 'test-signature' },
      },
      {
        type: 'content_block_start',
        index: 1,
        content_block: { type: 'text', text: '' },
      },
      {
        type: 'content_block_delta',
        index: 1,
        delta: { type: 'text_delta', text: 'Answer' },
      },
      {
        type: 'message_delta',
        delta: { stop_reason: 'end_turn', stop_sequence: null },
        usage: { output_tokens: 3 },
      },
      { type: 'message_stop' },
    ]
    const client = new TokenJS({
      apiKey: 'test-key',
      includeRawResponse: true,
      fetch: async () => sse(events),
    })
    const chunks = []
    for await (const chunk of await client.chat.completions.create({
      provider: 'anthropic',
      model: 'claude-sonnet-5-5',
      messages,
      stream: true,
      thinking: { type: 'adaptive' },
      stream_options: { include_usage: true },
    })) {
      chunks.push(chunk)
    }
    expect(chunks.map((c) => c.choices[0].delta.content ?? '').join('')).toBe(
      'Answer'
    )
    expect(
      chunks.map((c) => c.choices[0].delta.reasoning_content ?? '').join('')
    ).toBe('Reasoning')
    expect(
      chunks.some((c) => JSON.stringify(c.raw).includes('test-signature'))
    ).toBe(true)
    expect(chunks.find((c) => c.usage)?.usage).toEqual({
      prompt_tokens: 2,
      completion_tokens: 3,
      total_tokens: 5,
    })
  })

  it('translates JSON schema and counts cache tokens in prompt usage', async () => {
    let request: Record<string, unknown> = {}
    const schema = {
      type: 'object',
      properties: { answer: { type: 'string' } },
      required: ['answer'],
      additionalProperties: false,
    }
    const client = new TokenJS({
      apiKey: 'test-key',
      fetch: async (_input, init) => {
        request = JSON.parse(String(init?.body))
        return json({
          ...claudeReply,
          usage: {
            input_tokens: 2,
            cache_creation_input_tokens: 3,
            cache_read_input_tokens: 5,
            output_tokens: 7,
          },
        })
      },
    })
    const response = await client.chat.completions.create({
      provider: 'anthropic',
      model: 'claude-sonnet-5-5',
      messages,
      response_format: {
        type: 'json_schema',
        json_schema: { name: 'answer', schema },
      },
      output_config: { effort: 'low' },
    })
    expect(request.output_config).toEqual({
      effort: 'low',
      format: { type: 'json_schema', schema },
    })
    expect(response.usage).toEqual({
      prompt_tokens: 10,
      completion_tokens: 7,
      total_tokens: 17,
    })
  })

  it('surfaces Claude HTTP errors before returning a stream', async () => {
    const client = new TokenJS({
      apiKey: 'test-key',
      maxRetries: 0,
      fetch: async () =>
        json(
          {
            type: 'error',
            error: { type: 'not_found_error', message: 'model unavailable' },
          },
          404
        ),
    })
    await expect(
      client.chat.completions.create({
        provider: 'anthropic',
        model: 'claude-sonnet-5-5',
        messages,
        stream: true,
      })
    ).rejects.toHaveProperty('status', 404)
  })
})

describe('modern Gemini generation', () => {
  it('merges native thinking config, supports JSON schema, and retains raw signatures', async () => {
    const client = new TokenJS({ apiKey: 'test-key', includeRawResponse: true })
    const response = await client.chat.completions.create({
      provider: 'gemini',
      model: 'gemini-4-hydrogen',
      messages,
      response_format: {
        type: 'json_schema',
        json_schema: { name: 'answer', schema: { type: 'object' } },
      },
      providerOptions: { config: { thinkingConfig: { thinkingLevel: 'low' } } },
    })
    expect(gemini.calls[0]).toMatchObject({
      config: {
        responseMimeType: 'application/json',
        responseJsonSchema: { type: 'object' },
        thinkingConfig: { thinkingLevel: 'low' },
      },
    })
    expect(response.choices[0].message.content).toBe('Answer')
    expect(response.choices[0].message.reasoning_content).toBe(
      'private reasoning'
    )
    expect(response.usage).toEqual({
      prompt_tokens: 2,
      completion_tokens: 4,
      total_tokens: 6,
    })
    expect(response.raw).toEqual(gemini.response)
  })

  it('converts modern stream objects without requiring the deprecated text() helper', async () => {
    const client = new TokenJS({ apiKey: 'test-key', includeRawResponse: true })
    const chunks = []
    for await (const chunk of await client.chat.completions.create({
      provider: 'gemini',
      model: 'gemini-4-hydrogen',
      messages,
      stream: true,
    })) {
      chunks.push(chunk)
    }
    expect(chunks[0].choices[0].delta.content).toBe('Answer')
    expect(chunks[0].choices[0].delta.reasoning_content).toBe(
      'private reasoning'
    )
    expect(chunks[0].raw).toEqual(gemini.response)
  })
})

describe('modern Cohere v2 chat', () => {
  const reply = {
    id: 'test-cohere',
    finish_reason: 'COMPLETE',
    message: {
      role: 'assistant',
      content: [
        { type: 'thinking', thinking: 'Reasoning' },
        { type: 'text', text: 'Answer' },
      ],
    },
    usage: {
      tokens: { input_tokens: 2, output_tokens: 3 },
      billed_units: { input_tokens: 1, output_tokens: 3 },
    },
  }
  it('uses v2 messages and native thinking options, preserving usage and reasoning', async () => {
    let request: Record<string, unknown> = {}
    let url = ''
    const client = new TokenJS({
      apiKey: 'test-key',
      includeRawResponse: true,
      maxRetries: 0,
      fetch: async (input, init) => {
        url = String(input)
        request = JSON.parse(String(init?.body))
        return json(reply)
      },
    })
    const response = await client.chat.completions.create({
      provider: 'cohere',
      model: 'command-a-reasoning-08-2025',
      messages,
      providerOptions: { thinking: { type: 'enabled', token_budget: 1000 } },
    })
    expect(url).toContain('/v2/chat')
    expect(request.messages).toEqual(messages)
    expect(request.thinking).toEqual({ type: 'enabled', token_budget: 1000 })
    expect(response.choices[0].message.content).toBe('Answer')
    expect(response.choices[0].message.reasoning_content).toBe('Reasoning')
    expect(response.usage).toEqual({
      prompt_tokens: 2,
      completion_tokens: 3,
      total_tokens: 5,
    })
    expect(response.raw).toBeDefined()
    expect(messages).toHaveLength(1)
  })

  it('converts v2 thinking, tool calls and final usage from the real SDK stream', async () => {
    const events = [
      {
        type: 'message-start',
        id: 'test-cohere',
        delta: { message: { role: 'assistant' } },
      },
      {
        type: 'content-delta',
        index: 0,
        delta: { message: { content: { thinking: 'Reasoning' } } },
      },
      {
        type: 'content-delta',
        index: 1,
        delta: { message: { content: { text: 'Answer' } } },
      },
      {
        type: 'tool-call-start',
        index: 0,
        delta: {
          message: {
            tool_calls: {
              id: 'test-tool',
              type: 'function',
              function: { name: 'lookup', arguments: '' },
            },
          },
        },
      },
      {
        type: 'tool-call-delta',
        index: 0,
        delta: { message: { tool_calls: { function: { arguments: '{}' } } } },
      },
      {
        type: 'message-end',
        delta: { finish_reason: 'TOOL_CALL', usage: reply.usage },
      },
    ]
    const client = new TokenJS({
      apiKey: 'test-key',
      includeRawResponse: true,
      maxRetries: 0,
      fetch: async () => sse(events),
    })
    const chunks = []
    for await (const chunk of await client.chat.completions.create({
      provider: 'cohere',
      model: 'command-a-reasoning-08-2025',
      messages,
      stream: true,
      stream_options: { include_usage: true },
    })) {
      chunks.push(chunk)
    }
    expect(chunks.map((c) => c.choices[0].delta.content ?? '').join('')).toBe(
      'Answer'
    )
    expect(
      chunks.map((c) => c.choices[0].delta.reasoning_content ?? '').join('')
    ).toBe('Reasoning')
    expect(
      chunks.find((c) => c.choices[0].delta.tool_calls)?.choices[0].delta
        .tool_calls?.[0].function?.name
    ).toBe('lookup')
    expect(chunks.at(-1)?.choices[0].finish_reason).toBe('tool_calls')
    expect(chunks.at(-1)?.usage?.total_tokens).toBe(5)
  })

  it('rejects Cohere HTTP errors before returning a stream', async () => {
    const client = new TokenJS({
      apiKey: 'test-key',
      maxRetries: 0,
      fetch: async () => json({ message: 'model unavailable' }, 404),
    })
    await expect(
      client.chat.completions.create({
        provider: 'cohere',
        model: 'command-a-plus-05-2026',
        messages,
        stream: true,
      })
    ).rejects.toThrow()
  })
})
