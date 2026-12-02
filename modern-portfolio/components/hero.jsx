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
      <div className="rule-t mt-10 pt-5">
        <p className="meta uppercase tracking-[0.14em]">Work in</p>

        {/* Sized to clear the seven names on one line at the container's
            full width. Below that it wraps rather than overflowing, because
            forcing a single line on a phone would just cut the list off. */}
        <ul className="flex flex-wrap lg:flex-nowrap gap-x-5 xl:gap-x-7 gap-y-1 mt-2.5">
          {OUTLETS.map((outlet) => (
            <li
              key={outlet}
              className="font-display text-[clamp(13px,1.35vw,16px)] font-semibold
                         tracking-[-0.01em] whitespace-nowrap"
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
