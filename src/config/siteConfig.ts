function sanitizeHttpUrl(raw: string | undefined): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export const SITE_CONFIG = {
  product: {
    id: 'green-dino-01',
    name: 'зелений динозавр',
    description: 'декоративний скловиріб ручної роботи з зеленим порошком',
    priceUah: Number(import.meta.env.VITE_PRODUCT_PRICE_UAH) || 1800,
    details: {
      height: '10см',
      material: 'скло',
      technique: 'гутна',
    },
  },
  // Default links are built in; a VITE_*_URL variable still overrides them.
  socials: {
    telegram:
      sanitizeHttpUrl(import.meta.env.VITE_TELEGRAM_URL) ??
      'https://t.me/ALartStock',
    tiktok:
      sanitizeHttpUrl(import.meta.env.VITE_TIKTOK_URL) ??
      'https://www.tiktok.com/@al_alunik',
    instagram:
      sanitizeHttpUrl(import.meta.env.VITE_INSTAGRAM_URL) ??
      'https://www.instagram.com/allalligator',
  },
} as const;
