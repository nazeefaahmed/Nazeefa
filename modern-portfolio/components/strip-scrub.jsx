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

// True below the lg breakpoint, where the frames cannot all sit on screen at
// once. Starts false so the server and the first client render agree, then
// corrects on mount.
export function useCompact() {
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(max-width: 1023px)');
    const read = () => setCompact(query.matches);
    read();
    query.addEventListener('change', read);
    return () => query.removeEventListener('change', read);
  }, []);

  return compact;
}

// Pans the row so whichever frame the scrub is on sits in the middle of the
// screen.
//
// On a laptop every frame is already visible, so the scrub on its own reads
// as a swipe down the strip. A phone fits barely one and a half, so the same
// animation plays almost entirely off-screen: the band pins, the page stops
// moving, and most of what that pinned scroll buys is never seen. Moving the
// strip under the scrub instead means each frame arrives at the centre,
// takes its turn and leaves.
//
// Geometry comes from layout rather than from a bounding rect, because the
// rect already carries the very transform this is working out.
export function useStripPan(active, enabled) {
  const rowRef = useRef(null);
  const [box, setBox] = useState(null);

  useEffect(() => {
    const row = rowRef.current;
    const clip = row && row.parentElement;
    if (!row || !clip) return;

    const measure = () => {
      const frames = row.children;
      if (!frames.length) return;

      const padding = window.getComputedStyle(clip);
      const padLeft = parseFloat(padding.paddingLeft) || 0;
      const padRight = parseFloat(padding.paddingRight) || 0;
      const frame = frames[0].offsetWidth;
      // Width plus gap, taken from the gap between two frames rather than
      // assumed, so changing the Tailwind gap cannot desynchronise this.
      const step =
        frames.length > 1 ? frames[1].offsetLeft - frames[0].offsetLeft : frame;

      setBox({
        frame,
        step,
        padLeft,
        width: clip.clientWidth,
        content: padLeft + (frames.length - 1) * step + frame + padRight,
      });
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(clip);
    return () => observer.disconnect();
  }, [enabled]);

  if (!enabled || !box) return [rowRef, 0];

  // active is swept half a frame wide at each end, so dropping the half
  // turns it back into a frame index.
  const index = Math.max(0, active - 0.5);
  const centred = box.width / 2 - box.padLeft - index * box.step - box.frame / 2;

  // Never pan past either end: the strip should stay full rather than drift
  // in from empty space.
  const furthest = Math.min(0, box.width - box.content);
  return [rowRef, Math.min(0, Math.max(furthest, centred))];
}

// A phone sits much closer to a centred frame than a laptop does, so the
// same depth and rotation that read as a swipe on a wide screen read as a
// lurch on a narrow one.
export const COMPACT_MOTION = { lift: 70, rise: 8, turn: 64, grow: 0.04 };
