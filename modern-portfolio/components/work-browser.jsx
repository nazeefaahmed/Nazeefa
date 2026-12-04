'use client';

import { useMemo, useState } from 'react';
import SectionHead from './section-head';
import TimelineRuler from './timeline-ruler';
import MediumGraphic from './medium-graphic';
import {
  KINDS,
  MEDIA,
  MODES,
  WORK,
  beatsInUse,
  flagFor,
  formatDate,
  mediaInUse,
  mediumFor,
} from '../lib/work';

// Column spans for the selected-work front, as a repeating cycle that always
// fills a twelve column row: 7+5, 5+7, 6+6. Literal class strings, because
// Tailwind scans the source for them and would not generate a computed name.
const FEATURE_SPANS = [
  { className: 'lg:col-span-7', wide: true },
  { className: 'lg:col-span-5', wide: false },
  { className: 'lg:col-span-5', wide: false },
  { className: 'lg:col-span-7', wide: true },
  { className: 'lg:col-span-6', wide: true },
  { className: 'lg:col-span-6', wide: true },
];

// Selected work as cards rather than rows.
//
// There is no artwork to lean on: National Mortgage News and Science serve a
// generic house image for every story, so a photo grid would be the same tile
// repeated thirty times. The colour therefore comes from the beat flag, worn
// as a bar across the top of each card, which is the same signal the outlet
// kicker already carries and the same device as the chyron.
function WorkCard({ item, feature = false }) {
  const flag = flagFor(item);
  const medium = mediumFor(item);

  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener"
      className="group flex h-full flex-col border border-rule bg-surface
                 transition-colors hover:border-brand"
    >
      <span
        className="block h-[5px] shrink-0"
        style={{ background: flag || 'var(--brand)' }}
        aria-hidden="true"
      />

      <div className="flex flex-1 flex-col p-4">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="kicker" style={{ '--flag': flag }}>
            {item.outlet}
          </span>
          {item.format && (
            <span className="meta uppercase tracking-[0.1em]">{item.format}</span>
          )}
        </div>

        <h3
          className={`hed mt-2 transition-colors group-hover:text-brand ${
            feature ? 'text-[clamp(19px,2vw,25px)]' : 'text-[18px]'
          }`}
        >
          {item.title}
        </h3>

        {/* The note collapses rather than fades. Animating grid rows from
            0fr to 1fr takes its height with it, so a resting tile is only
            as tall as its headline; fading alone would have left the gap
            behind and the tiles as big as before. */}
        {item.note && (
          <div
            className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-200
                       group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr]"
          >
            <div className="overflow-hidden">
              <p
                className={`text-soft mt-2 leading-relaxed ${
                  feature ? 'text-[14px]' : 'text-[13px]'
                }`}
              >
                {item.note}
              </p>
            </div>
          </div>
        )}

        <MediumGraphic medium={medium} seed={item.title} color={flag || 'var(--brand)'} />

        {/* Pinned to the foot so the dates line up across cards of
            different heights. */}
        <div className="flex items-baseline gap-3 mt-auto pt-4">
          <span className="meta">{formatDate(item.date)}</span>
          <span
            className="meta ml-auto text-ink transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          >
            &rarr;
          </span>
        </div>
      </div>
    </a>
  );
}

function Chip({ active, children, ...props }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={`font-mono text-[10px] font-semibold uppercase tracking-[0.1em]
                  px-3.5 py-2 border transition-colors ${
                    active
                      ? 'bg-ink text-brand-ink border-ink'
                      : 'border-rule text-muted hover:border-ink hover:text-ink'
                  }`}
      {...props}
    >
      {children}
    </button>
  );
}

// A labelled row of chips. The label matters: with two filters stacked, an
// unlabelled pair of rows reads as one long list of unrelated buttons.
function FilterRow({ label, options, value, onChange }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <span className="meta uppercase tracking-[0.14em] w-14 shrink-0">{label}</span>
      <div className="flex flex-wrap gap-2" role="group" aria-label={`Filter by ${label}`}>
        {options.map((option) => (
          <Chip
            key={option.id}
            active={option.id === value}
            onClick={() => onChange(option.id)}
          >
            {option.label}
          </Chip>
        ))}
      </div>
    </div>
  );
}

