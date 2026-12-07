import { useEffect, useRef, useState } from 'react';
import { Calendar, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Lookbook', href: '#lookbook' },
  { label: 'Stylists', href: '#stylists' },
  { label: 'About', href: '#about' },
  { label: 'Offers', href: '#offers' },
  { label: 'Reviews', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onBookNow }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-30 bg-[#2B1E16]/35 backdrop-blur-[2px] lg:hidden"
          aria-hidden="true"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'border-b border-[#E8DDD0] bg-[#FCFBF8]/92 shadow-[0_4px_24px_rgba(43,30,22,0.05)] backdrop-blur-md'
            : 'border-b border-transparent bg-[#FCFBF8]/80 backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <a
            href="#top"
            className="group flex shrink-0 items-center gap-3 rounded-xl"
            aria-label="GlowBook by Glow & Co. Salon Home"
          >
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D8C7B4] bg-[#F5EFE6] text-[#2B1E16] transition-transform duration-300 group-hover:scale-105">
            <svg
              viewBox="0 0 32 32"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <path d="M16 4C11 9 8.5 13.5 8.5 18a7.5 7.5 0 0 0 15 0c0-4.5-2.5-9-7.5-14Z" />
              <path d="M16 12v13" strokeLinecap="round" />
            </svg>
          </span>
          <div className="flex flex-col leading-tight">
            <span className="font-serif text-xl font-semibold tracking-wide text-[#2B1E16]">
              GlowBook
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#8C6239]">
              Glow &amp; Co. Colombo
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 lg:flex xl:gap-8" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative whitespace-nowrap text-sm font-medium text-[#5A463B] transition-colors duration-200 hover:text-[#2B1E16] after:absolute after:-bottom-1 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#A67C52] after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA + Mobile/Tablet Hamburger */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => onBookNow()}
            className="hidden cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-[#2B1E16] px-5 py-2.5 text-sm font-medium text-[#FCFBF8] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#3E2C22] hover:shadow-md sm:inline-flex"
          >
            <Calendar className="h-4 w-4 text-[#DFC7AC]" />
            <span>Book Appointment</span>
          </button>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#E8DDD0] bg-[#F5EFE6] text-[#2B1E16] transition-colors hover:bg-[#E8DDD0] lg:hidden"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[#E8DDD0] bg-[#FCFBF8] px-4 pb-6 pt-4 shadow-lg lg:hidden"
        >
          <nav className="flex flex-col space-y-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="rounded-xl px-4 py-3 text-base font-medium text-[#3E2C22] transition-colors hover:bg-[#F5EFE6] hover:text-[#2B1E16]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 border-t border-[#E8DDD0] pt-4 sm:hidden">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onBookNow();
              }}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#2B1E16] px-5 py-3 text-sm font-medium text-[#FCFBF8] transition-colors hover:bg-[#3E2C22]"
            >
              <Calendar className="h-4 w-4 text-[#DFC7AC]" />
              <span>Book Appointment</span>
            </button>
          </div>
        </div>
      )}
    </header>
    </>
  );
}
