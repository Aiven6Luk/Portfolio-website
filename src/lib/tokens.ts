// Czyta tokens.css przy budowaniu strony, żeby /system zawsze pokazywał aktualne wartości.
import raw from '../styles/tokens.css?raw';

export type Token = { name: string; value: string; comment: string };

/** Tokeny z pierwszego bloku :root (wartości mobilne / bazowe). */
export function readTokens(prefix: string): Token[] {
  const root = raw.slice(raw.indexOf(':root'), raw.indexOf('}', raw.indexOf(':root')));
  const re = new RegExp(`--(${prefix}[\\w-]*):\\s*([^;]+);(?:\\s*/\\*\\s*(.*?)\\s*\\*/)?`, 'g');
  const out: Token[] = [];
  for (const m of root.matchAll(re)) out.push({ name: m[1], value: m[2].trim(), comment: m[3] ?? '' });
  return out;
}

/** Wartość tokenu w danym breakpoincie (0 = mobile, 1 = ≥640, 2 = ≥1024). */
export function tokenAt(name: string, bp: 0 | 1 | 2): string | undefined {
  const blocks = raw.split(/@media \(min-width: (?:40|64)rem\)/);
  for (let i = bp; i >= 0; i--) {
    const m = blocks[i]?.match(new RegExp(`--${name}:\\s*([^;]+);`));
    if (m) return m[1].trim();
  }
}

function lum(hex: string) {
  const h = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
export function contrast(a: string, b: string) {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}
export const remToPx = (v: string) => (v.endsWith('rem') ? `${Math.round(parseFloat(v) * 16)}` : v);
