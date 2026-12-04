'use client';

import { useEffect, useRef, useState } from 'react';

// The scroll-scrub shared by the two filmstrip bands on the homepage.
//
// Both bands pin themselves and play their frames through as the surplus
// scroll is spent, so the behaviour lives here once rather than in each
// band. What differs between them is only the frames and the copy.

// Scroll progress across a strip, mapped so the frames come forward one
// after another rather than all at once.
//
// They sit in a row, so scrolling vertically passes all of them at the same
// moment; a naive distance-from-centre effect would pop the lot together.
// Instead the section's own progress through the viewport is stretched over
// the frame count, which makes scrolling feel like scrubbing the strip.
export function useScrubbedFrames(count) {
  const ref = useRef(null);
  const frame = useRef(0);
  const [active, setActive] = useState(-1);
  const [progress, setProgress] = useState(0);
  const [pinned, setPinned] = useState(true);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      // No pinning either: the tall track exists only to buy scroll for the
      // animation, and without the animation it is just dead space.
      setPinned(false);
      return;
    }

    const read = () => {
      frame.current = 0;
      const el = ref.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      // How far through the track we are. The track is taller than the
      // viewport by design; that surplus is the scroll the band stays
      // pinned for.
      const travel = Math.max(1, rect.height - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / travel));

      // Swept half a frame wide at each end so the first frame starts flat
      // and the last one finishes flat rather than snapping at the edges.
      setActive(progress * (count + 1) - 0.5);
      setProgress(progress);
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
  }, [count]);

  return [ref, active, pinned, progress];
}

// The transform for one frame, given where the scrub currently is.
//
// `near` is sharpened so the frame snaps forward over a short stretch of
// scroll rather than easing across its neighbours; a linear falloff had
// every frame part-raised at once, which read as drift instead of a swipe.
//
// The tilt belongs to the pass, not to the distance. Keying it to distance
// left every frame sitting at a permanent angle before the animation had
// begun. `swing` peaks midway in and midway out and is zero at both rest
// and the top of the swing, so the strip lies flat until the scrub arrives,
// tips through, and settles flat again.
export function frameTransform(active, index, { lift = 130, rise = 14, turn = 104, grow = 0.06 } = {}) {
  const offset = active < 0 ? 2 : active - (index + 0.5);
  const away = Math.min(1, Math.abs(offset));
  const near = (1 - away) ** 2.2;
  const swing = offset * (1 - away);

  return {
    transform: [
      `translateZ(${near * lift}px)`,
      `translateY(${near * -rise}px)`,
      `rotateY(${swing * -turn}deg)`,
      `scale(${1 + near * grow})`,
    ].join(' '),
    zIndex: near > 0.4 ? 10 : 1,
  };
}

// The sprocket holes along both edges of the band.
//
// Colour is written as an explicit color-mix rather than `bg-paper/25`:
// the palette tokens hold full hex values, so Tailwind cannot fold an
// opacity modifier into them and silently emitted a transparent colour
// instead, which left these invisible.
export function Perforations() {
  return (
    <div className="flex gap-2 px-3 py-[5px]" aria-hidden="true">
      {Array.from({ length: 56 }, (_, i) => (
        <span
          key={i}
          className="flex-1 h-[5px] bg-[color-mix(in_srgb,var(--sand)_30%,transparent)]"
        />
      ))}
    </div>
  );
}
