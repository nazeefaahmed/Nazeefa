import HeroShowcase from './hero-showcase';
import { OUTLETS } from '../lib/work';
import { GREETING, GREETING_SUB } from '../lib/site';

// The hero opens by introducing her rather than by stamping a name. It was a
// broadcast title card, her name in heavy caps over a location super, which
// is correct for a news graphic and cold for a person's own site.
//
// The greeting runs on into the line beneath it, so the two read as one
// sentence broken across two sizes.
export default function Hero() {
  return (
    <>
      <header className="max-w-6xl mx-auto container-px pt-20 lg:pt-24 pb-9">
        {/* The location super and its tally light are gone: the line below
            now says New York City, and stating it twice in three lines was
            the clumsiest thing on the page. The headshot that sat to the
            right of this is gone too; it still runs on /about. */}
        <h1
          className="font-display font-black
                     text-[clamp(38px,7.4vw,84px)] leading-[1.02] tracking-[-0.035em]"
        >
          {GREETING}
        </h1>

        <p className="font-serif text-[clamp(19px,2.3vw,30px)] text-soft mt-3 max-w-[22em] leading-[1.3]">
          {GREETING_SUB}
        </p>
      </header>

      {/* The crawl, run full bleed on midnight. It was white plates on a
          near-white ground, which is the one thing a news ticker never is:
          the band under a bulletin is dark, and the colour was only
          appearing at the very bottom of the page.

          Sitting outside the container rather than breaking out of it with
          negative margins, so it reaches the viewport edge without the
          scrollbar arithmetic that trick needs. */}
      <div className="on-midnight ticker py-2">
        <div className="ticker-track">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              className="flex shrink-0 items-center"
              aria-hidden={copy === 1 ? 'true' : undefined}
            >
              {OUTLETS.map((outlet) => (
                <li
                  key={outlet}
                  className="flex items-center font-display text-[clamp(11px,1.1vw,13px)]
                             font-bold uppercase tracking-[0.08em] whitespace-nowrap leading-none"
                >
                  {outlet}
                  <span
                    className="mx-5 h-[5px] w-[5px] shrink-0 bg-signal"
                    aria-hidden="true"
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto container-px pt-10">
        <HeroShowcase />
      </div>
    </>
  );
}
