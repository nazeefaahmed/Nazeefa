'use client';

import { useEffect, useRef, useState } from 'react';

// Renders each gallery item as the social post it actually is: the platform's
// own embed, shown whole — avatar, handle, caption and like count included.
// Platform is detected from the URL, so anything added through Admin → Media
// lands in the right branch on its own.
//
// An earlier version cropped every platform's chrome away so only the video
// band showed. That looked tidier but hid what these are, and the cropping
// needed the media's aspect ratio, which the embed never tells us — so it was
// inferred from the reported height and got it wrong often enough to slice the
// chyron off news clips. Showing the whole post removes the guesswork.

const MEASURE_TIMEOUT_MS = 4000;

function detectPlatform(url = '') {
  if (url.includes('instagram.com')) return 'instagram';
  if (url.includes('tiktok.com')) return 'tiktok';
  return 'generic';
}

// Tracks the tile's own width. Only TikTok needs it, but it has to follow
// resizes and column-count changes.
function useElementWidth() {
  const ref = useRef(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    setWidth(el.offsetWidth);
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return [ref, width];
}

/* ---------------------------------------------------------------- Instagram */

// Instagram's embed is responsive and reports its rendered height back over
// postMessage, so the only job here is to listen and match it. The height moves
// with the caption, which is why it is taken from the embed rather than
// calculated. Until it answers we hold a plausible height instead of
// collapsing the tile and shifting the rest of the page when it arrives.
const IG_FALLBACK_HEIGHT_PX = 640;

// Instagram's embed ends with a "Add a comment…" row that invites a visitor
// to post on her account from the middle of a portfolio. It is a fixed
// height UI row rather than part of the media, so trimming a constant off
// the bottom removes it without the aspect-ratio guesswork that made an
// earlier attempt at cropping slice the chyrons off news clips. Measured
// against the live embed at 46px including its separator.
const IG_COMMENT_ROW_PX = 46;

// Instagram's embed will not lay itself out narrower than this. Give it less
// and it keeps its 326px layout and overflows, so the tile's right edge
// slices through the video. In a narrower tile the iframe is rendered at
// this width and scaled down to fit, the same way the TikTok card is.
const IG_MIN_WIDTH_PX = 326;

function InstagramFrame({ src, title }) {
  const [containerRef, tileWidth] = useElementWidth();
  const iframeRef = useRef(null);
  const [frameHeight, setFrameHeight] = useState(null);
  const [timedOut, setTimedOut] = useState(false);

  useEffect(() => {
    const handleMessage = (event) => {
      if (!String(event.origin).includes('instagram.com')) return;

      // Several embeds can be on the page; only take the message from ours.
      const frame = iframeRef.current;
      if (!frame || event.source !== frame.contentWindow) return;

      let payload = event.data;
      if (typeof payload === 'string') {
        try {
          payload = JSON.parse(payload);
        } catch {
          return;
        }
      }

      const height = payload?.details?.height ?? payload?.height;
      if (typeof height === 'number' && height > 0) setFrameHeight(height);
    };

    window.addEventListener('message', handleMessage);
    const timer = setTimeout(() => setTimedOut(true), MEASURE_TIMEOUT_MS);
    return () => {
      window.removeEventListener('message', handleMessage);
      clearTimeout(timer);
    };
  }, []);

  const measured = frameHeight ?? IG_FALLBACK_HEIGHT_PX;

  // Scale only when the tile is too narrow for Instagram's layout; wider
  // tiles get a full-width iframe that reflows on its own. The reported
  // height is in the iframe's own pixels, so it is scaled with it.
  const scale = tileWidth && tileWidth < IG_MIN_WIDTH_PX ? tileWidth / IG_MIN_WIDTH_PX : 1;

  // The tile is shorter than the frame, so the last row falls outside it and
  // is clipped by the tile's overflow. The iframe itself keeps its full
  // height; squashing it would compress the video instead.
  const visible = Math.max(120, Math.round((measured - IG_COMMENT_ROW_PX) * scale));

  return (
    <Tile containerRef={containerRef} style={{ height: `${visible}px` }}>
      <iframe
        ref={iframeRef}
        src={src}
        title={title}
        scrolling="no"
        className="absolute left-0 top-0 border-0 transition-opacity duration-300"
        style={{
          width: scale < 1 ? `${IG_MIN_WIDTH_PX}px` : '100%',
          height: `${measured}px`,
          transform: scale < 1 ? `scale(${scale})` : undefined,
          transformOrigin: '0 0',
          opacity: frameHeight || timedOut ? 1 : 0,
        }}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    </Tile>
  );
}

/* ------------------------------------------------------------------- TikTok */

// TikTok's embed does NOT reflow to the width you give it: its card is pinned
// by the embed's own CSS to `width/min-width/max-width: 325px`. Render it in a
// wider iframe and the card just sits centred with white either side. So the
// iframe is given exactly that width and the whole card is scaled to the tile —
// the embed lays itself out as TikTok intends, then we scale it up bodily.
//
// Measured against the live embed, in the embed's own (unscaled) pixels.
//
// This was 855, which described a card that no longer exists: TikTok used to
// stack a "Watch now" bar, author, caption and sound rows beneath the video.
// It now renders the 9:16 video alone with the controls overlaid, so 325 wide
// comes to 578 tall (325 x 16/9 = 577.8). The extra 277px showed as a block
// of empty white below every TikTok clip.
const TIKTOK_COLUMN_WIDTH = 325;
const TIKTOK_CARD_HEIGHT = 578;

function TikTokFrame({ src, title }) {
  const [containerRef, width] = useElementWidth();

  const scale = width ? width / TIKTOK_COLUMN_WIDTH : null;
  const tileHeight = scale ? Math.round(TIKTOK_CARD_HEIGHT * scale) : null;

  return (
    <Tile
      containerRef={containerRef}
      style={
        tileHeight
          ? { height: `${tileHeight}px` }
          : { aspectRatio: `${TIKTOK_COLUMN_WIDTH} / ${TIKTOK_CARD_HEIGHT}` }
      }
    >
      <iframe
        src={src}
        title={title}
        scrolling="no"
        className="absolute left-0 top-0 border-0"
        style={{
          width: `${TIKTOK_COLUMN_WIDTH}px`,
          height: `${TIKTOK_CARD_HEIGHT}px`,
          transform: scale ? `scale(${scale})` : undefined,
          transformOrigin: '0 0',
          opacity: scale ? 1 : 0,
        }}
        allowFullScreen
        allow="encrypted-media;"
      />
    </Tile>
  );
}

/* ------------------------------------------------ YouTube / Vimeo / other */

function GenericFrame({ src, title }) {
  return (
    <Tile style={{ aspectRatio: '16 / 9' }}>
      <iframe
        src={src}
        title={title}
        className="absolute inset-0 w-full h-full border-0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    </Tile>
  );
}

/* --------------------------------------------------------------------- Tile */

// Square-cornered and on the palette tokens. This was left on the old design
// system: a 2xl radius and a slate ring, sitting inside the square hairline
// border its callers draw. A rounded box inside a square box leaves a visible
// gap at all four corners, which is the dead space around every clip.
//
// The ground is --surface rather than --tile because both platforms render
// their cards on white; a dark tile showed as a rim down the sides.
function Tile({ containerRef, style, children }) {
  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden bg-surface border border-rule"
      style={style}
    >
      {children}
    </div>
  );
}

export default function MediaEmbed({ src, title = 'Embedded video' }) {
  switch (detectPlatform(src)) {
    case 'instagram':
      return <InstagramFrame src={src} title={title} />;
    case 'tiktok':
      return <TikTokFrame src={src} title={title} />;
    default:
      return <GenericFrame src={src} title={title} />;
  }
}
