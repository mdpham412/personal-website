import { getCategories, getPosts, siteUrl } from '../lib/content.mjs';

export const dynamic = 'force-static';

export default function sitemap() {
  const paths = [
    '/',
    '/blog',
    ...getCategories().map(({ slug }) => `/${slug}`),
    ...getPosts().map(({ slug }) => `/blog/${slug}`),
  ];

  return paths.map((path) => ({ url: new URL(path, siteUrl).href }));
}
