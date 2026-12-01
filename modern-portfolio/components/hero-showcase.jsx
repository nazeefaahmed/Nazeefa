'use client';

import MediaEmbed from './media-embed';
import { SHOWCASE, embedUrlFor, formatDate } from '../lib/work';

// Opens the page on the work itself rather than on a reel of it. Each tile is
// the platform's real embed, so a visitor can watch without leaving, and the
// caption underneath says what they are looking at — an embed on its own
// reads as a social feed, not as a portfolio.
//
// Columns are capped near 320px because these are 9:16 verticals: any wider
// and two of them push the whole page down before a recruiter has read a
// single headline.
export default function HeroShowcase() {
  if (SHOWCASE.length === 0) return null;

  return (
    <section className="mt-10" aria-label="Featured work">
      <p className="meta uppercase tracking-[0.14em]">Start here</p>

      <div className="mt-4 flex flex-wrap gap-6">
        {SHOWCASE.map((item) => {
          const embed = embedUrlFor(item.href);
          if (!embed) return null;

          return (
          <figure key={item.href} className="w-full sm:w-[300px] lg:w-[320px]">
            <div className="border border-rule bg-surface">
              <MediaEmbed src={embed} title={item.title} />
            </div>

            <figcaption className="mt-3">
              <div className="flex items-baseline gap-3">
                <span className="kicker">{item.outlet}</span>
                <span className="meta ml-auto whitespace-nowrap">{formatDate(item.date)}</span>
              </div>
              <a
                href={item.href}
                target="_blank"
                rel="noopener"
                className="hed block text-[17px] mt-1.5 hover:text-brand transition-colors"
              >
                {item.title}
              </a>
            </figcaption>
          </figure>
          );
        })}
      </div>
    </section>
  );
}
