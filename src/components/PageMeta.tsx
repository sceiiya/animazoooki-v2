import { usePageSeo, type PageSeoOptions } from '@/hooks/usePageSeo';

export default function PageMeta(props: PageSeoOptions) {
  usePageSeo(props);
  return null;
}
