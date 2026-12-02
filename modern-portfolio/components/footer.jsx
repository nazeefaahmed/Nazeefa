import Link from 'next/link';
import { EMAIL, NAME, SOCIALS, TAGLINE_SHORT } from '../lib/site';

// Built out from the single copyright line it used to be. The contact section
// sits directly above on the homepage, but the footer is also the bottom of
// /about and /resume, where there is no contact block — and it is where people
// look once they have finished scrolling.
const SECTIONS = [
  { href: '/#work', label: 'Selected work' },
  { href: '/#articles', label: 'Articles' },
  { href: '/#video', label: 'Video' },
  { href: '/#audio', label: 'Audio' },
  { href: '/#social', label: 'Social' },
];

const PAGES = [
  { href: '/about', label: 'About' },
  { href: '/resume', label: 'Résumé' },
];

const ELSEWHERE = [...SOCIALS, { href: '/feed.xml', label: 'RSS' }];

function Column({ title, links }) {
  return (
    <div>
      <h2 className="meta uppercase tracking-[0.1em]">{title}</h2>
      <ul className="mt-3 space-y-2">
        {links.map((link) => {
          const external = link.href.startsWith('http');
          const className = 'text-sm text-soft hover:text-brand transition-colors';

          return (
            <li key={link.href}>
              {external ? (
                <a href={link.href} target="_blank" rel="noopener noreferrer" className={className}>
                  {link.label}
                </a>
              ) : (
                <Link href={link.href} className={className}>
                  {link.label}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="no-print border-t border-rule mt-20">
      <div className="max-w-6xl mx-auto container-px py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-[15px] font-black uppercase tracking-[-0.01em]">
              {NAME}
            </p>
            <p className="text-sm text-soft mt-2 max-w-[22em] leading-relaxed">
              {TAGLINE_SHORT}
            </p>
            <a
              href={`mailto:${EMAIL}`}
              className="link-accent inline-block text-[13px] font-medium mt-4"
            >
              {EMAIL}
            </a>
          </div>

          <Column title="Work" links={SECTIONS} />
          <Column title="Pages" links={PAGES} />
          <Column title="Elsewhere" links={ELSEWHERE} />
        </div>

        <p className="meta rule-t mt-10 pt-6">
          &copy; {new Date().getFullYear()} {NAME}
        </p>
      </div>
    </footer>
  );
}
