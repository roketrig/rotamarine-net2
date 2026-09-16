// Gerçek ürün fotoğrafları eklenene kadar kategoriye göre marka renkleriyle
// oluşturulmuş yer tutucu görseller üretir (dış kaynaktan görsel indirmez).
const PALETTES = [
  ['#0d0d0d', '#F26522'],
  ['#1a1a1a', '#2c3e50'],
  ['#0d0d0d', '#F26522'],
  ['#14213d', '#F26522'],
];

function hashSlug(slug) {
  let hash = 0;
  for (let i = 0; i < slug.length; i++) hash = (hash * 31 + slug.charCodeAt(i)) >>> 0;
  return hash;
}

export function categoryPlaceholder(slug, label) {
  const [c1, c2] = PALETTES[hashSlug(slug) % PALETTES.length];
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="640" height="480" viewBox="0 0 640 480">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${c1}"/>
          <stop offset="1" stop-color="${c2}"/>
        </linearGradient>
      </defs>
      <rect width="640" height="480" fill="url(#g)"/>
      <circle cx="320" cy="200" r="90" fill="none" stroke="#F26522" stroke-width="6" opacity="0.55"/>
      <circle cx="320" cy="200" r="60" fill="none" stroke="#ffffff" stroke-width="3" opacity="0.35"/>
      <text x="320" y="360" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="30" fill="#ffffff">${label}</text>
      <text x="320" y="400" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" fill="#F26522" opacity="0.9">RotaMarine — Örnek Görsel</text>
    </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
