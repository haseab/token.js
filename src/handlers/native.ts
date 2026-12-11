import type { ProviderCompletionParams, LLMProvider } from '../chat/index.js'

/** Explicit escape hatch for native provider fields, without changing caller objects. */
export const withProviderOptions = <T extends object>(
  converted: T,
  providerOptions?: Record<string, unknown>
): T => ({ ...converted, ...providerOptions })

export const openAIRequest = <P extends LLMProvider>(
  body: ProviderCompletionParams<P>
) => {
  const params = { ...body }
  delete (params as Partial<typeof params>).provider
  delete params.providerOptions
  delete params.thinking
  delete params.output_config
  return withProviderOptions(params, body.providerOptions)
}
