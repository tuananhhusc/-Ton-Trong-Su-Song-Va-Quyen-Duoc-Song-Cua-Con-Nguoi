const WORD_START_REGEX = /(^|[\s"'([{:/-])(\p{L})/gu;

export function toTitleCase(input: string): string {
  return input.replace(WORD_START_REGEX, (_match, prefix, letter) => {
    const upper = String(letter).toLocaleUpperCase("vi-VN");
    return `${prefix}${upper}`;
  });
}
