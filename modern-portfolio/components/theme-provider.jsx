"use client";
import { useEffect, useState } from 'react';
import clsx from 'clsx';

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const stored = localStorage.getItem('theme') || 'light';
    setTheme(stored);
    document.documentElement.classList.toggle('dark', getIsDark(stored));
  }, []);

  function toggle() {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    localStorage.setItem('theme', next);
    document.documentElement.classList.toggle('dark', getIsDark(next));
  }

  // Light is the default, and the only thing that makes it dark is the
  // visitor asking for dark. Following the operating system meant a phone
  // set to dark loaded the site dark, which also disagreed with the inline
  // script in the layout and flipped the page after first paint. A stored
  // 'system' from before resolves to light for the same reason.
  function getIsDark(value) {
    return value === 'dark';
  }

  return (
    <div className={clsx('min-h-screen bg-background text-primary')}>{children}</div>
  );
}

export function ThemeToggleButton() {
  return (
    <button
      onClick={() => {
        const current = localStorage.getItem('theme') || 'light';
        const next = current === 'dark' ? 'light' : 'dark';
        localStorage.setItem('theme', next);
        document.documentElement.classList.toggle('dark', next === 'dark');
      }}
      className="rounded-full border border-black/10 dark:border-white/10 px-3 py-1 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
      aria-label="Toggle theme"
    >
      Toggle theme
    </button>
  );
}
