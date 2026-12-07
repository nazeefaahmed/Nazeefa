'use client';

import Image from 'next/image';
import {
  useScrubbedFrames,
  useCompact,
  useStripPan,
  frameTransform,
  Perforations,
  COMPACT_MOTION,
} from './strip-scrub';

// The second band, and the answer to the line the first one ends on.
//
// The showreel above is the economy work: jobs reports, gas prices, an
// airline collapse. This is the rest of what she shoots, and it is a
// different job — vertical, self-shot, community and culture reporting
// around New York. Giving it its own band says that breadth in one scroll,
// which a mixed strip would have blurred.
//
// Frames are the posters Instagram serves for each post, so every tile is
// a real frame of the video it links to rather than a stand-in.
const FRAMES = [
  {
    src: '/social/election-walk.jpg',
    alt: 'Nazeefa Ahmed reporting to camera on a tree-lined Manhattan path under a title card reading Manhattan walk, NYC election',
    label: 'Asking New Yorkers what matters in this election',
    outlet: '@nazreports',
    href: 'https://www.instagram.com/p/DQkkqUbAIrt/',
  },
  {
    src: '/social/muslims-nyc.jpg',
    alt: 'Nazeefa Ahmed reporting to camera under a title card reading Muslims of New York',
    label: 'Muslims of New York',
    outlet: '@nazreports',
    href: 'https://www.instagram.com/p/DQqVINHgARc/',
  },
  {
    src: '/social/thanksgiving.jpg',
    alt: 'Rows of packed grocery bags ready for collection at a food distribution',
    label: 'Community Kitchen NYC distributes Thanksgiving meals',
    outlet: '@nazreports',
    href: 'https://www.instagram.com/p/DRfpiKfErv-/',
  },
  {
    src: '/social/diwali.jpg',
    alt: 'A dancer performing on stage at a Diwali celebration',
    label: 'Diwali',
    outlet: 'International House',
    href: 'https://www.instagram.com/reel/DflCZGuhFt6/',
  },
  {
    src: '/social/coffee.jpg',
    alt: 'Coffee poured from a jebena into a tray of small cups at an Ethiopian coffee ceremony',
    label: 'Ethiopian coffee ceremony',
    outlet: 'International House',
    href: 'https://www.instagram.com/reel/Df-JKg9Mru9/',
  },
];

export default function SocialStrip() {
  const [trackRef, active, pinned, progress] = useScrubbedFrames(FRAMES.length);
  const compact = useCompact();
  const panned = pinned && compact;
  const [rowRef, panX] = useStripPan(active, panned);

  // Same timing as the reel above: the tail lands once the frames have had
  // their turn, so the sentence finishes as the sequence does. The half
  // before it stands on its own, so the heading still reads at rest.
  const tailIn = pinned ? Math.min(1, Math.max(0, (progress - 0.62) / 0.22)) : 1;

  return (
    <section className="mt-16" aria-labelledby="social-reel-heading">
      {/* Same pinned track as the reel above: the band holds still on screen
          while the surplus scroll plays the frames through. Taller than the
          first because there is one more frame to get through. */}
      <div ref={trackRef} className={pinned ? 'relative h-[300dvh]' : 'relative'}>
      <div className={pinned ? 'sticky top-[12dvh]' : ''}>
      <div className="max-w-6xl mx-auto container-px pb-5">
        <h2
          id="social-reel-heading"
          className="font-display font-black
                     text-[clamp(24px,3.4vw,40px)] leading-[1.05] tracking-[-0.025em]"
        >
          and a whole lot else
          <span
            className="block text-signal motion-reduce:!opacity-100 motion-reduce:!transform-none"
            style={{
              opacity: tailIn,
              transform: `translateY(${(1 - tailIn) * 14}px)`,
              filter: `blur(${(1 - tailIn) * 5}px)`,
            }}
          >
            and I shoot and cut it myself.
          </span>
        </h2>
      </div>

      <div className="bg-tile">
      <Perforations />

      {/* Height is tied to the viewport rather than the column width, on
          every screen. A 9:16 frame sized off the width overflowed the band
          on a short phone and cut the bottom perforations off; driving it
          from the height means a shorter screen gets a smaller frame
          instead of a clipped one. */}
      {/* The clip holds the padding and hides the overflow; the row inside
          it is what travels. Perspective sits on the row so the frames are
          its direct children and keep their depth through the pan. */}
      <div
        className={`px-3 sm:px-10 lg:px-16 py-4 ${
          panned ? 'overflow-hidden' : 'overflow-x-auto lg:overflow-visible'
        }`}
      >
      <div
        ref={rowRef}
        className="flex gap-2 justify-start lg:justify-center
                   [perspective:1150px] [transform-style:preserve-3d]"
        style={panned ? { transform: `translateX(${panX}px)` } : undefined}
      >
        {/* aria-label is set outright because the outlet and title are two
            block spans, and the accessible name computation runs them
            together into one unreadable word. */}
        {FRAMES.map((frame, index) => (
          <a
            key={frame.src}
            href={frame.href}
            target="_blank"
            rel="noopener"
            aria-label={`${frame.label}, ${frame.outlet}`}
            style={frameTransform(
              active,
              index,
              compact ? COMPACT_MOTION : { lift: 105, rise: 10, turn: 96, grow: 0.05 }
            )}
            className="group relative shrink-0 w-auto h-[min(58dvh,480px)]
                       lg:h-[44dvh] lg:max-h-[420px] aspect-[9/16]
                       [transform-style:preserve-3d] will-change-transform
                       transition-transform duration-75 ease-linear
                       focus-visible:outline-offset-[-3px]
                       motion-reduce:!transform-none"
          >
            <Image
              src={frame.src}
              alt={frame.alt}
              fill
              sizes="(max-width: 1024px) 280px, 250px"
              className="object-cover transition-opacity duration-200 group-hover:opacity-70"
            />

            {/* Hover only, to match the reel above and the work cards below. */}
            <span
              className="absolute inset-x-0 bottom-0 p-3 opacity-0 transition-opacity
                         duration-200 group-hover:opacity-100 group-focus-visible:opacity-100
                         bg-gradient-to-t from-black/85 to-transparent"
            >
              <span className="block font-mono text-[10px] font-semibold uppercase
                               tracking-[0.1em] text-signal">
                {frame.outlet}
              </span>
              <span className="block font-mono text-[10px] font-semibold uppercase
                               tracking-[0.1em] text-white mt-1">
                {frame.label}
              </span>
            </span>
          </a>
        ))}
      </div>
      </div>

      <Perforations />
      </div>
      </div>
      </div>
    </section>
  );
}
