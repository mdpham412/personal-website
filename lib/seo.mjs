import { siteUrl } from './content.mjs';

export const homepageUrl = new URL('/', siteUrl).href;
export const siteDescription =
  'Personal website of Dũng (ziyn), features an about me and a blog.';

export const creator = {
  '@type': 'Person',
  '@id': `${homepageUrl}#ziyn`,
  name: 'ziyn',
  url: homepageUrl,
  sameAs: ['https://github.com/mdpham412'],
};

export const socialImage = {
  url: '/og.png',
  width: 1200,
  height: 630,
  alt: `${creator.name} — mdpham.net`,
};
