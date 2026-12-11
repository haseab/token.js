import type { ProviderCompletionParams, LLMProvider } from '../chat/index.js';
export declare const withProviderOptions: <T extends object>(converted: T, providerOptions?: Record<string, unknown>) => T;
export declare const openAIRequest: <P extends LLMProvider>(body: ProviderCompletionParams<P>) => {
    temperature?: (number | null) | undefined;
    top_p?: (number | null) | undefined;
    stop?: (string | null | Array<string>) | undefined;
    n?: (number | null) | undefined;
    messages: Array<import("openai/resources/index.mjs").ChatCompletionMessageParam>;
    max_tokens?: (number | null) | undefined;
    response_format?: (import("openai/resources/shared.mjs").ResponseFormatText | import("openai/resources/shared.mjs").ResponseFormatJSONSchema | import("openai/resources/shared.mjs").ResponseFormatJSONObject) | undefined;
    tools?: Array<import("openai/resources/index.mjs").ChatCompletionTool> | undefined;
    tool_choice?: import("openai/resources/index.mjs").ChatCompletionToolChoiceOption | undefined;
    provider: P;
    model: {
        openai: import("../chat/index.js").OpenAIModel;
        ai21: import("../chat/index.js").AI21Model;
        anthropic: import("../chat/index.js").AnthropicModel;
        gemini: import("../chat/index.js").GeminiModel;
        cohere: import("../chat/index.js").CohereModel;
        bedrock: import("../chat/index.js").BedrockModel;
        mistral: import("../chat/index.js").MistralModel;
        perplexity: import("../chat/index.js").PerplexityModel;
        groq: import("../chat/index.js").GroqModel;
        openrouter: import("../chat/index.js").OpenRouterModel;
        'openai-compatible': import("../chat/index.js").OpenAICompatibleModel;
    }[P];
    providerOptions?: Record<string, unknown>;
    reasoning_effort?: string | null;
    max_completion_tokens?: number | null;
    stream_options?: {
        include_usage?: boolean;
    } | null;
    thinking?: import("@anthropic-ai/sdk/resources/index.mjs").MessageCreateParamsNonStreaming["thinking"];
    output_config?: import("@anthropic-ai/sdk/resources/index.mjs").MessageCreateParamsNonStreaming["output_config"];
    stream: true;
} | {
    temperature?: (number | null) | undefined;
    top_p?: (number | null) | undefined;
    stop?: (string | null | Array<string>) | undefined;
    n?: (number | null) | undefined;
    messages: Array<import("openai/resources/index.mjs").ChatCompletionMessageParam>;
    max_tokens?: (number | null) | undefined;
    response_format?: (import("openai/resources/shared.mjs").ResponseFormatText | import("openai/resources/shared.mjs").ResponseFormatJSONSchema | import("openai/resources/shared.mjs").ResponseFormatJSONObject) | undefined;
    tools?: Array<import("openai/resources/index.mjs").ChatCompletionTool> | undefined;
    tool_choice?: import("openai/resources/index.mjs").ChatCompletionToolChoiceOption | undefined;
    provider: P;
    model: {
        openai: import("../chat/index.js").OpenAIModel;
        ai21: import("../chat/index.js").AI21Model;
        anthropic: import("../chat/index.js").AnthropicModel;
        gemini: import("../chat/index.js").GeminiModel;
        cohere: import("../chat/index.js").CohereModel;
        bedrock: import("../chat/index.js").BedrockModel;
        mistral: import("../chat/index.js").MistralModel;
        perplexity: import("../chat/index.js").PerplexityModel;
        groq: import("../chat/index.js").GroqModel;
        openrouter: import("../chat/index.js").OpenRouterModel;
        'openai-compatible': import("../chat/index.js").OpenAICompatibleModel;
    }[P];
    providerOptions?: Record<string, unknown>;
    reasoning_effort?: string | null;
    max_completion_tokens?: number | null;
    stream_options?: {
        include_usage?: boolean;
    } | null;
    thinking?: import("@anthropic-ai/sdk/resources/index.mjs").MessageCreateParamsNonStreaming["thinking"];
    output_config?: import("@anthropic-ai/sdk/resources/index.mjs").MessageCreateParamsNonStreaming["output_config"];
    stream?: false | null;
};
