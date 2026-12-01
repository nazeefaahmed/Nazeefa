'use client';

import { useMemo, useState } from 'react';
import SectionHead from './section-head';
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

// One row in a list of work. The headline carries the weight; outlet and date
// sit in mono above and beside it, the way a kicker and folio would in print.
function WorkRow({ item }) {
  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener"
      className="group block rule-b py-5 transition-colors hover:bg-brand/[0.035]"
    >
      <div className="flex items-baseline gap-4">
        <span className="kicker" style={{ '--flag': flagFor(item) }}>
          {item.outlet}
        </span>
        {item.format && <span className="meta uppercase tracking-[0.08em]">{item.format}</span>}
        <span className="meta ml-auto whitespace-nowrap">{formatDate(item.date)}</span>
      </div>

      <h3 className="hed text-[clamp(17px,1.9vw,21px)] mt-2 max-w-[34em] transition-colors group-hover:text-brand">
        {item.title}
      </h3>

      {item.note && (
        <p className="text-soft text-sm mt-1.5 leading-relaxed max-w-[44em]">{item.note}</p>
      )}
    </a>
  );
}

// The front-page lead. Deliberately much larger than a WorkRow: a portfolio
// where every item is the same size tells a recruiter nothing about what the
// reporter is proudest of.
function LeadStory({ item }) {
  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener"
      className="group block rule-b py-7 transition-colors hover:bg-brand/[0.035]"
    >
      <div className="flex items-baseline gap-4">
        <span className="kicker" style={{ '--flag': flagFor(item) }}>
          {item.outlet}
        </span>
        {item.format && <span className="meta uppercase tracking-[0.08em]">{item.format}</span>}
        <span className="meta ml-auto whitespace-nowrap">{formatDate(item.date)}</span>
      </div>

      <h3 className="hed text-[clamp(26px,4vw,42px)] mt-3 max-w-[26em] transition-colors group-hover:text-brand">
        {item.title}
      </h3>

      {item.note && (
        <p className="text-soft text-[clamp(15px,1.5vw,17px)] mt-3 leading-relaxed max-w-[40em]">
          {item.note}
        </p>
      )}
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

const PREVIEW_COUNT = 4;

function Group({ group, showLabel }) {
  const [open, setOpen] = useState(false);
  const hidden = group.items.length - PREVIEW_COUNT;
  const collapsible = hidden > 0;
  const preview = group.items.slice(0, PREVIEW_COUNT);

  return (
    <div className="mt-8 first:mt-5">
      {showLabel && (
        <h3 className="font-serif text-[19px] font-semibold rule-b pb-2.5">{group.label}</h3>
      )}

      {/* Mode headings only make sense against the full set; in a four-item
          preview they would label groups of one. */}
      {open && group.modes ? (
        group.modes.map((mode) => (
          <div key={mode.id} className="mt-6 first:mt-4">
            <h4 className="kicker text-muted">{mode.label}</h4>
            <div className="mt-1">
              {mode.items.map((item) => (
                <WorkRow key={item.href} item={item} />
              ))}
            </div>
          </div>
        ))
      ) : (
        <div className="mt-1">
          {(open ? group.items : preview).map((item) => (
            <WorkRow key={item.href} item={item} />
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

        {featured.length > 0 ? (
          <div className="mt-6">
            <LeadStory item={featured[0]} />
            {featured.slice(1).map((item) => (
              <WorkRow key={item.href} item={item} />
            ))}
          </div>
        ) : (
          visible.length > 0 && (
            <p className="text-soft text-sm mt-6">
              Nothing flagged as selected work in this combination. The full list below
              still applies.
            </p>
          )
        )}

        {visible.length === 0 && (
          <p className="text-soft text-sm mt-6">
            No pieces match that combination yet. Try widening either filter.
          </p>
        )}
      </section>

      {/* Medium is the outer structure. Subject groupings sit inside it, and
          only appear when a medium holds more than one of them. */}
      {sections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          className="max-w-6xl mx-auto container-px pt-16 lg:pt-20"
        >
          <SectionHead count={section.items.length}>{section.label}</SectionHead>

          <p className="text-soft text-sm leading-relaxed max-w-[44em] mt-4">{section.blurb}</p>

          {section.groups.map((group) => (
            <Group key={group.id} group={group} showLabel={section.groups.length > 1} />
          ))}
        </section>
      ))}
    </>
  );
}
