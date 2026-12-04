'use client';

import { useEffect, useRef, useState } from 'react';

// The ruler at the head of the sequence, with a playhead that tracks how far
// you have scrolled through the work.
//
// The playhead is the one piece of this motif that is not decoration: it is
// a real progress indicator, reading position through the whole work region
// and reporting it the way an edit timeline does. Scrolling down the page
// moves it left to right, so the metaphor does something rather than just
// looking like something.
//
// Deliberately unnumbered. A ruler carrying 00:00:15 would assert a duration
// nothing here measures, and the clips are not positioned on a time axis.
const TICKS = 48;

export default function TimelineRuler({ className = '', fromId = 'work', toId = 'social' }) {
  const [progress, setProgress] = useState(0);
  const frame = useRef(0);

  useEffect(() => {
    const read = () => {
      frame.current = 0;
      const start = document.getElementById(fromId);
      if (!start) return;
      const end = document.getElementById(toId) || start;

      const top = start.getBoundingClientRect().top + window.scrollY;
      const bottom = end.getBoundingClientRect().bottom + window.scrollY;

      // The last screenful cannot be scrolled past, so it is excluded from
      // the span; otherwise the playhead could never reach the end.
      const span = Math.max(1, bottom - top - window.innerHeight);
      const ratio = (window.scrollY - top) / span;
      setProgress(Math.min(1, Math.max(0, ratio)));
    };

    const onScroll = () => {
      if (!frame.current) frame.current = requestAnimationFrame(read);
    };

    read();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, [fromId, toId]);

  return (
    <div className={`relative ${className}`} aria-hidden="true">
      <div className="flex items-end gap-0 h-5 border-b border-ink select-none">
        {Array.from({ length: TICKS }, (_, i) => (
          <span
            key={i}
            className={`flex-1 border-l ${
              i % 8 === 0 ? 'h-full border-muted' : 'h-1.5 border-rule'
            }`}
          />
        ))}
      </div>

      {/* Playhead: the stem sits on the ruler, the head rides above it. */}
      <div
        className="absolute top-0 bottom-0 w-px bg-signal"
        style={{ left: `${progress * 100}%` }}
      >
        <span className="absolute -top-[7px] -left-[5px] block h-[11px] w-[11px] bg-signal" />
      </div>
    </div>
  );
}
