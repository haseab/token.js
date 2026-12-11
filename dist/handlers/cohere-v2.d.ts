import { ProviderCompletionParams } from '../chat/index.js';
import { ConfigOptions, CompletionResponse, StreamCompletionResponse } from '../userTypes/index.js';
export declare const createCohereV2: (body: ProviderCompletionParams<"cohere">, opts: ConfigOptions, apiKey: string) => Promise<CompletionResponse | StreamCompletionResponse>;
