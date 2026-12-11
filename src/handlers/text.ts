/** Normalize text-only system, tool, or refusal parts at provider boundaries. */
export const textContent = (
  content:
    | string
    | ReadonlyArray<
        { type: 'text'; text: string } | { type: 'refusal'; refusal: string }
      >
): string =>
  typeof content === 'string'
    ? content
    : content
        .map((part) => (part.type === 'text' ? part.text : part.refusal))
        .join('\n')
