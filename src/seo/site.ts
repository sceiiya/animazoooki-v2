export const SITE_URL = 'https://animazoooki-v2.vercel.app';
export const SITE_NAME = 'AnimeZuki';
export const SITE_TITLE_SUFFIX = 'AnimeZuki Merch Co.';
export const DEFAULT_DESCRIPTION =
  'Shop premium anime merch at AnimeZuki: T-shirts, figures, stickers, and more from Hololive, Nijisanji, Mushoku Tensei, and Spy x Family.';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;
export const THEME_COLOR = '#a50113';

export function absoluteUrl(path: string): string {
  if (!path) return SITE_URL;
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

export function truncateDescription(text: string, maxLength = 160): string {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (cleaned.length <= maxLength) return cleaned;
  return `${cleaned.slice(0, maxLength - 1).trimEnd()}…`;
}

export function pageTitle(title: string): string {
  if (!title || title === SITE_NAME) return `${SITE_NAME} | ${SITE_TITLE_SUFFIX}`;
  if (title.includes(SITE_NAME)) return title;
  return `${title} | ${SITE_NAME}`;
}

export function resolveImageUrl(image?: string): string {
  if (!image) return DEFAULT_OG_IMAGE;
  if (image.startsWith('http://') || image.startsWith('https://')) return image;
  if (typeof window !== 'undefined') {
    try {
      return new URL(image, window.location.origin).href;
    } catch {
      return absoluteUrl(image);
    }
  }
  return absoluteUrl(image);
}
