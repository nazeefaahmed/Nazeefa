"use client";
import { useEffect, useState } from 'react';
import HeroNav from './hero-nav';

// Section clips and the theme control, right aligned.
//
// No wordmark. Her name is set across the hero at display size and the tab
// title carries it everywhere else, so repeating it in the corner was the
// third time of asking. Home is still reachable: Work points at the
// homepage, as does every link in the footer.
//
// The links used to sit here at 10px, which is the size a utility nav gets
// and far too quiet for the four places a visitor actually needs. They are
// drawn as clips at 13px now, the same object the work cards are built
// from.
export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    const html = document.documentElement;
    const isDark = html.classList.contains('dark');
    html.classList.toggle('dark', !isDark);
    localStorage.setItem('theme', isDark ? 'light' : 'dark');
  };

  return (
    <header
      // Safe area padding keeps the bar clear of a camera cutout on any
      // handset that hands the page the full screen, and of the notch on
      // the leading edge in landscape. It resolves to zero everywhere else.
      style={{
        paddingTop: 'env(safe-area-inset-top)',
        paddingLeft: 'env(safe-area-inset-left)',
        paddingRight: 'env(safe-area-inset-right)',
      }}
      className={`no-print fixed top-0 left-0 right-0 z-50 bg-paper transition-[border-color] duration-200 ${
        scrolled ? 'border-b border-rule' : 'border-b border-transparent'
      }`}
    >
      {/* Tighter gutters and gap than the page measure on a phone: at 360px
          the page padding and the gap alone were costing 64px, which was the
          difference between the four plates fitting and Contact sliding under
          the theme control. */}
      <div className="max-w-6xl mx-auto px-3 sm:px-8 md:px-12 lg:px-16 py-2.5
                      flex items-center gap-2 sm:gap-6">
        {/* Pushed right, with min-w-0 so the scroll container can shrink
            below its content width on a narrow screen instead of forcing
            the header wider. */}
        <div className="ml-auto min-w-0">
          <HeroNav />
        </div>

        <button
          onClick={toggleTheme}
          className="p-1.5 -mr-1.5 shrink-0 text-muted hover:text-ink transition-colors"
          aria-label="Toggle theme"
        >
          <svg className="w-4 h-4 hidden dark:block" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
          <svg className="w-4 h-4 dark:hidden" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
          </svg>
        </button>
      </div>
    </header>
  );
}
