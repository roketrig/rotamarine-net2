import catalog from './catalog.json';
import { categories } from './categories';

// ============================================================================
// ÜRÜN KATALOĞU
// src/data/catalog.json: turimpeks.com.tr ve denizkolik.com'dan çekilen ürünler
// (ad, marka, kategori, görsel). Görseller public/products klasöründe.
// Bizde olmayan bir ürünü kaldırmak için catalog.json'dan ilgili satırı silin.
// Fiyat tutulmaz; her şey WhatsApp üzerinden sorulur.
// ============================================================================

const categoryName = Object.fromEntries(categories.map((c) => [c.slug, c.name]));

export const products = catalog.map((p) => ({
  ...p,
  categoryName: categoryName[p.category] || p.category,
  description: `${p.brand} ${p.name}. Detaylı teknik bilgi, stok durumu ve fiyat için WhatsApp üzerinden bize ulaşabilirsiniz.`,
}));

// Ürünü olan kategoriler; "extra" olanlar boşsa gizlenir, asıl 14 kategori her zaman görünür.
export const visibleCategories = categories.filter(
  (c) => !c.extra || products.some((p) => p.category === c.slug)
);

export function getProductsByCategory(slug) {
  return products.filter((p) => p.category === slug);
}

export function getProductsByBrand(brand) {
  return products.filter((p) => p.brand === brand);
}

export function getProductById(id) {
  return products.find((p) => p.id === id);
}

// Her kategoriden sırayla birer ürün alarak karışık bir vitrin oluşturur.
export function getFeaturedProducts(limit = 16) {
  const lists = visibleCategories.map((c) => getProductsByCategory(c.slug)).filter((l) => l.length);
  const out = [];
  for (let round = 0; out.length < limit && round < 3; round++) {
    for (const l of lists) {
      if (l[round] && out.length < limit) out.push(l[round]);
    }
  }
  return out;
}

// Kategori + marka tercihiyle ürün seç (hero slider vb. için).
export function pickProducts(category, count, brands = []) {
  const list = getProductsByCategory(category);
  const preferred = list.filter((p) => brands.includes(p.brand));
  return [...preferred, ...list.filter((p) => !preferred.includes(p))].slice(0, count);
}
