'use client';

import MediaEmbed from './media-embed';
import { SHOWCASE, embedUrlFor, formatDate } from '../lib/work';

// Opens the page on the work itself rather than on a reel of it. Each tile is
// the platform's real embed, so a visitor can watch without leaving, and the
// caption underneath says what they are looking at — an embed on its own
// reads as a social feed, not as a portfolio.
//
// The row under the lead is capped near 320px a column because those are
// 9:16 verticals: any wider and they push the whole page down before a
// recruiter has read a single headline.
function ShowcaseTile({ item, className }) {
  const embed = embedUrlFor(item.href);
  if (!embed) return null;

  return (
    <figure className={className}>
      <MediaEmbed src={embed} title={item.title} />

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
}

// The first piece is the lead and gets a row of its own; it is a horizontal
// clip, so it can run wide without pushing the page down the way a vertical
// would. The rest sit in a row beneath it.
export default function HeroShowcase() {
  if (SHOWCASE.length === 0) return null;

  const [lead, ...rest] = SHOWCASE;

  return (
    <section className="mt-10" aria-label="Featured work">
      <ShowcaseTile item={lead} className="w-full max-w-[600px] mx-auto" />

      {rest.length > 0 && (
        // From lg up the three share one row and shrink together, so a
        // 1024px laptop window does not strand the third tile on a row of
        // its own. The embeds scale themselves to whatever width they get.
        <div className="mt-10 flex flex-wrap lg:flex-nowrap items-start justify-center gap-6">
          {rest.map((item) => (
            <ShowcaseTile
              key={item.href}
              item={item}
              className="w-full sm:w-[290px] lg:w-auto lg:flex-1 lg:min-w-0 lg:max-w-[300px]"
            />
          ))}
        </div>
      )}
    </section>
  );
}
