import { EMAIL, LOCATION, NAME, SOCIALS, TAGLINE_SHORT } from '../../lib/site';

export const metadata = {
  title: `Résumé · ${NAME}`,
  description: `${TAGLINE_SHORT} Experience at National Mortgage News, Science, NYC News Service and The Gauntlet.`,
};

// A web page rather than a PDF, at Nazeefa's request. Two reasons it is the
// better artefact: a recruiter can read it without a download, and search
// engines can read it at all. The print rules in globals.css mean "save as
// PDF" still produces a clean document, so nothing is lost by not shipping a
// binary.
//
// Content is a faithful transcription of the LaTeX source. The phone number in
// that file is deliberately omitted: a public page puts it in front of
// scrapers, and the email and LinkedIn are enough to make contact.

import SectionHead from '../../components/section-head';
import ContactSection from '../../components/contact-section';

const CONTACT = [
  { label: EMAIL, href: `mailto:${EMAIL}` },
  { label: LOCATION },
  ...SOCIALS.filter((s) => s.label !== 'Substack'),
];

const EXPERIENCE = [
  {
    role: 'Multimedia Communications Fellow',
    org: 'International House',
    where: 'New York City',
    when: 'Sep. 2026 – Present',
    bullets: [
      'Pitch video concepts to administration and own each piece end to end, from concept and shoot to edit and publication.',
      'Film on-camera attendee interviews at live events and write accompanying social copy to package each story for Instagram.',
      {
        text: 'Lead post-production on event highlight Reels in Premiere Pro: ',
        links: [
          { label: 'Fall Fiesta', href: 'https://www.instagram.com/reel/De-bAfDiT4v/' },
          { label: 'Diwali', href: 'https://www.instagram.com/reel/DflCZGuhFt6/' },
          { label: 'Ethiopian coffee event', href: 'https://www.instagram.com/reel/Df-JKg9Mru9/' },
        ],
        after: '.',
      },
    ],
  },
  {
    role: 'Social Media Video Intern',
    org: 'Brooklyn Org',
    where: 'New York City',
    when: 'Oct. 2026 – Present',
    bullets: [
      {
        text: 'Script, shoot and edit platform-native ',
        links: [
          { label: 'short-form videos', href: 'https://www.instagram.com/bklynorg/reel/Df9_NKMxbUq/' },
        ],
        after: ' on tight deadlines, from marketing promos to community storytelling.',
      },
      'Repurpose horizontal footage into vertical Reels and TikToks with on-screen captions and Canva thumbnail graphics.',
      'Proofread captions and on-screen text before publishing so every video is accurate and consistent with brand standards.',
    ],
  },
  {
    role: '@nazreports',
    org: 'Independent Creator, Instagram',
    where: 'New York City',
    when: 'Oct. 2025 – Present',
    bullets: [
      {
        text: 'Script, host on camera and edit short-form vertical ',
        links: [{ label: 'videos', href: 'https://www.instagram.com/nazreports/' }],
        after: ' that take audiences behind the scenes of news reporting.',
      },
    ],
  },
  {
    role: 'Research Assistant',
    org: 'Craig Newmark Graduate School of Journalism at CUNY',
    where: 'New York City',
    when: 'Aug. 2025 – Present',
    bullets: [
      'Field research queries on student reporting and investigative projects, navigating public databases and the Bloomberg Terminal.',
      'Maintain the school’s research guide and manage books and materials to Library of Congress cataloguing.',
    ],
  },
  {
    role: 'Dow Jones News Fund Business Intern',
    org: 'National Mortgage News',
    where: 'New York City',
    when: 'June 2026 – Aug. 2026',
    bullets: [
      {
        text: 'Filed ',
        links: [
          { label: '38 stories', href: 'https://www.nationalmortgagenews.com/author/nazeefa-ahmed' },
        ],
        after:
          ' on daily deadlines, explaining complex earnings, litigation and housing market news for a B2B audience.',
      },
      'Published stories in the CMS with full metadata, scheduled social posts and tracked engagement analytics in Sprout Social.',
      {
        text: 'Built ',
        links: [
          {
            label: 'Flourish graphics',
            href: 'https://www.nationalmortgagenews.com/news/data-center-boom-shifts-rural-property-valuations',
          },
        ],
        after:
          ' for an enterprise story on how the data center boom is shifting rural property valuations.',
      },
    ],
  },
  {
    role: 'Diverse Voices in Science Journalism News Intern',
    org: 'Science',
    where: 'Washington, DC',
    when: 'June 2025 – Sep. 2025',
    bullets: [
      {
        text: 'Scripted and hosted an on-camera ',
        links: [
          {
            label: 'TikTok explainer',
            href: 'https://www.tiktok.com/@sciencemagazine/video/7537326976789400862',
          },
        ],
        after: ' (62K views) and hosted and edited ',
        links2: [
          {
            label: 'a 15-minute podcast interview',
            href: 'https://www.science.org/content/podcast/mother-lode-mexican-mammoths-how-water-pollution-enters-air-and-book-playing-dead',
          },
        ],
        after2: ' in Descript.',
      },
      {
        text: 'Wrote 14 stories on ',
        links: [
          {
            label: 'science policy',
            href: 'https://www.science.org/content/article/democrats-stage-science-fair-canceled-grants-show-what-s-been-lost',
          },
          {
            label: 'genetics',
            href: 'https://www.science.org/content/article/genome-wide-study-makes-quantum-leap-understanding-stuttering',
          },
          {
            label: 'earthquake tech',
            href: 'https://www.science.org/content/article/google-alerts-offer-quick-cheap-earthquake-warnings',
          },
        ],
        after: ', drawing 44,000+ page views and 1M+ social impressions.',
      },
      'Produced short video clips for social distribution and wrote summaries for the award-winning ScienceAdviser newsletter.',
    ],
  },
  {
    role: 'Editor-in-Chief',
    roleNote: 'previously News Editor and News Assistant',
    org: 'Gauntlet Publications Society',
    where: 'Calgary, Canada',
    when: 'May 2022 – Apr. 2025',
    bullets: [
      'Led a team of 10 editors and 400 volunteer contributors serving 37,000 readers, directing weekly pitch meetings across nine sections and editing to Canadian Press style.',
      'Launched a weekly newsletter to hold onto readers after Bill C-18 pushed Meta to block Canadian news on Facebook.',
      'Co-led 2023 Alberta provincial election coverage, interviewing candidates as well as university and government leaders.',
    ],
  },
];

