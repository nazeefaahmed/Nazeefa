// A small graphic strip on every clip, drawn differently for each medium, so
// a track is identifiable at a glance the way a picture track and a sound
// track are in an edit.
//
// All four are generated from the piece's title rather than at random. A
// random figure would redraw on every render and, worse, would produce
// different markup on the server than in the browser and break hydration.
// The same title always draws the same strip.
function hashOf(seed) {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  return hash;
}

function series(seed, count, min, range) {
  let hash = hashOf(seed);
  return Array.from({ length: count }, () => {
    hash = (hash * 1664525 + 1013904223) >>> 0;
    return min + (hash % range);
  });
}

const STRIP = 'h-7 mt-2.5';

// Sound: amplitude over time.
function Waveform({ seed, color }) {
  return (
    <div className={`flex items-center gap-[2px] ${STRIP}`}>
      {series(seed, 44, 22, 78).map((height, i) => (
        <span key={i} className="flex-1" style={{ height: `${height}%`, background: color, opacity: 0.42 }} />
      ))}
    </div>
  );
}

// Picture: a filmstrip, frames between two rows of perforations.
function Filmstrip({ color }) {
  const row = (size) => (
    <div className="flex gap-[3px]" style={{ height: size }}>
      {Array.from({ length: 18 }, (_, i) => (
        <span key={i} className="flex-1" style={{ background: color, opacity: 0.34 }} />
      ))}
    </div>
  );

  return (
    <div className={`flex flex-col justify-center gap-[2px] ${STRIP}`}>
      {row('3px')}
      <div className="flex gap-[3px] h-[13px]">
        {Array.from({ length: 6 }, (_, i) => (
          <span key={i} className="flex-1" style={{ background: color, opacity: 0.42 }} />
        ))}
      </div>
      {row('3px')}
    </div>
  );
}

// Text: a block of set copy, ragged at the last line.
function TextLines({ seed, color }) {
  const widths = series(seed, 5, 58, 42);
  return (
    <div className={`flex flex-col justify-center gap-[4px] ${STRIP}`}>
      {widths.map((width, i) => (
        <span
          key={i}
          className="block h-[2px]"
          style={{ width: `${i === widths.length - 1 ? Math.min(width, 46) : width}%`, background: color, opacity: 0.42 }}
        />
      ))}
    </div>
  );
}

// Social: a run of vertical frames, outlined rather than filled so it does
// not read as a second waveform.
function VerticalFrames({ color }) {
  return (
    <div className={`flex items-center gap-[5px] ${STRIP}`}>
      {Array.from({ length: 8 }, (_, i) => (
        <span
          key={i}
          className="h-[22px] w-[12px] border"
          style={{ borderColor: color, opacity: 0.45 }}
        />
      ))}
    </div>
  );
}

export default function MediumGraphic({ medium, seed, color }) {
  switch (medium) {
    case 'audio':
      return <Waveform seed={seed} color={color} />;
    case 'video':
      return <Filmstrip color={color} />;
    case 'social':
      return <VerticalFrames color={color} />;
    case 'articles':
      return <TextLines seed={seed} color={color} />;
    default:
      return null;
  }
}
