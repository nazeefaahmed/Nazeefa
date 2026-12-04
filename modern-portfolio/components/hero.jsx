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
    <header className="max-w-6xl mx-auto container-px pt-28 lg:pt-32">
      {/* The location super and its tally light are gone: the line below now
          says New York City, and stating it twice in three lines was the
          clumsiest thing on the page. The headshot that sat to the right of
          this is gone too; it still runs on /about. */}
      <h1
        className="font-display font-black
                   text-[clamp(38px,7.4vw,84px)] leading-[1.02] tracking-[-0.035em]"
      >
        {GREETING}
      </h1>

      <p className="font-serif text-[clamp(19px,2.3vw,30px)] text-soft mt-3 max-w-[22em] leading-[1.3]">
        {GREETING_SUB}
      </p>

      {/* Newsrooms she has bylines in, then the organisations she produces
          for. Headed "bylines and clients" rather than "work has appeared in"
          because the two are different credentials and an editor reads the
          latter as a list of publications. Not links: sending a recruiter
          off-site from the first screen is the opposite of the point. */}
      {/* A crawl rather than a static row, the way the ticker runs under a
          bulletin. The list is duplicated so the loop has no seam; the copy
          is hidden from assistive tech so the names are not read out twice.
          It sits above the rule, which now separates it from the work. */}
      <div className="ticker mt-9 -mx-6 sm:-mx-8 md:-mx-12 lg:-mx-16">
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
                  className="ml-2 first:ml-0 border border-rule bg-surface px-3 py-2
                             font-display text-[clamp(11px,1.15vw,13.5px)] font-bold
                             uppercase tracking-[0.04em] whitespace-nowrap leading-none"
                >
                  {outlet}
                </li>
              ))}
              <li className="w-2" aria-hidden="true" />
            </ul>
          ))}
        </div>
      </div>

      <div className="rule-t mt-7" />

      <HeroShowcase />

    </header>
  );
}
