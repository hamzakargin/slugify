export interface SlugifyOptions {
  separator?: string;
  maxLength?: number;
}

const REPLACEMENTS: Record<string, string> = {
  ß: 'ss',
  æ: 'ae',
  œ: 'oe',
  ø: 'o',
  đ: 'd',
  ł: 'l',
  ı: 'i',
  '&': ' and ',
};

export function slugify(
  input: string,
  { separator = '-', maxLength = Infinity }: SlugifyOptions = {}
): string {
  const words = input
    .toLowerCase()
    .replace(/[ßæœøđłı&]/g, (char) => REPLACEMENTS[char])
    .normalize('NFKD')
    .replace(/[\u0300-\u036f'’]/g, '')
    .split(/[^a-z0-9]+/)
    .filter(Boolean);

  let slug = '';
  for (const word of words) {
    const next = slug ? slug + separator + word : word;
    if (next.length > maxLength) return slug || word.slice(0, maxLength);
    slug = next;
  }
  return slug;
}

export function uniqueSlug(
  input: string,
  taken: Iterable<string>,
  options?: SlugifyOptions
): string {
  const used = new Set(taken);
  const base = slugify(input, options);
  let slug = base;
  for (let n = 2; used.has(slug); n++) slug = `${base}${options?.separator ?? '-'}${n}`;
  return slug;
}