// Three fills exactly one row of the grid, so a collapsed grouping never
// leaves a ragged half row.
const PREVIEW_COUNT = 3;

function Group({ group, showLabel }) {
  const [open, setOpen] = useState(false);
  const hidden = group.items.length - PREVIEW_COUNT;
  const collapsible = hidden > 0;
  const preview = group.items.slice(0, PREVIEW_COUNT);

  return (
    <div className="mt-8 first:mt-5">
      {/* Deliberately not .kicker. That class is what the outlet name on every
          row uses, so a grouping set in it looked identical to a masthead and
          the page appeared to list a newsroom called "Business & housing".
          This is the display face in ink with a signal tick, echoing the
          chyron, so it reads as a heading at a glance. */}
      {showLabel && (
        <h4
          className="font-display text-[13px] font-bold uppercase tracking-[0.12em]
                     text-ink border-l-[3px] border-signal pl-2.5 mt-1"
        >
          {group.label}
        </h4>
      )}

      {/* Mode headings only make sense against the full set; in a three-item
          preview they would label groups of one. */}
      {open && group.modes ? (
        group.modes.map((mode) => (
          <div key={mode.id} className="mt-7 first:mt-5">
            <h5 className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
              {mode.label}
            </h5>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mt-3">
              {mode.items.map((item) => (
                <WorkCard key={item.href} item={item} />
              ))}
            </div>
          </div>
        ))
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mt-4">
          {(open ? group.items : preview).map((item) => (
            <WorkCard key={item.href} item={item} />
          ))}
        </div>
      )}

      {collapsible && (
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em]
                     text-brand hover:text-ink transition-colors mt-3.5"
        >
          {open ? 'Show fewer' : `Show all ${group.items.length}`}
        </button>
      )}
    </div>
  );
}

