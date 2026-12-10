'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import ThemeToggle from './ThemeToggle';

export default function Navbar({ title, categories }) {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const isBlog = pathname === '/blog' || pathname.startsWith('/blog/');

  return (
    <header className="site-header">
      <Link
        href="/"
        className={`site-title${isHome ? ' is-active' : ''}`}
        aria-current={isHome ? 'page' : undefined}
      >
        {title}
      </Link>
      <div className="header-right">
        <nav aria-label="Pages" className="home-nav">
          {categories.map((cat) => {
            const href = `/${cat.slug}`;
            const active = pathname === href;
            return (
              <Link
                key={cat.slug}
                href={href}
                className={active ? 'is-active' : undefined}
                aria-current={active ? 'page' : undefined}
              >
                <em>
                  <strong>{cat.title}</strong>
                </em>
              </Link>
            );
          })}
          <Link
            href="/blog"
            className={isBlog ? 'is-active' : undefined}
            aria-current={isBlog ? 'page' : undefined}
          >
            <em>
              <strong>blog</strong>
            </em>
          </Link>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
