import localFont from 'next/font/local';
import Navbar from './Navbar';
import { getAbout, getCategories } from '../lib/content.mjs';
import './globals.css';

const overusedGrotesk = localFont({
  src: './fonts/OverusedGroteskRoman-VF.woff2',
  weight: '300 900',
  display: 'swap',
});

const siteDescription =
  'Personal website of Dũng (ziyn), features an about me and a blog.';

export const metadata = {
  metadataBase: new URL('https://mdpham.net'),
  title: {
    default: '(ﾉ◕ヮ◕)ﾉ*:･ﾟ✧',
    template: '(ﾉ◕ヮ◕)ﾉ - %s',
  },
  description: siteDescription,
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    title: '(ﾉ◕ヮ◕)ﾉ*:･ﾟ✧',
    description: siteDescription,
    url: 'https://mdpham.net',
    siteName: 'mdpham.net',
    type: 'website',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: '(ﾉ◕ヮ◕)ﾉ*:･ﾟ✧ — mdpham.net',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '(ﾉ◕ヮ◕)ﾉ*:･ﾟ✧',
    description: siteDescription,
    images: ['/og.png'],
  },
};

const themeInitScript = `(() => {
  const sys = window.matchMedia('(prefers-color-scheme: dark)');
  let saved;
  try { saved = localStorage.getItem('theme'); } catch {}
  document.documentElement.dataset.theme =
    saved === 'light' || saved === 'dark' ? saved : sys.matches ? 'dark' : 'light';
})();`;

export default function RootLayout({ children }) {
  const about = getAbout();
  const categories = getCategories();

  return (
    <html lang="en" className={overusedGrotesk.className} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <main className="page">
          <Navbar
            title={about.title}
            categories={categories.map(({ slug, title }) => ({ slug, title }))}
          />
          {children}
        </main>
      </body>
    </html>
  );
}
