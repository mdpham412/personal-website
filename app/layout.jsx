import localFont from 'next/font/local';
import ThemeToggle from './ThemeToggle';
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
};

const themeInitScript = `(() => {
  const sys = window.matchMedia('(prefers-color-scheme: dark)');
  let saved;
  try { saved = localStorage.getItem('theme'); } catch {}
  document.documentElement.dataset.theme =
    saved === 'light' || saved === 'dark' ? saved : sys.matches ? 'dark' : 'light';
})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={overusedGrotesk.className} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <ThemeToggle />
        <main className="page">{children}</main>
      </body>
    </html>
  );
}
