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

export default function ReelStrip() {
  const [trackRef, active, pinned] = useScrubbedFrames(FRAMES.length);
  const compact = useCompact();
  // Only a pinned strip can be panned: without the pinning there is no
  // scrub driving it, and the row goes back to being swipeable by hand.
  const panned = pinned && compact;
  const [rowRef, panX] = useStripPan(active, panned);

  return (
    <section className="mt-16" aria-labelledby="reel-heading">
      {/* Heading and band are pinned together inside a track taller than
          the viewport, so both hold still on screen while the surplus
          scroll plays the frames through. They release when the track runs
          out. The heading sits inside the sticky block rather than above
          it, otherwise it scrolls away and leaves the strip unlabelled for
          the length of the animation. */}
      <div ref={trackRef} className={pinned ? 'relative h-[260dvh]' : 'relative'}>
      <div className={pinned ? 'sticky top-[14dvh]' : ''}>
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

      {/* The clip holds the padding and hides the overflow; the row inside
          it is what travels. Perspective sits on the row so the frames are
          its direct children and keep their depth through the pan. */}
      <div
        className={`px-3 sm:px-10 lg:px-16 py-5 ${
          panned ? 'overflow-hidden' : 'overflow-x-auto lg:overflow-visible'
        }`}
      >
      <div
        ref={rowRef}
        className="flex gap-2 [perspective:1150px] [transform-style:preserve-3d]"
        style={panned ? { transform: `translateX(${panX}px)` } : undefined}
      >
        {FRAMES.map((frame, index) => {
          const external = frame.href.startsWith('http');

          return (
            <a
              key={frame.src}
              href={frame.href}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener' : undefined}
              style={frameTransform(active, index, compact ? COMPACT_MOTION : undefined)}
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
      </div>

      <Perforations />
      </div>
      </div>
      </div>
    </section>
  );
}
