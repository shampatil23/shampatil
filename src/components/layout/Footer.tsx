import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { useSocialLinksData } from '../../hooks/usePortfolioData';

const SITE_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'Highlights', to: '/highlights' },
  { label: 'Blogs', to: '/blogs' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Footer() {
  const { data: social } = useSocialLinksData();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialItems = [
    { label: 'LinkedIn', href: social.linkedin },
    { label: 'GitHub', href: social.github },
    { label: 'Website', href: social.website },
    { label: 'Email', href: social.email ? `mailto:${social.email}` : null },
  ];

  return (
    <footer className="border-t border-[#E4E4E7] bg-white">
      <div className="mx-auto max-w-[1200px] px-6 py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="space-y-3 md:col-span-5">
            <Link
              to="/"
              className="inline-block text-lg font-extrabold tracking-tight text-[#0A0A0A]"
            >
              SHAM PATIL
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-[#52525B]">
              Software Engineer &amp; App Developer · B.E. Computer Engineering
              at SKNCOE, Pune · 13× Hackathon Winner · Founder of Shloki.in
              (20,000+ users).
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#71717A] uppercase">
              Navigation
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm">
              {SITE_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[#52525B] transition-colors hover:text-[#0A0A0A]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#71717A] uppercase">
              Connect
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {socialItems.map((item) => (
                <li key={item.label}>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith('mailto:') ? undefined : '_blank'}
                      rel={item.href.startsWith('mailto:') ? undefined : 'noreferrer'}
                      className="inline-flex items-center gap-1 text-[#52525B] transition-colors hover:text-[#0A0A0A]"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <Link
                      to="/contact"
                      className="text-[#71717A] transition-colors hover:text-[#0A0A0A]"
                    >
                      {item.label} · Connect via Contact
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#E4E4E7] pt-6 text-xs text-[#71717A] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Sham Patil. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link
              to="/admin"
              rel="nofollow"
              className="font-medium text-[#71717A] transition-colors hover:text-[#0A0A0A]"
            >
              Admin
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 font-medium text-[#52525B] transition-colors hover:text-[#0A0A0A]"
            >
              Back to top
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