const EDUCATION = [
  {
    school: 'Craig Newmark Graduate School of Journalism',
    degree: 'Master of Arts, Journalism, Business Reporting and Video',
    where: 'New York City',
    bullets: [
      {
        text: 'Produced and edited a ',
        links: [
          {
            label: 'three-minute documentary-style feature',
            href: 'https://www.instagram.com/reel/DRxdRXcD0Sh/',
          },
        ],
        after: ' built from field interviews, natural sound and b-roll.',
      },
      {
        text: 'Booked interviews a week ahead and produced two-minute TV packages on ',
        links: [
          { label: 'healthcare jobs', href: 'https://www.instagram.com/p/DXc71XTgC1j/' },
          { label: 'tip-flation', href: 'https://www.instagram.com/p/DXK29VBgPLg/' },
        ],
        after: ' on same-day deadlines.',
      },
      {
        text: 'Reported business stories on ',
        links: [
          {
            label: 'climate risk',
            href: 'https://bizeconreporting.journalism.cuny.edu/2026/06/16/climate-change-worsens-hailstorms-in-colorado-driving-up-premiums-for-everyone/',
          },
          {
            label: 'economic indicators and housing',
            href: 'https://bizeconreporting.journalism.cuny.edu/author/nazeefaahmed-2-2-2/',
          },
          {
            label: 'stocks',
            href: 'https://coveringcompanies.journalism.cuny.edu/2026/10/09/berkshire-hathaway-invests-heavily-in-lennar-barely-in-d-r-horton/',
          },
        ],
        after: ', charting data in Datawrapper and Flourish.',
      },
    ],
  },
  {
    school: 'University of Calgary',
    degree: 'Bachelor of Science, Honours, Natural Sciences (Biology and Mathematics)',
    where: 'Calgary, Canada',
  },
];

const SKILLS = [
  {
    group: 'Video and audio',
    items:
      'Premiere Pro, CapCut, Descript, Pro Tools, scripting, podcast editing, TV packages, Shoflo rundowns',
  },
  {
    group: 'Camera',
    items: 'Canon C100 Mark I, Canon XF605, DJI Mavic 3 Pro, DJI Osmo Pocket 3',
  },
  {
    group: 'Graphics',
    items: 'After Effects (in progress), Canva, lower thirds, Datawrapper, Flourish, Excel, RStudio',
  },
  {
    group: 'Social and audience',
    items: 'Sprout Social (scheduling, analytics), CMS publishing, Instagram Reels, TikTok, newsletters',
  },
  {
    group: 'Editorial',
    items: 'Fact-checking, copyediting, proofreading, AP and Canadian Press style, Bloomberg Terminal',
  },
  {
    group: 'Coverage areas',
    items: 'Public policy, politics and elections, business and the economy, litigation, science',
  },
];

