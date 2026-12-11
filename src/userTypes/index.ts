/**
 * These types are explicitly intended to be imported by the user. We keep them separate for clarity
 * and so that they can be easily imported and used alongside the primary LLM class.
 */
import { ClientOptions } from 'openai'
import {
  ChatCompletion,
  ChatCompletionChunk,
  ChatCompletionTool as OpenAIChatCompletionTool,
  ChatCompletionMessageParam as OpenAICompletionMessageParam,
} from 'openai/resources/index'

export type ConfigOptions = Pick<
  ClientOptions,
  'apiKey' | 'baseURL' | 'timeout' | 'maxRetries'
> & {
  fetch?: typeof globalThis.fetch
  /** Defer unknown model IDs to providers unless explicitly enabled. */
  strictModelValidation?: boolean
  /** Include native responses/events for provider-specific data. */
  includeRawResponse?: boolean
  bedrock?: {
    region?: string
    accessKeyId?: string
    secretAccessKey?: string
  }
}

export type ChatCompletionChoice = Omit<
  ChatCompletion.Choice,
  'finish_reason' | 'message'
> & {
  message: Omit<ChatCompletion.Choice['message'], 'refusal'> & {
    refusal?: string | null
    reasoning_content?: string
  }
  finish_reason: ChatCompletion.Choice['finish_reason'] | 'unknown'
}

export type ChatCompletionChunkChoice = Omit<
  ChatCompletionChunk.Choice,
  'finish_reason'
> & {
  delta: ChatCompletionChunk.Choice['delta'] & { reasoning_content?: string }
  finish_reason: ChatCompletionChunk.Choice['finish_reason'] | 'unknown'
}

type CompletionResponseFields = 'created' | 'model' | 'usage' | 'object'
export type CompletionResponse = Pick<
  ChatCompletion,
  CompletionResponseFields
> & {
  raw?: unknown
  id: string | null
  choices: Array<ChatCompletionChoice>
}
export type CompletionResponseChunk = Pick<
  ChatCompletionChunk,
  CompletionResponseFields
> & {
  raw?: unknown
  id: string | null
  choices: Array<ChatCompletionChunkChoice>
}
export type StreamCompletionResponse = AsyncIterable<CompletionResponseChunk>
export type ChatCompletionMessageParam = OpenAICompletionMessageParam
export type ChatCompletionTool = OpenAIChatCompletionTool
