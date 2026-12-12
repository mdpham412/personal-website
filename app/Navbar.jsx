'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { faBars } from '@fortawesome/free-solid-svg-icons/faBars';
import { faXmark } from '@fortawesome/free-solid-svg-icons/faXmark';
import ThemeToggle from './ThemeToggle';

function MenuIcon({ def }) {
  const [w, h, , , d] = def.icon;
  return (
    <svg
      width="20"
      height="20"
      viewBox={`0 0 ${w} ${h}`}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d={d} />
    </svg>
  );
}

export default function Navbar({ title, categories }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isHome = pathname === '/';
  const isBlog = pathname === '/blog' || pathname.startsWith('/blog/');

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <header className="site-header">
      <Link
        href="/"
        className="site-title"
        aria-current={isHome ? 'page' : undefined}
      >
        {title}
      </Link>
      <div className="header-controls">
        <ThemeToggle />
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <MenuIcon def={open ? faXmark : faBars} />
        </button>
      </div>
      <nav
        id="site-nav"
        aria-label="Pages"
        className={`home-nav${open ? ' is-open' : ''}`}
      >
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
    </header>
  );
}