// Bullets are either a plain string or a shape with inline links. Rendering
// them through one component keeps the data readable in the arrays above,
// which is where edits actually get made.
function Bullet({ bullet }) {
  if (typeof bullet === 'string') return <>{bullet}</>;

  const series = (links) =>
    links.map((link, index) => (
      <span key={link.href}>
        <a href={link.href} target="_blank" rel="noopener" className="link-accent">
          {link.label}
        </a>
        {index < links.length - 2 ? ', ' : index === links.length - 2 ? ' and ' : ''}
      </span>
    ));

  return (
    <>
      {bullet.text}
      {bullet.links && series(bullet.links)}
      {bullet.after}
      {bullet.links2 && series(bullet.links2)}
      {bullet.after2}
    </>
  );
}

function Bullets({ bullets }) {
  if (!bullets) return null;
  return (
    <ul className="mt-2.5 space-y-1.5">
      {bullets.map((bullet, index) => (
        <li
          key={index}
          className="text-soft text-sm leading-relaxed max-w-[52em] pl-4 relative
                     before:absolute before:left-0 before:top-[0.62em] before:h-[3px] before:w-[3px]
                     before:bg-muted"
        >
          <Bullet bullet={bullet} />
        </li>
      ))}
    </ul>
  );
}

export default function Resume() {
  return (
    <main className="max-w-6xl mx-auto container-px pt-28 lg:pt-32 pb-24">
      <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
        <p className="kicker text-[13px] tracking-[0.12em]">Résumé</p>
        <p className="meta ml-auto no-print">Print or save as PDF from your browser</p>
      </div>

      <h1 className="font-serif text-display-md font-medium mt-4">Nazeefa Ahmed</h1>

      <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-3.5">
        {CONTACT.map((entry, index) => (
          <li key={entry.label} className="text-sm text-soft">
            {entry.href ? (
              <a
                href={entry.href}
                target={entry.href.startsWith('mailto:') ? undefined : '_blank'}
                rel="noopener"
                className="link-accent"
              >
                {entry.label}
              </a>
            ) : (
              entry.label
            )}
            {index < CONTACT.length - 1 && (
              <span className="text-muted ml-4" aria-hidden="true">
                &middot;
              </span>
            )}
          </li>
        ))}
      </ul>

      {/* ------------------------------------------------------- experience */}
      <section className="mt-14">
        <SectionHead>Multimedia production &amp; communications experience</SectionHead>
        <div className="mt-2">
          {EXPERIENCE.map((job) => (
            <div key={job.role + job.org} className="rule-b py-6">
              <div className="flex flex-wrap items-baseline gap-x-4">
                <h3 className="hed text-[19px]">
                  {job.role}
                  {job.roleNote && (
                    <span className="text-soft font-normal text-base"> ({job.roleNote})</span>
                  )}
                </h3>
                <span className="meta ml-auto whitespace-nowrap">{job.when}</span>
              </div>
              <p className="kicker mt-1.5">
                {job.org}
                <span className="text-muted"> &middot; {job.where}</span>
              </p>
              <Bullets bullets={job.bullets} />
            </div>
          ))}
        </div>
      </section>

      {/* -------------------------------------------------------- education */}
      <section className="mt-14">
        <SectionHead>Education</SectionHead>
        <div className="mt-2">
          {EDUCATION.map((item) => (
            <div key={item.school} className="rule-b py-6">
              <div className="flex flex-wrap items-baseline gap-x-4">
                <h3 className="hed text-[19px]">{item.school}</h3>
                {item.when && (
                  <span className="meta ml-auto whitespace-nowrap">{item.when}</span>
                )}
              </div>
              <p className="kicker mt-1.5">
                {item.degree}
                <span className="text-muted"> &middot; {item.where}</span>
              </p>
              <Bullets bullets={item.bullets} />
            </div>
          ))}
        </div>
      </section>

      {/* ----------------------------------------------------------- skills */}
      <section className="mt-14">
        <SectionHead>Skills</SectionHead>
        <dl className="mt-2">
          {SKILLS.map((skill) => (
            <div key={skill.group} className="rule-b py-4 sm:flex sm:gap-6">
              <dt className="kicker sm:w-48 sm:shrink-0 sm:pt-1">{skill.group}</dt>
              <dd className="text-soft text-sm leading-relaxed mt-1.5 sm:mt-0 max-w-[48em]">
                {skill.items}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <ContactSection
        className="no-print"
        links={[
          { href: '/', label: 'See the work' },
          { href: '/about', label: 'About' },
        ]}
      />
    </main>
  );
}