export default function WorkBrowser() {
  const [beat, setBeat] = useState('all');
  const [medium, setMedium] = useState('all');

  const beats = beatsInUse();
  const media = mediaInUse();
  const filtered = beat !== 'all' || medium !== 'all';

  // Both axes are applied in one pass, then the result is sliced by medium and
  // by subject grouping. The two filters are independent: neither constrains
  // the options offered by the other, so any combination is reachable.
  const visible = useMemo(
    () =>
      WORK.filter(
        (item) =>
          (beat === 'all' || item.beats.includes(beat)) &&
          (medium === 'all' || mediumFor(item) === medium)
      ),
    [beat, medium]
  );

  const featured = useMemo(
    () => visible.filter((i) => i.featured).sort((a, b) => b.date.localeCompare(a.date)),
    [visible]
  );

  const sections = useMemo(
    () =>
      MEDIA.filter((m) => m.id !== 'all')
        .map((m) => {
          const items = visible.filter((i) => mediumFor(i) === m.id);

          const groups = KINDS.filter((k) => k.medium === m.id)
            .map((kind) => {
              const kindItems = items
                .filter((i) => i.kind === kind.id)
                .sort((a, b) => b.date.localeCompare(a.date));

              // Modes are a third level and only earn their keep where a
              // grouping is large enough to read as a wall without them.
              const modeIds = [...new Set(kindItems.map((i) => i.mode).filter(Boolean))];
              const modes =
                modeIds.length > 1
                  ? Object.keys(MODES)
                      .filter((id) => modeIds.includes(id))
                      .map((id) => ({
                        id,
                        label: MODES[id],
                        items: kindItems.filter((i) => i.mode === id),
                      }))
                  : null;

              return { ...kind, items: kindItems, modes };
            })
            .filter((g) => g.items.length > 0);

          return { ...m, items, groups };
        })
        .filter((m) => m.items.length > 0),
    [visible]
  );

  return (
    <>
      <section className="max-w-6xl mx-auto container-px pt-20 lg:pt-24" id="work">
        {/* The bridge out of the two showreel bands. They are a showcase;
            everything from here down is the catalogue, so this line says so
            and points at the two filters that make it navigable. */}
        <p className="hed text-[clamp(18px,2.1vw,24px)] text-soft max-w-[34em] mb-7">
          Explore the rest of my work below. Filter by topic or medium, or
          scroll the full catalog.
        </p>

        <SectionHead>Selected work</SectionHead>

        <div className="mt-5 space-y-2.5">
          <FilterRow label="Topic" options={beats} value={beat} onChange={setBeat} />
          <FilterRow label="Medium" options={media} value={medium} onChange={setMedium} />
        </div>

        {filtered && (
          <p className="meta mt-4">
            {visible.length} {visible.length === 1 ? 'piece' : 'pieces'}
            {' · '}
            <button
              type="button"
              onClick={() => {
                setBeat('all');
                setMedium('all');
              }}
              className="link-accent"
            >
              Clear filters
            </button>
          </p>
        )}

        {/* Every piece sets at the same size. There used to be a newspaper
            style lead here, the first featured piece at 42px against 21px for
            everything else, but singling one story out read as an oversized
            row rather than as a front page. */}
        {/* Twelve columns with unequal spans, which is the device every
            editorial reference uses to stop a grid reading as a table. The
            cycle tiles exactly: 7+5, then 5+7, then 6+6, so each row is full
            but no two rows share a rhythm. Cards on a wide span carry a
            larger headline, so the hierarchy comes from the grid rather than
            from singling one story out in oversized type. */}
      </section>

      {/* The ruler rides at the top of the viewport for the length of the
          sequence, the way an edit timeline keeps its ruler fixed above the
          tracks while they scroll beneath. It could not stick before because
          it lived inside a section that ends above the tracks, and a sticky
          element is released the moment its own container scrolls past.
          Offset by the height of the site header so the two stack. */}
      <div className="sticky top-[61px] z-30 bg-paper">
        <div className="max-w-6xl mx-auto container-px pt-3">
          <TimelineRuler />
        </div>
      </div>

      <section className="max-w-6xl mx-auto container-px">

        {featured.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 mt-5">
            {featured.map((item, index) => {
              const span = FEATURE_SPANS[index % FEATURE_SPANS.length];
              return (
                <div key={item.href} className={`sm:col-span-1 ${span.className}`}>
                  <WorkCard item={item} feature={span.wide} />
                </div>
              );
            })}
          </div>
        )}

        {visible.length === 0 && (
          <p className="text-soft text-sm mt-6">
            No pieces match that combination yet. Try widening either filter.
          </p>
        )}

      </section>

      {/* The catalogue gets its own chyron, so the tracks below read as a
          second named section rather than as an unlabelled tail to the
          selected work above. */}
      <section className="max-w-6xl mx-auto container-px pt-16 lg:pt-20">
        <SectionHead>Full catalog</SectionHead>
      </section>

      {/* Alternating full-bleed bands. The page was one unbroken field of
          paper from the masthead to the footer, which is the other half of
          why it read as flat: nothing told the eye where one body of work
          ended and the next began.
          
          The band is a ground change, not a rank signal. These are still
          subordinate to "Selected work" above, which is why the chyron
          appears once and these keep the smaller display heading. */}
      {sections.map((section, index) => (
        <div
          key={section.id}
          id={section.id}
          className={`scroll-mt-24 ${index % 2 === 1 ? 'band' : ''}`}
        >
          <div
            className={`max-w-6xl mx-auto container-px pb-12 lg:pb-14 ${
              index === 0 ? 'pt-8 lg:pt-9' : 'pt-12 lg:pt-14'
            }`}
          >
            <div className="lg:grid lg:grid-cols-[132px_1fr]">
              {/* Track header. Sits in its own gutter against a vertical
                  rule, the way a timeline names V1 or A1 down the left of
                  the sequence. */}
              <div className="lg:sticky lg:top-24 lg:self-start lg:pr-5 lg:text-right">
                <h3 className="font-display text-[clamp(18px,2vw,22px)] font-black uppercase tracking-[-0.01em] leading-none">
                  {section.label}
                </h3>
                <p className="meta mt-2 tracking-[0.14em]">{section.trackId}</p>
              </div>

              <div className="lg:border-l lg:border-ink lg:pl-6 mt-5 lg:mt-0">
                {section.groups.map((group) => (
                  <Group key={group.id} group={group} showLabel={section.groups.length > 1} />
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}
    </>
  );
}
