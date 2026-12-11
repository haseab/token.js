export declare const TableDisplayNames: {
    models: string;
    supportsCompletion: string;
    supportsStreaming: string;
    supportsJSON: string;
    supportsImages: string;
    supportsToolCalls: string;
    supportsN: string;
};
export declare const models: {
    openai: {
        models: readonly ["gpt-6.2-astra", "gpt-6.2-sol", "gpt-6-astra", "gpt-6.1-sol", "gpt-6.1-terra", "gpt-6-sol", "gpt-6-luna", "gpt-5.6-sol", "gpt-5.6-terra", "gpt-5.6-luna", "gpt-5.5", "gpt-5.4", "gpt-5.4-mini", "gpt-5.2", "gpt-5.1", "gpt-4.1", "gpt-4.1-mini", "gpt-5", "gpt-4.5-preview", "gpt-4.5-preview-2025-02-27", "gpt-4o", "gpt-4o-mini", "gpt-4o-2024-05-13", "gpt-4o-2024-08-06", "gpt-4-turbo", "gpt-4-turbo-2024-04-09", "gpt-4-0125-preview", "gpt-4-turbo-preview", "gpt-4-1106-preview", "gpt-4-vision-preview", "gpt-4", "gpt-4-0314", "gpt-4-0613", "gpt-4-32k", "gpt-4-32k-0314", "gpt-4-32k-0613", "gpt-3.5-turbo", "gpt-3.5-turbo-16k", "gpt-3.5-turbo-0301", "gpt-3.5-turbo-0613", "gpt-3.5-turbo-1106", "gpt-3.5-turbo-0125", "gpt-3.5-turbo-16k-0613", "o3-mini", "o1-mini", "o1-mini-2024-09-12", "o1-preview", "o1-preview-2024-09-12"];
        supportsCompletion: boolean;
        supportsStreaming: readonly ["gpt-6.2-astra", "gpt-6.2-sol", "gpt-6-astra", "gpt-6.1-sol", "gpt-6.1-terra", "gpt-6-sol", "gpt-6-luna", "gpt-5.6-sol", "gpt-5.6-terra", "gpt-5.6-luna", "gpt-5.5", "gpt-5.4", "gpt-5.4-mini", "gpt-5.2", "gpt-5.1", "gpt-4.1", "gpt-4.1-mini", "gpt-5", "gpt-4.5-preview", "gpt-4.5-preview-2025-02-27", "gpt-4o", "gpt-4o-mini", "gpt-4o-2024-05-13", "gpt-4o-2024-08-06", "gpt-4-turbo", "gpt-4-turbo-2024-04-09", "gpt-4-0125-preview", "gpt-4-turbo-preview", "gpt-4-1106-preview", "gpt-4-vision-preview", "gpt-4", "gpt-4-0314", "gpt-4-0613", "gpt-4-32k", "gpt-4-32k-0314", "gpt-4-32k-0613", "gpt-3.5-turbo", "gpt-3.5-turbo-16k", "gpt-3.5-turbo-0301", "gpt-3.5-turbo-0613", "gpt-3.5-turbo-1106", "gpt-3.5-turbo-0125", "gpt-3.5-turbo-16k-0613", "o3-mini"];
        supportsJSON: readonly ["gpt-6.2-astra", "gpt-6.2-sol", "gpt-6-astra", "gpt-6.1-sol", "gpt-6.1-terra", "gpt-6-sol", "gpt-6-luna", "gpt-5.6-sol", "gpt-5.6-terra", "gpt-5.6-luna", "gpt-5.5", "gpt-5.4", "gpt-5.4-mini", "gpt-5.2", "gpt-5.1", "gpt-4.1", "gpt-4.1-mini", "gpt-5", "gpt-4.5-preview", "gpt-4.5-preview-2025-02-27", "gpt-4o", "gpt-4o-mini", "gpt-4o-2024-05-13", "gpt-4o-2024-08-06", "gpt-4-turbo", "gpt-4-turbo-2024-04-09", "gpt-4-0125-preview", "gpt-4-turbo-preview", "gpt-4-1106-preview", "gpt-4-vision-preview", "gpt-3.5-turbo", "gpt-3.5-turbo-1106", "gpt-3.5-turbo-0125", "o3-mini"];
        supportsImages: readonly ["gpt-6.2-astra", "gpt-6.2-sol", "gpt-6-astra", "gpt-6.1-sol", "gpt-6.1-terra", "gpt-6-sol", "gpt-6-luna", "gpt-5.6-sol", "gpt-5.6-terra", "gpt-5.6-luna", "gpt-5.5", "gpt-5.4", "gpt-5.4-mini", "gpt-5.2", "gpt-5.1", "gpt-4.1", "gpt-4.1-mini", "gpt-5", "gpt-4.5-preview", "gpt-4.5-preview-2025-02-27", "gpt-4o", "gpt-4o-mini", "gpt-4o-2024-05-13", "gpt-4o-2024-08-06", "gpt-4-turbo", "gpt-4-turbo-2024-04-09", "gpt-4-0125-preview", "gpt-4-turbo-preview", "gpt-4-1106-preview", "gpt-4-vision-preview"];
        supportsToolCalls: readonly ["gpt-4.1", "gpt-4.1-mini", "gpt-5.1", "gpt-5.2", "gpt-5.4", "gpt-5.4-mini", "gpt-5.5", "gpt-5", "gpt-4.5-preview", "gpt-4.5-preview-2025-02-27", "gpt-4o", "gpt-4o-mini", "gpt-4o-2024-05-13", "gpt-4o-2024-08-06", "gpt-4-turbo", "gpt-4-turbo-2024-04-09", "gpt-4-turbo-preview", "gpt-4-0125-preview", "gpt-4-1106-preview", "gpt-4", "gpt-4-0613", "gpt-3.5-turbo", "gpt-3.5-turbo-0125", "gpt-3.5-turbo-1106", "gpt-3.5-turbo-0613", "o3-mini"];
        supportsN: boolean;
        generateDocs: boolean;
    };
    ai21: {
        models: readonly ["jamba-large", "jamba-large-1.7", "jamba-large-1.7-2025-07", "jamba-mini", "jamba-mini-2", "jamba-mini-2-2026-01", "jamba-instruct"];
        supportsCompletion: boolean;
        supportsStreaming: readonly ["jamba-large", "jamba-large-1.7", "jamba-large-1.7-2025-07", "jamba-mini", "jamba-mini-2", "jamba-mini-2-2026-01", "jamba-instruct"];
        supportsJSON: readonly [];
        supportsImages: readonly [];
        supportsToolCalls: readonly [];
        supportsN: boolean;
        generateDocs: boolean;
    };
    anthropic: {
        models: readonly ["claude-fable-5-2", "claude-opus-5-5", "claude-sonnet-5-5", "claude-haiku-5-5", "claude-fable-5-1", "claude-fable-5", "claude-opus-5", "claude-sonnet-5", "claude-opus-4-8", "claude-opus-4-5", "claude-opus-4-7", "claude-sonnet-4-6", "claude-haiku-4-5", "claude-haiku-4-5-20251001", "claude-sonnet-4-5", "claude-sonnet-4-5-20250929", "claude-3-7-sonnet-latest", "claude-3-7-sonnet-20250219", "claude-3-5-sonnet-latest", "claude-3-5-sonnet-20240620", "claude-3-5-haiku-20241022", "claude-3-opus-20240229", "claude-3-sonnet-20240229", "claude-3-haiku-20240307", "claude-2.1", "claude-2.0", "claude-instant-1.2"];
        supportsCompletion: boolean;
        supportsStreaming: readonly ["claude-fable-5-2", "claude-opus-5-5", "claude-sonnet-5-5", "claude-haiku-5-5", "claude-fable-5-1", "claude-fable-5", "claude-opus-5", "claude-sonnet-5", "claude-opus-4-8", "claude-opus-4-5", "claude-opus-4-7", "claude-sonnet-4-6", "claude-haiku-4-5", "claude-haiku-4-5-20251001", "claude-sonnet-4-5", "claude-sonnet-4-5-20250929", "claude-3-7-sonnet-latest", "claude-3-7-sonnet-20250219", "claude-3-5-sonnet-latest", "claude-3-5-sonnet-20240620", "claude-3-5-haiku-20241022", "claude-3-opus-20240229", "claude-3-sonnet-20240229", "claude-3-haiku-20240307", "claude-2.1", "claude-2.0", "claude-instant-1.2"];
        supportsJSON: readonly [];
        supportsImages: readonly ["claude-fable-5-2", "claude-opus-5-5", "claude-sonnet-5-5", "claude-haiku-5-5", "claude-fable-5-1", "claude-fable-5", "claude-opus-5", "claude-sonnet-5", "claude-opus-4-8", "claude-opus-4-5", "claude-opus-4-7", "claude-sonnet-4-6", "claude-haiku-4-5", "claude-haiku-4-5-20251001", "claude-sonnet-4-5", "claude-sonnet-4-5-20250929", "claude-3-7-sonnet-latest", "claude-3-7-sonnet-20250219", "claude-3-5-sonnet-latest", "claude-3-5-sonnet-20240620", "claude-3-opus-20240229", "claude-3-sonnet-20240229", "claude-3-haiku-20240307"];
        supportsToolCalls: readonly ["claude-fable-5-2", "claude-opus-5-5", "claude-sonnet-5-5", "claude-haiku-5-5", "claude-fable-5-1", "claude-fable-5", "claude-opus-5", "claude-sonnet-5", "claude-opus-4-8", "claude-opus-4-5", "claude-opus-4-7", "claude-sonnet-4-6", "claude-haiku-4-5", "claude-haiku-4-5-20251001", "claude-sonnet-4-5", "claude-sonnet-4-5-20250929", "claude-3-7-sonnet-latest", "claude-3-7-sonnet-20250219", "claude-3-5-sonnet-latest", "claude-3-5-sonnet-20240620", "claude-3-5-haiku-20241022", "claude-3-opus-20240229", "claude-3-sonnet-20240229", "claude-3-haiku-20240307"];
        supportsN: boolean;
        generateDocs: boolean;
    };
    gemini: {
        models: readonly ["gemini-4-carbon", "gemini-4-neon", "gemini-4-hydrogen", "gemini-3.8-flash", "gemini-3.6-flash", "gemini-3.5-flash-lite", "gemini-3.1-pro-preview", "gemini-3.1-flash-lite", "gemini-3.1-flash-lite-preview", "gemini-3-flash-preview", "gemini-2.5-pro", "gemini-2.5-flash", "gemini-2.5-flash-lite", "gemini-3-pro-preview", "gemini-2.0-flash-001", "gemini-2.0-flash-lite-preview-02-05", "gemini-1.5-pro", "gemini-1.5-flash", "gemini-1.5-flash-8b", "gemini-1.0-pro"];
        supportsCompletion: boolean;
        supportsStreaming: readonly ["gemini-4-carbon", "gemini-4-neon", "gemini-4-hydrogen", "gemini-3.8-flash", "gemini-3.6-flash", "gemini-3.5-flash-lite", "gemini-3.1-pro-preview", "gemini-3.1-flash-lite", "gemini-3.1-flash-lite-preview", "gemini-3-flash-preview", "gemini-2.5-pro", "gemini-2.5-flash", "gemini-2.5-flash-lite", "gemini-3-pro-preview", "gemini-2.0-flash-001", "gemini-2.0-flash-lite-preview-02-05", "gemini-1.5-pro", "gemini-1.5-flash", "gemini-1.5-flash-8b", "gemini-1.0-pro"];
        supportsJSON: readonly ["gemini-4-carbon", "gemini-4-neon", "gemini-4-hydrogen", "gemini-3.8-flash", "gemini-3.6-flash", "gemini-3.5-flash-lite", "gemini-3.1-pro-preview", "gemini-3.1-flash-lite", "gemini-3.1-flash-lite-preview", "gemini-3-flash-preview", "gemini-2.5-pro", "gemini-2.5-flash", "gemini-2.5-flash-lite", "gemini-3-pro-preview", "gemini-2.0-flash-001", "gemini-2.0-flash-lite-preview-02-05", "gemini-1.5-pro", "gemini-1.5-flash", "gemini-1.5-flash-8b"];
        supportsImages: readonly ["gemini-4-carbon", "gemini-4-neon", "gemini-4-hydrogen", "gemini-3.8-flash", "gemini-3.6-flash", "gemini-3.5-flash-lite", "gemini-3.1-pro-preview", "gemini-3.1-flash-lite", "gemini-3.1-flash-lite-preview", "gemini-3-flash-preview", "gemini-2.5-pro", "gemini-2.5-flash", "gemini-2.5-flash-lite", "gemini-3-pro-preview", "gemini-2.0-flash-001", "gemini-2.0-flash-lite-preview-02-05", "gemini-1.5-pro", "gemini-1.5-flash", "gemini-1.5-flash-8b"];
        supportsToolCalls: readonly ["gemini-4-carbon", "gemini-4-neon", "gemini-4-hydrogen", "gemini-3.8-flash", "gemini-3.6-flash", "gemini-3.5-flash-lite", "gemini-3.1-pro-preview", "gemini-3.1-flash-lite", "gemini-3.1-flash-lite-preview", "gemini-3-flash-preview", "gemini-2.5-pro", "gemini-2.5-flash", "gemini-2.5-flash-lite", "gemini-3-pro-preview", "gemini-2.0-flash-001", "gemini-1.5-pro", "gemini-1.5-flash", "gemini-1.5-flash-8b", "gemini-1.0-pro"];
        supportsN: boolean;
        generateDocs: boolean;
    };
    cohere: {
        models: readonly ["command-a-plus-05-2026", "command-a-03-2025", "command-r7b-12-2024", "command-a-translate-08-2025", "command-a-reasoning-08-2025", "command-a-vision-07-2025", "command-r-08-2024", "command-r-plus-08-2024", "command-r-plus", "command-r", "command", "command-nightly", "command-light", "command-light-nightly"];
        supportsCompletion: boolean;
        supportsStreaming: readonly ["command-a-plus-05-2026", "command-a-03-2025", "command-r7b-12-2024", "command-a-translate-08-2025", "command-a-reasoning-08-2025", "command-a-vision-07-2025", "command-r-08-2024", "command-r-plus-08-2024", "command-r-plus", "command-r", "command", "command-nightly", "command-light", "command-light-nightly"];
        supportsJSON: readonly [];
        supportsImages: readonly [];
        supportsToolCalls: readonly ["command-a-03-2025", "command-r7b-12-2024", "command-a-reasoning-08-2025", "command-r-08-2024", "command-r-plus", "command-r", "command-nightly"];
        supportsN: boolean;
        generateDocs: boolean;
    };
    bedrock: {
        models: readonly ["anthropic.claude-opus-5-5", "anthropic.claude-sonnet-5-5", "anthropic.claude-haiku-5-5", "global.anthropic.claude-fable-5-2", "amazon.titan-text-lite-v1", "amazon.titan-text-express-v1", "anthropic.claude-3-5-sonnet-20240620-v1:0", "anthropic.claude-3-5-sonnet-20241022-v2:0", "anthropic.claude-3-5-haiku-20241022-v1:0", "anthropic.claude-3-opus-20240229-v1:0", "anthropic.claude-3-sonnet-20240229-v1:0", "anthropic.claude-3-haiku-20240307-v1:0", "anthropic.claude-v2:1", "anthropic.claude-v2", "anthropic.claude-instant-v1", "cohere.command-r-plus-v1:0", "cohere.command-r-v1:0", "cohere.command-text-v14", "cohere.command-light-text-v14", "meta.llama3-8b-instruct-v1:0", "meta.llama3-70b-instruct-v1:0", "meta.llama2-13b-chat-v1", "meta.llama2-70b-chat-v1", "mistral.mistral-7b-instruct-v0:2", "mistral.mixtral-8x7b-instruct-v0:1", "mistral.mistral-large-2402-v1:0"];
        supportsCompletion: boolean;
        supportsStreaming: readonly ["anthropic.claude-opus-5-5", "anthropic.claude-sonnet-5-5", "anthropic.claude-haiku-5-5", "global.anthropic.claude-fable-5-2", "amazon.titan-text-lite-v1", "amazon.titan-text-express-v1", "anthropic.claude-3-5-sonnet-20240620-v1:0", "anthropic.claude-3-5-sonnet-20241022-v2:0", "anthropic.claude-3-5-haiku-20241022-v1:0", "anthropic.claude-3-opus-20240229-v1:0", "anthropic.claude-3-sonnet-20240229-v1:0", "anthropic.claude-3-haiku-20240307-v1:0", "anthropic.claude-v2:1", "anthropic.claude-v2", "anthropic.claude-instant-v1", "cohere.command-r-plus-v1:0", "cohere.command-r-v1:0", "cohere.command-text-v14", "cohere.command-light-text-v14", "meta.llama3-8b-instruct-v1:0", "meta.llama3-70b-instruct-v1:0", "meta.llama2-13b-chat-v1", "meta.llama2-70b-chat-v1", "mistral.mistral-7b-instruct-v0:2", "mistral.mixtral-8x7b-instruct-v0:1", "mistral.mistral-large-2402-v1:0"];
        supportsJSON: never[];
        supportsImages: readonly ["anthropic.claude-opus-5-5", "anthropic.claude-sonnet-5-5", "anthropic.claude-haiku-5-5", "global.anthropic.claude-fable-5-2", "anthropic.claude-3-5-sonnet-20240620-v1:0", "anthropic.claude-3-5-sonnet-20241022-v2:0", "anthropic.claude-3-sonnet-20240229-v1:0", "anthropic.claude-3-opus-20240229-v1:0", "anthropic.claude-3-haiku-20240307-v1:0"];
        supportsToolCalls: readonly ["anthropic.claude-opus-5-5", "anthropic.claude-sonnet-5-5", "anthropic.claude-haiku-5-5", "global.anthropic.claude-fable-5-2", "anthropic.claude-3-5-sonnet-20240620-v1:0", "anthropic.claude-3-5-sonnet-20241022-v2:0", "anthropic.claude-3-5-haiku-20241022-v1:0", "anthropic.claude-3-opus-20240229-v1:0", "anthropic.claude-3-sonnet-20240229-v1:0", "anthropic.claude-3-haiku-20240307-v1:0", "cohere.command-r-plus-v1:0", "cohere.command-r-v1:0", "mistral.mistral-large-2402-v1:0"];
        supportsN: boolean;
        generateDocs: boolean;
    };
    mistral: {
        models: readonly ["mistral-large-4-0", "mistral-large", "magistral-medium-latest", "magistral-small-latest", "ministral-3b-latest", "ministral-8b-latest", "ministral-14b-latest", "open-mistral-7b", "mistral-tiny-2312", "open-mixtral-8x7b", "mistral-small-2312", "open-mixtral-8x22b", "open-mixtral-8x22b-2404", "mistral-small-latest", "mistral-small-2402", "mistral-medium-latest", "mistral-medium-2312", "mistral-large-latest", "mistral-large-2402", "codestral-latest", "codestral-2405", "codestral-mamba-2407"];
        supportsCompletion: boolean;
        supportsStreaming: readonly ["mistral-large-4-0", "mistral-large", "magistral-medium-latest", "magistral-small-latest", "ministral-3b-latest", "ministral-8b-latest", "ministral-14b-latest", "open-mistral-7b", "mistral-tiny-2312", "open-mixtral-8x7b", "mistral-small-2312", "open-mixtral-8x22b", "open-mixtral-8x22b-2404", "mistral-small-latest", "mistral-small-2402", "mistral-medium-latest", "mistral-medium-2312", "mistral-large-latest", "mistral-large-2402", "codestral-latest", "codestral-2405", "codestral-mamba-2407"];
        supportsJSON: readonly ["open-mistral-7b", "mistral-tiny-2312", "open-mixtral-8x22b", "open-mixtral-8x22b-2404", "mistral-large-latest", "mistral-large-2402", "codestral-latest", "codestral-2405", "codestral-mamba-2407"];
        supportsImages: readonly [];
        supportsToolCalls: readonly ["mistral-large-4-0", "mistral-large", "magistral-medium-latest", "magistral-small-latest", "ministral-3b-latest", "ministral-8b-latest", "ministral-14b-latest", "open-mixtral-8x22b", "open-mixtral-8x22b-2404", "mistral-small-latest", "mistral-small-2402", "mistral-large-latest", "mistral-large-2402", "codestral-mamba-2407"];
        supportsN: boolean;
        generateDocs: boolean;
    };
    groq: {
        models: readonly ["openai/gpt-oss-120b", "openai/gpt-oss-20b", "llama-3.3-70b-versatile", "llama-3.1-8b-instant", "llama3-8b-8192", "llama3-70b-8192", "mixtral-8x7b-32768", "gemma-7b-it", "gemma2-9b-it"];
        supportsCompletion: boolean;
        supportsStreaming: readonly ["openai/gpt-oss-120b", "openai/gpt-oss-20b", "llama-3.3-70b-versatile", "llama-3.1-8b-instant", "llama3-8b-8192", "llama3-70b-8192", "mixtral-8x7b-32768", "gemma-7b-it", "gemma2-9b-it"];
        supportsJSON: readonly ["openai/gpt-oss-120b", "openai/gpt-oss-20b", "llama-3.3-70b-versatile", "llama-3.1-8b-instant", "llama3-70b-8192", "gemma-7b-it", "gemma2-9b-it"];
        supportsImages: readonly [];
        supportsToolCalls: readonly ["openai/gpt-oss-120b", "openai/gpt-oss-20b"];
        supportsN: boolean;
        generateDocs: boolean;
    };
    perplexity: {
        models: readonly ["sonar", "sonar-pro", "sonar-reasoning-pro", "sonar-deep-research", "llama-3.1-sonar-small-128k-online", "llama-3.1-sonar-large-128k-online", "llama-3.1-sonar-huge-128k-online"];
        supportsCompletion: boolean;
        supportsStreaming: readonly ["sonar", "sonar-pro", "sonar-reasoning-pro", "sonar-deep-research", "llama-3.1-sonar-small-128k-online", "llama-3.1-sonar-large-128k-online", "llama-3.1-sonar-huge-128k-online"];
        supportsJSON: readonly [];
        supportsImages: readonly [];
        supportsToolCalls: readonly [];
        supportsN: boolean;
        generateDocs: boolean;
    };
    openrouter: {
        models: boolean;
        supportsCompletion: boolean;
        supportsStreaming: boolean;
        supportsJSON: boolean;
        supportsImages: boolean;
        supportsToolCalls: boolean;
        supportsN: boolean;
        generateDocs: boolean;
    };
    'openai-compatible': {
        models: boolean;
        supportsCompletion: boolean;
        supportsStreaming: boolean;
        supportsJSON: boolean;
        supportsImages: boolean;
        supportsToolCalls: boolean;
        supportsN: boolean;
        generateDocs: boolean;
    };
};
