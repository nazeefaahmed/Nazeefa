import SectionHead from '../components/section-head';
import Image from 'next/image';
import Hero from '../components/hero';
import MediaEmbed from '../components/media-embed';
import ContactSection from '../components/contact-section';
import WorkBrowser from '../components/work-browser';
import ReelStrip from '../components/reel-strip';
import SocialStrip from '../components/social-strip';
import { DataStore } from '../lib/dataStoreFirebase';
import { CATALOGUE_MEDIA_KEYS, mediaKey } from '../lib/work';

export const dynamic = 'force-dynamic';

const GALLERY_LIMIT = 3;

// Photographs and social clips still live in Firestore, because those are the
// records the admin panel manages. Written and broadcast work comes from
// lib/work.js instead — see the note at the top of that file.
async function getPhotos() {
  try {
    const photos = await DataStore.getPhotos();

    // Several clips in the gallery are the same packages the catalogue already
    // lists above, so without this they appear twice on one page. Matching is
    // on media identity rather than URL string, because the gallery stores
    // embed URLs and the catalogue stores watch URLs.
    const deduped = photos.filter((photo) => {
      const key = mediaKey(photo.embedUrl || photo.sourceUrl || photo.src);
      return !key || !CATALOGUE_MEDIA_KEYS.has(key);
    });

    // Each embed is roughly a screen tall, so the whole feed at the foot of
    // the page added more scrolling than the entire work catalogue above it.
    return deduped.slice(0, GALLERY_LIMIT);
  } catch (error) {
    console.error('Error loading photos:', error);
    return [];
  }
}

// Label for the link beside a self-hosted clip. Named after wherever it was
// first published, so the link says where it actually goes.
const SOURCE_LABELS = [
  ['instagram.com', 'Instagram'],
  ['tiktok.com', 'TikTok'],
  ['youtube.com', 'YouTube'],
  ['youtu.be', 'YouTube'],
  ['vimeo.com', 'Vimeo'],
];

function sourceLinkLabel(url) {
  try {
    const host = new URL(url).hostname.toLowerCase();
    const match = SOURCE_LABELS.find(([domain]) => host.includes(domain));
    return match ? `Watch on ${match[1]}` : 'Watch the original';
  } catch {
    return 'Watch the original';
  }
}

export default async function Page() {
  const photos = await getPhotos();

  return (
    <main>
      <Hero />

      <ReelStrip />

      <SocialStrip />

      {/* Selected work, then every kind of work in its own section, with a
          beat filter across the top. */}
      <WorkBrowser />

      {/* Labelled for what it actually holds. This was headed "Photography"
          and described as stills shot on assignment, but every record in it is
          a social video embed and not one is a photograph. */}
      {photos.length > 0 && (
        <section className="max-w-6xl mx-auto container-px pt-16 lg:pt-20" id="instagram">
          <SectionHead count={photos.length}>Latest from Instagram</SectionHead>

          <p className="text-soft text-sm leading-relaxed max-w-[44em] mt-4">
            Posted as {'@'}nazreports, beyond the work catalogued above.
          </p>

          {/* Gapless columns: each tile packs straight under the one above, so
              portrait and landscape interlock instead of leaving dead rows. */}
          <div className="mt-6 columns-1 sm:columns-2 lg:columns-3 gap-0 [&>*]:break-inside-avoid [&>*]:leading-[0]">
            {photos.map((photo) => {
              const isVideo = photo.type === 'video';
              // Route on videoKind, not on the presence of a URL — an uploaded
              // clip has no embedUrl and must not be handed to the iframe path.
              // Anything not explicitly an upload is treated as an embed, which
              // keeps records written before videoKind existed on their path.
              const isEmbed = isVideo && photo.videoKind !== 'upload' && Boolean(photo.embedUrl);
              const sourceUrl = isVideo && !isEmbed ? photo.sourceUrl : null;

              if (isEmbed) {
                return (
                  <div key={photo.id}>
                    <MediaEmbed src={photo.embedUrl} title={photo.alt || 'Embedded video'} />
                  </div>
                );
              }

              if (isVideo) {
                // A clip we host ourselves. Height follows the file: the browser
                // knows its intrinsic size, so there is no ratio to guess at.
                return (
                  <figure key={photo.id}>
                    <div className="relative bg-tile">
                      <video
                        src={photo.src}
                        className="block w-full h-auto"
                        controls
                        playsInline
                        preload="metadata"
                      />
                    </div>
                    {sourceUrl && (
                      <figcaption className="leading-normal py-2">
                        <a
                          href={sourceUrl}
                          target="_blank"
                          rel="noopener"
                          className="meta link-accent"
                        >
                          {sourceLinkLabel(sourceUrl)}
                        </a>
                      </figcaption>
                    )}
                  </figure>
                );
              }

              return (
                <div key={photo.id} className="relative aspect-[4/3] overflow-hidden bg-tile">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
              );
            })}
          </div>
        </section>
      )}

      <ContactSection />
    </main>
  );
}
