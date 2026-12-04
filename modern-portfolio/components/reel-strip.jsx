'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

// Frames lifted from the showreel, run full bleed as a filmstrip.
//
// These were already in the repo and unused: real pictures of the work, with
// her own chyrons and graphics burned in, which is the one kind of imagery
// this site can actually source. The publications serve a generic house
// image for every story, so there is nothing to build an article grid from.
//
// Set on the dark tile ground between two rows of perforations, so the strip
// reads as film and answers the filmstrip drawn on every Video clip below.
// Each frame links to the piece it was cut from. Three were traced to posts
// on @nazreports and now point straight at them; the fourth is b-roll from
// a package that cannot be identified from the frame alone, so it points at
// the Video track rather than at a guess.
const FRAMES = [
  {
    src: '/reel/frame-1.jpg',
    alt: 'Chyron reading: Spirit Airlines shutdown removes low-cost flying options',
    label: 'Spirit Airlines shutdown',
    href: 'https://www.instagram.com/p/DYDS33ivG4G/',
  },
  {
    src: '/reel/frame-2.jpg',
    alt: 'Graphic reading 115,000 jobs added, source April 2026 jobs report, Bureau of Labor Statistics',
    label: 'The April jobs report, explained',
    href: 'https://www.instagram.com/p/DYP2xGqvi2c/',
  },
  {
    src: '/reel/frame-3.jpg',
    alt: 'Chyron reading: Skyrocketing gas prices strain NYC taxi drivers',
    label: 'Gas prices and NYC taxi drivers',
    href: 'https://www.instagram.com/p/DXws-8ZgE7m/',
  },
  {
    src: '/reel/frame-4.jpg',
    alt: 'An interview filmed on the street with an NYC News Service microphone',
    label: 'Reporting for NYC News Service',
    href: '#video',
  },
];

// Scroll progress across the strip, mapped so the four frames come forward
// one after another rather than all at once.
//
// They sit in a row, so scrolling vertically passes all four at the same
// moment; a naive distance-from-centre effect would pop the lot together.
// Instead the section's own progress through the viewport is stretched over
// the frame count, which makes scrolling feel like scrubbing the strip.
function useScrubbedFrames(count) {
  const ref = useRef(null);
  const frame = useRef(0);
  const [active, setActive] = useState(-1);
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

  return [ref, active, pinned];
}

function Perforations() {
  return (
    <div className="flex gap-2 px-3 py-[5px]" aria-hidden="true">
      {Array.from({ length: 56 }, (_, i) => (
        <span key={i} className="flex-1 h-[5px] bg-paper/25" />
      ))}
    </div>
  );
}

export default function ReelStrip() {
  const [trackRef, active, pinned] = useScrubbedFrames(FRAMES.length);

  return (
    <section className="mt-16" aria-labelledby="reel-heading">
      {/* Heading and band are pinned together inside a track taller than
          the viewport, so both hold still on screen while the surplus
          scroll plays the frames through. They release when the track runs
          out. The heading sits inside the sticky block rather than above
          it, otherwise it scrolls away and leaves the strip unlabelled for
          the length of the animation. */}
      <div ref={trackRef} className={pinned ? 'relative h-[260vh]' : 'relative'}>
      <div className={pinned ? 'sticky top-[14vh]' : ''}>
      <div className="max-w-6xl mx-auto container-px pb-6">
        <h2
          id="reel-heading"
          className="font-display font-black
                     text-[clamp(24px,3.4vw,40px)] leading-[1.05] tracking-[-0.025em]"
        >
          I make videos about the economy
        </h2>
      </div>

      <div className="bg-tile">
      <Perforations />

      <div className="flex gap-2 px-3 sm:px-10 lg:px-16 py-10 overflow-x-auto lg:overflow-visible [perspective:1150px]">
        {FRAMES.map((frame, index) => {
          const external = frame.href.startsWith('http');

          // Signed, so a frame knows whether the scrub is still coming at
          // it or has already gone past.
          const offset = active < 0 ? 2 : active - (index + 0.5);
          const away = Math.min(1, Math.abs(offset));

          // Sharpened so the frame snaps forward over a short stretch of
          // scroll rather than easing across its neighbours. A linear
          // falloff had all four part-raised at once, which read as drift
          // instead of a swipe.
          const near = (1 - away) ** 2.2;

          // The tilt belongs to the pass, not to the distance. Keying it to
          // distance left every frame sitting at a permanent 26 degrees and
          // dimmed before the animation had begun. This peaks midway in and
          // midway out and is zero at both rest and the top of the swing,
          // so the strip lies flat until the scrub arrives, tips through,
          // and settles flat again.
          const swing = offset * (1 - away);

          return (
            <a
              key={frame.src}
              href={frame.href}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener' : undefined}
              style={{
                transform: [
                  `translateZ(${near * 130}px)`,
                  `translateY(${near * -14}px)`,
                  `rotateY(${swing * -104}deg)`,
                  `scale(${1 + near * 0.06})`,
                ].join(' '),
                zIndex: near > 0.4 ? 10 : 1,
              }}
              className="group relative shrink-0 w-[78vw] sm:w-[46vw] lg:w-auto lg:flex-1 aspect-video
                         [transform-style:preserve-3d] will-change-transform
                         transition-transform duration-75 ease-linear
                         focus-visible:outline-offset-[-3px]
                         motion-reduce:!transform-none"
            >
              <Image
                src={frame.src}
                alt={frame.alt}
                fill
                sizes="(max-width: 640px) 78vw, (max-width: 1024px) 46vw, 25vw"
                className="object-cover transition-opacity duration-200 group-hover:opacity-70"
              />

              {/* The label only appears on hover: the frames carry their own
                  burnt-in chyrons, and a caption over every one would fight
                  with them. */}
              <span
                className="absolute inset-x-0 bottom-0 p-3 font-mono text-[10px] font-semibold
                           uppercase tracking-[0.1em] text-white opacity-0 transition-opacity
                           duration-200 group-hover:opacity-100 group-focus-visible:opacity-100
                           bg-gradient-to-t from-black/80 to-transparent"
              >
                {frame.label}
              </span>
            </a>
          );
        })}
      </div>

      <Perforations />
      </div>
      </div>
      </div>
    </section>
  );
}
