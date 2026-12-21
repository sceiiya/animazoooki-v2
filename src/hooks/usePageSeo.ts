import { useEffect } from 'react';
import {
  DEFAULT_DESCRIPTION,
  SITE_NAME,
  absoluteUrl,
  pageTitle,
  resolveImageUrl,
  truncateDescription,
} from '@/seo/site';

export type PageSeoType = 'website' | 'article' | 'product';

export interface PageSeoOptions {
  title: string;
  description?: string;
  path: string;
  type?: PageSeoType;
  image?: string;
  noIndex?: boolean;
}

function upsertMeta(attribute: 'name' | 'property', key: string, content: string) {
  const selector = `meta[${attribute}="${key}"]`;
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let element = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', 'canonical');
    document.head.appendChild(element);
  }
  element.setAttribute('href', href);
}

export function usePageSeo({
  title,
  description = DEFAULT_DESCRIPTION,
  path,
  type = 'website',
  image,
  noIndex = false,
}: PageSeoOptions) {
  useEffect(() => {
    const fullTitle = pageTitle(title);
    const metaDescription = truncateDescription(description);
    const canonical = absoluteUrl(path);
    const ogImage = resolveImageUrl(image);

    document.title = fullTitle;

    upsertMeta('name', 'description', metaDescription);
    upsertMeta('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow');
    upsertCanonical(canonical);

    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', metaDescription);
    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:url', canonical);
    upsertMeta('property', 'og:image', ogImage);
    upsertMeta('property', 'og:site_name', SITE_NAME);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', fullTitle);
    upsertMeta('name', 'twitter:description', metaDescription);
    upsertMeta('name', 'twitter:image', ogImage);
  }, [title, description, path, type, image, noIndex]);
}
