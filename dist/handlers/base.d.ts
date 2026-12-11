import { CompletionParams, LLMChatModel } from '../chat/index.js';
import { CompletionResponse, ConfigOptions, StreamCompletionResponse } from '../userTypes/index.js';
export declare abstract class BaseHandler<T extends LLMChatModel> {
    opts: ConfigOptions;
    protected models: readonly T[] | boolean;
    protected supportsJSON: readonly T[] | boolean;
    protected supportsImages: readonly T[] | boolean;
    protected supportsToolCalls: readonly T[] | boolean;
    protected supportsN: readonly T[] | boolean;
    protected supportsStreamingMessages: readonly T[] | boolean;
    constructor(opts: ConfigOptions, models: readonly T[] | boolean, supportsJSON: readonly T[] | boolean, supportsImages: readonly T[] | boolean, supportsToolCalls: readonly T[] | boolean, suportsN: readonly T[] | boolean, supportsStreamingMessages: readonly T[] | boolean);
    abstract create(body: CompletionParams): Promise<CompletionResponse | StreamCompletionResponse>;
    protected validateInputs(body: CompletionParams): void;
    protected isSupportedFeature(featureSupport: readonly T[] | boolean, model: string): boolean;
    isSupportedModel(model: string): model is T;
    protected supportsJSONMode(model: string): boolean;
    protected supportsImageMessages(model: string): boolean;
    protected supportsNGreaterThanOne(model: string): boolean;
    protected supportsTools(model: string): boolean;
    protected supportsStreaming(model: string): boolean;
}
