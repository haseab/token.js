# Model and provider compatibility update

Reviewed against official provider documentation on 2026-12-11. This package wraps chat completion APIs. Model access depends on account, region, entitlement, and lifecycle status. A known model name is not a promise that it is still available.

## Model IDs and validation

Current chat model families are included for autocomplete. Legacy IDs remain for backward compatibility and are not silently redirected. New, fine-tuned, deployment-specific, and regional model IDs can be passed as ordinary strings. Set `strictModelValidation: true` to require registration with `extendModelList`. Unknown models defer model-specific capability checks to the provider, while adapter-wide restrictions still apply. Known models retain adapter capability validation.

## Native options and response access

`providerOptions` merges native fields into the translated request after the standard fields. Only provide options you trust: they can override model, messages, and other generated fields. Normalized provider parameters are not interchangeable across vendors. `includeRawResponse: true` exposes native response/event data on `raw` where supported. It can contain thinking signatures and other metadata not representable by plain chat text.

Anthropic accepts native `thinking` and `output_config` directly, including manual, adaptive, and between-tools settings supported by the selected model. Reasoning text is returned separately as `reasoning_content`; it is never appended to answer content. Requests reject on HTTP errors before a stream is returned. Signed thinking and tool blocks can be retained through native response/event access and explicitly supplied native request fields.

OpenAI-compatible providers accept `reasoning_effort`, `max_completion_tokens`, `stream_options`, and native fields via `providerOptions`. GPT-6 tool calling requires the Responses API for Astra, Sol 6.1, and Terra; this chat wrapper does not advertise those tools. Use the provider's native Responses SDK for Responses-only, realtime, image generation, audio generation, and other non-chat APIs. Current supported chat model names do not turn those endpoints into chat completions.

## Examples

```typescript
const token = new TokenJS({ includeRawResponse: true })

await token.chat.completions.create({
  provider: 'openai',
  model: 'gpt-6.1-terra',
  reasoning_effort: 'low',
  max_completion_tokens: 1024,
  messages: [{ role: 'user', content: 'Explain this briefly.' }],
})

await token.chat.completions.create({
  provider: 'anthropic',
  model: 'claude-sonnet-5-5',
  max_tokens: 8192,
  thinking: { type: 'between_tools' },
  output_config: { effort: 'low' },
  stream: true,
  stream_options: { include_usage: true },
  messages: [{ role: 'user', content: 'Explain this briefly.' }],
})
```

Use each provider's documented controls for the selected model. Omit sampling parameters when the model does not support them. Reasoning is not necessarily returned as visible text. Provider billing and model prices remain separate from this SDK; this update does not make different models cost the same.

## Official catalogs and scope

| Provider          | Research source                                                                                                                 | Scope                                                                                                                                                                                                                                        |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| OpenAI            | https://developers.openai.com/api/docs/models/all and https://developers.openai.com/api/docs/guides/latest-model/gpt-6-astra.md | Current GPT families, reasoning controls, endpoint restrictions; no silent migration of retired models.                                                                                                                                      |
| Anthropic         | https://platform.claude.com/docs/en/models/overview and https://platform.claude.com/docs/en/build-with-claude/thinking          | Current Fable, Opus, Sonnet and Haiku; model-specific thinking controls and native streaming.                                                                                                                                                |
| Google            | https://aistudio.google.com/docs/models                                                                                         | Text-generation Gemini families; native generation config and thinking controls. Live, TTS, embedding and image-output models require separate endpoints.                                                                                    |
| AI21              | https://docs.ai21.com/docs/jamba-foundation-models                                                                              | Current Large 1.7 and Mini 2 aliases and snapshots.                                                                                                                                                                                          |
| Cohere            | https://docs.cohere.com/docs/models                                                                                             | Command A and dated R families use v2 with thinking, tool calls, usage and native options. Legacy aliases retain their v1 adapter. The normalized converter remains text-only; native vision messages require an explicit messages override. |
| Mistral           | https://docs.mistral.ai/models                                                                                                  | Current chat families and native request pass-through; existing converter remains text-only.                                                                                                                                                 |
| Groq              | https://console.groq.com/docs/models                                                                                            | Chat model IDs including GPT-OSS; speech and guard classifiers excluded from chat capabilities.                                                                                                                                              |
| Bedrock           | https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html and the Anthropic catalog above                      | Converse model IDs and arbitrary regional/profile IDs; account and region determine availability.                                                                                                                                            |
| Perplexity        | https://docs.perplexity.ai/docs/agent-api/migrate-from-sonar/overview                                                           | Existing Sonar Chat Completions path; Agent/Responses APIs are distinct and are not implemented here.                                                                                                                                        |
| OpenRouter        | https://openrouter.ai/docs/api-reference/models/get-models                                                                      | Arbitrary routed model IDs remain supported. The gateway determines actual capabilities.                                                                                                                                                     |
| OpenAI-compatible | Provider's own model catalog                                                                                                    | Arbitrary model IDs and direct endpoints; no extra gateway is introduced.                                                                                                                                                                    |

## SDK compatibility

OpenAI stays on the latest 4.x SDK, and Google GenAI on the latest 2.x SDK, to preserve Node 20 compatibility rather than require Node 22 solely for a model update. Native fields are serialized unchanged. Anthropic uses a current SDK. The legacy Google package is retained only while its exported conversion compatibility is migrated; runtime requests use the current Google GenAI API.

## Validation limits

Automated adapter tests do not establish account access or production quality for every listed model. Provider credentials are required for live tests. Catalog metadata is a dated snapshot, not a live authoritative model inventory.
