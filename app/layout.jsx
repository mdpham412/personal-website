import localFont from 'next/font/local';
import Navbar from './Navbar';
import { getAbout, getCategories } from '../lib/content.mjs';
import 'katex/dist/katex.min.css';
import './globals.css';

const overusedGrotesk = localFont({
  src: './fonts/OverusedGroteskRoman-VF.woff2',
  weight: '300 900',
  display: 'swap',
});

export const metadata = {
  title: {
    default: '(ﾉ◕ヮ◕)ﾉ*:･ﾟ✧',
    template: '(ﾉ◕ヮ◕)ﾉ - %s',
  },
  description: 'Personal website',
  icons: {
    icon: '/favicon.svg',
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
