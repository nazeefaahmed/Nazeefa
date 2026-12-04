import SectionHead from '../../components/section-head';
import ContactSection from '../../components/contact-section';
import MediaEmbed from '../../components/media-embed';
import { embedUrlFor } from '../../lib/work';

const ABOUT_CLIP = 'https://www.instagram.com/p/DgIpuKqPFgp/';

export const metadata = {
  title: 'About · Nazeefa Ahmed',
  description:
    'Nazeefa Ahmed is an American and Canadian journalist, a multimedia reporter and producer in New York City covering housing, markets and the economy.',
};

const RECOGNITION = [
  {
    what: 'Dow Jones News Fund',
    who: 'Business Reporting Program',
  },
  {
    what: 'A-Mark Journalism Master’s Scholarship',
    who: 'A-Mark Foundation',
  },
  {
    what: 'Anne O’Hare McCormick Memorial Fund Scholarship',
    who: 'The Newswomen’s Club of New York',
  },
  // These two carry no distinct award name, so the tile leads with the body
  // that gave it. Two tiles both headed "Scholarship recipient" read as a
  // duplicate at a glance.
  {
    what: 'Islamic Scholarship Fund',
    who: 'Scholarship recipient',
  },
  {
    what: 'South Asian Journalists Association',
    who: 'Scholarship recipient',
  },
  {
    what: 'Snyder Institute Summer Student Research Day Winner',
    who: 'First place, poster presentation',
    when: '2024',
  },
];

export default function About() {
  return (
    <main className="max-w-6xl mx-auto container-px pt-20 lg:pt-24 pb-24">
      <p className="kicker text-[13px] tracking-[0.12em]">About</p>

      <h1 className="font-serif text-display-md font-medium mt-4 max-w-[16em]">
        I&rsquo;m an American and Canadian multimedia journalist and producer in
        New York City.
      </h1>

      <div className="grid lg:grid-cols-[1fr_340px] lg:gap-14 mt-10">
        <div className="max-w-[33em]">
          <p className="text-[17px] leading-[1.65] text-soft">
            My beat is the economy, and I aim to tell stories about it in ways a person
            can actually use. A mortgage rate stays abstract until you are the one
            deciding whether to sell. A jobs report is just a number until it explains why
            someone is applying to no avail. I report those stories in whatever form
            carries them best, which some weeks means a camera and a two-minute package,
            and sometimes it is a breakdown of a court filing.
          </p>
          <p className="text-[17px] leading-[1.65] text-soft mt-5">
            I got here from science, reading biology papers and solving probability
            problems. I also spent a summer doing research at the Snyder Institute for
            Chronic Diseases. What I worked out slowly was that the part I loved the most
            was explaining the work to someone who had not been in the room. So I ran
            the campus paper instead, and then went to Washington DC to write about
            research for Science.
          </p>
          <p className="text-[17px] leading-[1.65] text-soft mt-5">
            Whether the document in front of me is a genome-wide association study or an
            FHFA servicing report, I read critically and produce for clarity. I keep
            ending up in the same territory, where business and science and technology run
            into one another.
          </p>
        </div>

        {/* Her own introduction, in the medium she works in. A still
            headshot said less here than thirty seconds of her presenting
            does, on a page whose whole claim is that she is multimedia. */}
        <div className="mt-10 lg:mt-0">
          <MediaEmbed
            src={embedUrlFor(ABOUT_CLIP)}
            title="About me, a short introduction from Nazeefa Ahmed"
          />
        </div>
      </div>

      {/* ------------------------------------------------------ recognition */}
      <section className="mt-16">
        <SectionHead>Recognition</SectionHead>

        {/* Tiles rather than a stack of hairline rows. The rows were the same
            shape as the work rows on the homepage, which made the about page
            read as a second résumé — and it was the only non-prose element
            here, so the whole page came across as a list. */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mt-6">
          {RECOGNITION.map((item) => (
            <div
              key={item.what + item.who}
              className="flex flex-col border border-rule bg-surface p-5"
            >
              {item.when && <span className="meta">{item.when}</span>}

              <h3 className="hed text-[17px] mt-1 leading-snug">{item.what}</h3>

              {item.note && (
                <p className="text-soft text-sm mt-2 leading-relaxed">{item.note}</p>
              )}

              {/* Pushed to the foot so the org lines up across tiles of
                  different heights. */}
              {item.who && <p className="kicker mt-auto pt-4">{item.who}</p>}
            </div>
          ))}
        </div>
      </section>

      <ContactSection links={[{ href: '/', label: 'See the work' }, { href: '/resume', label: 'Resume' }]} />
    </main>
  );
}
