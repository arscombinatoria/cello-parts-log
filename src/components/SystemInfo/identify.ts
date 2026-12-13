type Hints = {platform?: string; brands?: {brand: string; version: string}[]};

const products: [string, RegExp][] = [
  ['Microsoft Edge', /Edg(?:A|iOS|e)?\/(\d+)/],
  ['Opera', /OPR\/(\d+)/],
  ['Samsung Internet', /SamsungBrowser\/(\d+)/],
  ['Firefox', /(?:Firefox|FxiOS)\/(\d+)/],
  ['Google Chrome', /(?:Chrome|CriOS)\/(\d+)/],
  ['Safari', /Version\/(\d+).*Safari\//],
];

export function identify(ua: string, hints?: Hints) {
  const platforms = ['iOS', 'Android', 'Windows', 'Chrome OS', 'macOS', 'Linux'];
  const fallback = [/iPhone|iPad|iPod/, /Android/, /Windows/, /CrOS/, /Macintosh/, /Linux/];
  const os = platforms.find(p => p === hints?.platform)
    ?? platforms[fallback.findIndex(pattern => pattern.test(ua))] ?? '判別不可';
  const brand = (name: string) => hints?.brands?.find(b => b.brand === name);
  for (const [name] of products) {
    const match = brand(name);
    if (match) return {os, name, major: match.version?.match(/^\d+/)?.[0] ?? '判別不可'};
  }
  for (const [name, pattern] of products) {
    const match = ua.match(pattern);
    if (match) return {os, name, major: match[1]};
  }
  const chromium = brand('Chromium');
  return {os, name: chromium ? 'Chromium' : '判別不可',
    major: chromium?.version?.match(/^\d+/)?.[0] ?? '判別不可'};
}
