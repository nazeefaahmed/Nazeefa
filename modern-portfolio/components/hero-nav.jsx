import Link from 'next/link';

// Navigation as a run of clips butted together on a track.
//
// It was a vertical stack of four beside the greeting, which left a tall
// dead column and pushed the whole hero down. As one continuous strip it
// costs a single row instead of four, and butting the plates edge to edge
// with no gaps is what a sequence of adjacent clips actually looks like.
//
// The shared edges collapse with a negative margin so neighbouring plates
// draw one rule between them rather than two stacked hairlines.
const LINKS = [
  { href: '/#work', label: 'Work' },
  { href: '/about', label: 'About' },
  { href: '/resume', label: 'Resume' },
  { href: '/#contact', label: 'Contact' },
];

// A single row of clips, butted together so shared rules stay single and
// the four read as one object. Lives in the fixed header, so it is reachable
// from anywhere on the page rather than only at the top.
//
// On a narrow screen the row scrolls sideways instead of wrapping or hiding
// behind a hamburger: wrapping would make the fixed header two rows tall and
// eat the viewport, and shrinking the type back down would undo the whole
// point of moving it out of the header in the first place.
// Home, drawn as the transport control that returns a playhead to the start
// of a sequence. The wordmark used to do this job; with her name out of the
// corner there was no way back to the homepage from /about or /resume except
// the Work link, which is oblique. A skip-to-start button says "back to the
// beginning" without spelling her name a third time.
function SkipToStart() {
  return (
    <Link
      href="/"
      aria-label="Back to the start"
      title="Back to the start"
      className="group relative shrink-0 border border-rule bg-surface transition-colors
                 hover:border-brand hover:z-10"
    >
      <span className="block h-[3px] bg-signal" aria-hidden="true" />
      <span className="flex items-center justify-center px-3.5 py-2 transition-colors group-hover:text-brand">
        <svg viewBox="0 0 16 16" width="13" height="13" fill="currentColor" aria-hidden="true">
          <rect x="2.5" y="3" width="2" height="10" rx="0.4" />
          <path d="M13.5 3.6v8.8a.5.5 0 0 1-.78.41L6.2 8.41a.5.5 0 0 1 0-.82l6.52-4.4a.5.5 0 0 1 .78.42Z" />
        </svg>
      </span>
    </Link>
  );
}

export default function HeroNav() {
  return (
    <nav
      aria-label="Sections"
      className="flex flex-nowrap overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      <SkipToStart />

      {LINKS.map((link, index) => (
        <Link
          key={link.href}
          href={link.href}
          className={`group relative shrink-0 border border-rule bg-surface transition-colors
                      hover:border-brand hover:z-10 -ml-px`}
        >
          <span className="block h-[3px] bg-signal" aria-hidden="true" />
          <span
            className="block px-4 sm:px-5 py-2 font-display text-[13px] font-bold
                       uppercase tracking-[0.06em] transition-colors group-hover:text-brand"
          >
            {link.label}
          </span>
        </Link>
      ))}
    </nav>
  );
}
