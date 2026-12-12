'use client';

import { useEffect, useRef, useState } from 'react';
import { faMoon } from '@fortawesome/free-solid-svg-icons/faMoon';
import { faSun } from '@fortawesome/free-solid-svg-icons/faSun';

function FaIcon({ def, className }) {
  const [w, h, , , d] = def.icon;
  return (
    <svg
      className={className}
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

export default function ThemeToggle() {
  const [theme, setTheme] = useState(null);
  const hasPreference = useRef(false);

  useEffect(() => {
    const sys = window.matchMedia('(prefers-color-scheme: dark)');

    try {
      const saved = localStorage.getItem('theme');
      hasPreference.current = saved === 'light' || saved === 'dark';
    } catch {}

    setTheme(document.documentElement.dataset.theme || (sys.matches ? 'dark' : 'light'));

    const onChange = (event) => {
      if (!hasPreference.current) {
        const next = event.matches ? 'dark' : 'light';
        document.documentElement.dataset.theme = next;
        setTheme(next);
      }
    };

    sys.addEventListener('change', onChange);
    return () => sys.removeEventListener('change', onChange);
  }, []);

  const isDark = theme === 'dark';
  const label = theme ? `Switch to ${isDark ? 'light' : 'dark'} theme` : 'Switch theme';

  function toggle() {
    const next = isDark ? 'light' : 'dark';
    hasPreference.current = true;
    document.documentElement.dataset.theme = next;
    setTheme(next);
    try {
      localStorage.setItem('theme', next);
    } catch {}
  }

  return (
    <button
      className="theme-toggle"
      type="button"
      aria-label={label}
      title={label}
      onClick={toggle}
    >
      <FaIcon def={faSun} className="theme-icon theme-icon-sun" />
      <FaIcon def={faMoon} className="theme-icon theme-icon-moon" />
    </button>
  );
}
