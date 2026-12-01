import Image from 'next/image';
import HeroShowcase from './hero-showcase';
import { OUTLETS } from '../lib/work';
import { LOCATION, NAME, TAGLINE } from '../lib/site';

// The hero is built as a title card rather than a page heading. A broadcast
// package opens on a name and a location super before anyone speaks, and that
// is exactly the job this does: say who, say where, then roll the tape.
//
// The name is set in heavy Archivo caps on a very tight track, which is the
// register of news graphics rather than of a magazine masthead — the serif
// display it replaces was the single most generic thing on the page.
export default function Hero() {
  return (
    <header className="max-w-6xl mx-auto container-px pt-28 lg:pt-32">
      {/* Location super. The filled square is the tally light — the lamp that
          says a camera is hot — which is the smallest possible way to put the
          on-camera half of the work before the viewer. */}
      <div className="grid lg:grid-cols-[1fr_280px] lg:gap-14 lg:items-end">
      <div>
      <p className="flex items-center gap-2.5">
        <span
          className="inline-block h-2 w-2 bg-signal shrink-0"
          aria-hidden="true"
        />
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-ink">
          {LOCATION}
        </span>
      </p>

      <h1
        className="font-display font-black uppercase mt-4
                   text-[clamp(44px,9vw,104px)] leading-[0.92] tracking-[-0.035em]"
      >
        {NAME.split(' ').map((word) => (
          <span key={word} className="block">
            {word}
          </span>
        ))}
      </h1>

      <p className="font-serif text-[clamp(17px,2vw,23px)] text-soft mt-6 max-w-[30em] leading-[1.45]">
{TAGLINE}
      </p>

      </div>

      {/* A recruiter should know whose portfolio this is before they read a
          word. The headshot was buried on /about, so the homepage carried no
          picture of her at all, which is most of why it read as flat. It sits
          beside the title card rather than above it, so it costs no scroll. */}
      <div className="mt-8 lg:mt-0 max-w-[220px] lg:max-w-none">
        <div className="relative aspect-[3/4] overflow-hidden border border-rule bg-surface">
          <Image
            src="/nazeefa-headshot.jpg"
            alt="Nazeefa Ahmed"
            fill
            sizes="(max-width: 1024px) 220px, 280px"
            className="object-cover object-top"
            priority
          />
        </div>
      </div>
      </div>

      {/* Newsrooms she has bylines in, then the organisations she produces
          for. Headed "bylines and clients" rather than "work has appeared in"
          because the two are different credentials and an editor reads the
          latter as a list of publications. Not links: sending a recruiter
          off-site from the first screen is the opposite of the point. */}
      <div className="rule-t mt-10 pt-5">
        <p className="meta uppercase tracking-[0.14em]">Bylines and clients</p>
        <ul className="flex flex-wrap gap-x-7 gap-y-1 mt-3">
          {OUTLETS.map((outlet) => (
            <li
              key={outlet}
              className="font-display text-[clamp(14px,1.6vw,18px)] font-semibold tracking-[-0.01em]"
            >
              {outlet}
            </li>
          ))}
        </ul>
      </div>

      <HeroShowcase />

    </header>
  );
}
