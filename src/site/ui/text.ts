/**
 * House text conventions from the 1880 Website Design Guide (section III).
 * Applied when rendering, so text already saved in Studio follows them too.
 */

/** Display headlines end with a period ("THE WORK."), unless they already end in punctuation. */
export function headline(text: string): string {
  const t = text.trim();
  return /[.!?…:;]$/.test(t) ? t : `${t}.`;
}

/** Labels and eyebrows take no "//" (retired with the 2022 card) and no trailing period. */
export function label(text: string): string {
  return text
    .trim()
    .replace(/^\/{2,}\s*/, "")
    .replace(/\.$/, "");
}
