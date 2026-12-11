import type { MessageCreateParamsNonStreaming as AnthropicParams } from '@anthropic-ai/sdk/resources/messages'
import { ChatCompletionCreateParamsBase } from 'openai/resources/chat/completions'

import { getHandler } from '../handlers/utils.js'
import { models } from '../models.js'
import {
  CompletionResponse,
  ConfigOptions,
  StreamCompletionResponse,
} from '../userTypes/index.js'

export type OpenAIModel = (typeof models.openai.models)[number] | (string & {})
export type AI21Model = (typeof models.ai21.models)[number] | (string & {})
export type AnthropicModel =
  | (typeof models.anthropic.models)[number]
  | (string & {})
export type GeminiModel = (typeof models.gemini.models)[number] | (string & {})
export type CohereModel = (typeof models.cohere.models)[number] | (string & {})
export type BedrockModel =
  | (typeof models.bedrock.models)[number]
  | (string & {})
export type MistralModel =
  | (typeof models.mistral.models)[number]
  | (string & {})
export type PerplexityModel =
  | (typeof models.perplexity.models)[number]
  | (string & {})
export type GroqModel = (typeof models.groq.models)[number] | (string & {})
export type OpenRouterModel = string
export type OpenAICompatibleModel = string

export type LLMChatModel =
  | OpenAIModel
  | AI21Model
  | AnthropicModel
  | GeminiModel
  | CohereModel
  | BedrockModel
  | MistralModel
  | PerplexityModel
  | GroqModel
  | OpenRouterModel
  | OpenAICompatibleModel

export type LLMProvider = keyof typeof models

type ProviderModelMap = {
  openai: OpenAIModel
  ai21: AI21Model
  anthropic: AnthropicModel
  gemini: GeminiModel
  cohere: CohereModel
  bedrock: BedrockModel
  mistral: MistralModel
  perplexity: PerplexityModel
  groq: GroqModel
  openrouter: OpenRouterModel
  'openai-compatible': OpenAICompatibleModel
}

type CompletionBase<P extends LLMProvider> = Pick<
  ChatCompletionCreateParamsBase,
  | 'temperature'
  | 'top_p'
  | 'stop'
  | 'n'
  | 'messages'
  | 'max_tokens'
  | 'response_format'
  | 'tools'
  | 'tool_choice'
> & {
  provider: P
  model: ProviderModelMap[P]
  /** Native request fields merged after normalized parameters. */
  providerOptions?: Record<string, unknown>
  reasoning_effort?: string | null
  max_completion_tokens?: number | null
  stream_options?: { include_usage?: boolean } | null
  thinking?: AnthropicParams['thinking']
  output_config?: AnthropicParams['output_config']
}

export type CompletionStreaming<P extends LLMProvider> = CompletionBase<P> & {
  stream: true
}

export type CompletionNonStreaming<P extends LLMProvider> =
  CompletionBase<P> & {
    stream?: false | null
  }

export type ProviderCompletionParams<P extends LLMProvider> =
  | CompletionStreaming<P>
  | CompletionNonStreaming<P>

export type CompletionParams = {
  [P in LLMProvider]: CompletionStreaming<P> | CompletionNonStreaming<P>
}[LLMProvider]

export class LLMCompletions {
  private opts: ConfigOptions

  constructor(opts: ConfigOptions) {
    this.opts = opts
  }

  create<P extends LLMProvider>(
    body: CompletionNonStreaming<P>
  ): Promise<CompletionResponse>
  create<P extends LLMProvider>(
    body: CompletionStreaming<P>
  ): Promise<StreamCompletionResponse>
  create<P extends LLMProvider>(
    body: CompletionBase<P>
  ): Promise<CompletionResponse | StreamCompletionResponse>
  create(
    body: CompletionParams
  ): Promise<CompletionResponse | StreamCompletionResponse> {
    const handler = getHandler(body.provider, this.opts)
    return handler.create({ ...body })
  }
}

export class LLMChat {
  completions: LLMCompletions

  constructor(opts: ConfigOptions) {
    this.completions = new LLMCompletions(opts)
  }
}
