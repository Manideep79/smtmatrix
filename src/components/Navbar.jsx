import { useEffect, useState } from 'react';
import { BrandMark, ArrowRightIcon, CloseIcon } from './Icons';
import { NAV_LINKS } from '../data/siteData';

// Single source of truth for the demo form link
const DEMO_FORM_URL = 'https://forms.gle/nZMrNg6e4c8FzKzc7';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll and close on Escape while the drawer is open
  useEffect(() => {
    if (!menuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  // Close the drawer if the viewport grows to desktop size
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e) => {
      if (e.matches) setMenuOpen(false);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b backdrop-blur-xl transition-all duration-300 ${
          scrolled
            ? 'border-[#00e5ff]/20 bg-[#04070f]/88 shadow-[0_12px_36px_-22px_rgba(0,229,255,0.45)]'
            : 'border-white/[0.07] bg-[#04070f]/55'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Brand Logo & Positioning */}
          <a
            href="/"
            onClick={handleLinkClick}
            className="group flex shrink-0 items-center gap-3 focus:outline-none"
          >
            <BrandMark className="h-10 w-10 transition-transform duration-200 group-hover:scale-105" />
            <div className="flex flex-col">
              <span className="font-display text-lg font-bold tracking-[0.12em] text-white sm:text-xl">
                SMT<span className="text-[#00ff88]">MATRIX</span>
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#00e5ff]">
                Algo Developer
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-3 lg:flex xl:gap-4" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 text-sm font-medium text-slate-300 transition-colors hover:text-[#00ff88] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-gradient-to-r after:from-[#00ff88] after:to-[#00e5ff] after:transition-all after:duration-200 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Primary CTA */}
          <div className="hidden shrink-0 items-center lg:flex">
            <a
              href={DEMO_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="glow-btn-primary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
            >
              Get Free Demo
              <ArrowRightIcon className="h-4 w-4" />
            </a>
          </div>

          {/* Mobile / Tablet Hamburger Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700/80 bg-[#0b1426]/85 text-slate-100 transition-colors hover:border-[#00e5ff]/60 hover:text-white active:scale-95 lg:hidden"
          >
            <span className="relative flex h-5 w-5 flex-col items-center justify-center">
              <span
                className={`absolute h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${
                  menuOpen ? 'rotate-45' : '-translate-y-1.5'
                }`}
              />
              <span
                className={`absolute h-0.5 w-5 rounded-full bg-[#00ff88] transition-all duration-200 ${
                  menuOpen ? 'scale-x-0 opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`absolute h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${
                  menuOpen ? '-rotate-45' : 'translate-y-1.5'
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      {/* Full-screen opaque backdrop — sits above all page content, below the drawer */}
      <div
        aria-hidden="true"
        onClick={handleLinkClick}
        className={`fixed inset-0 z-[60] bg-[#04070f] bg-matrix-grid transition-opacity duration-300 lg:hidden ${
          menuOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      {/* Mobile Navigation Drawer — fixed panel, fully opaque, scrollable */}
      <div
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-hidden={!menuOpen}
        className={`fixed inset-y-0 right-0 z-[70] flex w-full max-w-md flex-col border-l border-slate-800 bg-[#060c18] shadow-[0_0_60px_-18px_rgba(0,229,255,0.35)] transition-transform duration-300 ease-out lg:hidden ${
          menuOpen ? 'translate-x-0' : 'pointer-events-none translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-slate-800/80 px-5 py-4">
          <div className="flex items-center gap-3">
            <BrandMark className="h-9 w-9" />
            <div className="flex flex-col">
              <span className="font-display text-base font-bold tracking-[0.12em] text-white">
                SMT<span className="text-[#00ff88]">MATRIX</span>
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#00e5ff]">
                Algo Developer
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLinkClick}
            tabIndex={menuOpen ? 0 : -1}
            aria-label="Close navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/80 bg-[#0b1426]/85 text-slate-200 transition-colors hover:border-[#00e5ff]/60 hover:text-white active:scale-95"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 py-4 sm:px-6" aria-label="Mobile navigation">
          {NAV_LINKS.map((link, idx) => (
            <a
              key={link.href}
              href={link.href}
              tabIndex={menuOpen ? 0 : -1}
              onClick={handleLinkClick}
              style={{ transitionDelay: menuOpen ? `${idx * 25}ms` : '0ms' }}
              className={`flex min-h-[44px] items-center justify-between rounded-xl px-3.5 py-2.5 text-base font-medium text-slate-200 transition-all hover:bg-[#0b1426] hover:text-[#00ff88] active:bg-[#111d35] ${
                menuOpen ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0'
              }`}
            >
              <span>{link.label}</span>
              <span className="font-mono text-xs text-slate-500">→</span>
            </a>
          ))}
        </nav>

        {/* Form link inside the mobile menu */}
        <div className="border-t border-slate-800/80 p-4 sm:px-6">
          <a
            href={DEMO_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={menuOpen ? 0 : -1}
            onClick={handleLinkClick}
            className="glow-btn-primary flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-base font-semibold"
          >
            Get Free Demo
            <ArrowRightIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
    </>
  );
}