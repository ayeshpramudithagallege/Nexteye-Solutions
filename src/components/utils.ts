export function $<T extends Element = HTMLElement>(sel: string, root: ParentNode = document): T {
  const el = root.querySelector<T>(sel);
  if (!el) throw new Error(`Missing element: ${sel}`);
  return el;
}

export const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document): T[] => [
  ...root.querySelectorAll<T>(sel),
];

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const pad = (n: number) => String(n).padStart(2, '0');

const ESC: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
/** Escape text for safe use inside HTML strings. */
export const esc = (s: string | number = '') => String(s).replace(/[&<>"']/g, (c) => ESC[c]);

export const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

/** "Chill Cafe" -> "CC", "SellX" -> "SX", "BestBuy" -> "BB" */
export function initials(name: string): string {
  const words = name.replace(/[^\p{L}\p{N} ]/gu, ' ').trim().split(/\s+/);
  if (words.length > 1) return (words[0][0] + words[1][0]).toUpperCase();
  const caps = name.match(/\p{Lu}/gu);
  if (caps && caps.length > 1) return (caps[0] + caps[1]).toUpperCase();
  return name.slice(0, 2).toUpperCase();
}
