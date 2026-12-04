"use client";
import { useEmailContact } from '../lib/useEmailContact';
import { AVAILABILITY, EMAIL, SOCIALS } from '../lib/site';

// The single contact block, used at the foot of every public page.
//
// It used to be hand-copied three times, which had already produced two
// different behaviours: the homepage copied the address to the clipboard and
// the other two opened a mail client. Same button, same look, different
// result. One component means one behaviour.
export default function ContactSection({ links = [], className = '' }) {
  const { showCopied, handleEmailClick } = useEmailContact();

  return (
    <section
      id="contact"
      className={`on-sand mt-16 ${className}`}
    >
      <div className="max-w-6xl mx-auto container-px py-16">
      <p className="meta uppercase tracking-[0.14em]">Contact</p>

      <h2 className="font-serif text-display-md font-medium mt-4 max-w-[18em]">
        {AVAILABILITY}
      </h2>

      <div className="relative mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
        <button onClick={handleEmailClick} className="btn-ink">
          {EMAIL}
        </button>

        {SOCIALS.map((social) => (
          <a
            key={social.href}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="link-accent text-[13px] font-medium"
          >
            {social.label}
          </a>
        ))}

        {/* Page-specific destinations, e.g. "See the work" from /about. */}
        {links.map((link) => (
          <a key={link.href} href={link.href} className="link-accent text-[13px] font-medium">
            {link.label}
          </a>
        ))}

        {showCopied && <span className="meta animate-fade-in">Email copied</span>}
      </div>
      </div>
    </section>
  );
}
