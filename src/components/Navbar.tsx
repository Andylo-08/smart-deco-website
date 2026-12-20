import { useEffect, useState } from 'react';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';
import { BRAND_CONFIG, NAV_LINKS } from '../data/smartDeco';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          scrolled || menuOpen
            ? 'bg-ivory/95 backdrop-blur-md border-b border-rule/80 text-forest'
            : 'bg-gradient-to-b from-forest-deep/65 via-forest-deep/25 to-transparent text-ivory'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 md:h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line wordmark */}
          <a
            href="#accueil"
            onClick={() => setMenuOpen(false)}
            className="font-serif text-xl md:text-2xl font-medium tracking-[0.14em] uppercase whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            {BRAND_CONFIG.name}
          </a>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav
            aria-label="Navigation principale"
            className="hidden md:flex items-center gap-8 text-sm font-medium"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`relative whitespace-nowrap shrink-0 py-1 transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold ${
                  scrolled
                    ? 'text-ink/80 hover:text-forest after:bg-gold'
                    : 'text-ivory/90 hover:text-ivory after:bg-gold-light'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary CTA on desktop + mobile toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              className={`hidden md:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                scrolled
                  ? 'bg-forest text-ivory hover:bg-forest-soft'
                  : 'bg-ivory text-forest hover:bg-parchment'
              }`}
            >
              Nous contacter
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 -mr-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              {menuOpen ? (
                <X className="w-6 h-6" strokeWidth={1.6} aria-hidden="true" />
              ) : (
                <Menu className="w-6 h-6" strokeWidth={1.6} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen navigation drawer */}
      {menuOpen && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu mobile"
          className="fixed inset-0 z-30 bg-forest text-ivory flex flex-col justify-between pt-24 pb-10 px-6 md:hidden"
        >
          <nav aria-label="Navigation mobile" className="flex flex-col">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="group flex items-baseline justify-between py-5 border-b border-ivory/15 focus-visible:outline-2 focus-visible:outline-gold"
              >
                <span className="font-serif text-3xl font-normal tracking-wide text-ivory">
                  {link.label}
                </span>
                <span className="text-xs font-sans tabular-nums text-gold-light">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="space-y-4">
            <p className="text-xs tracking-[0.18em] uppercase text-gold-light">
              Contact direct · {BRAND_CONFIG.location}
            </p>
            <a
              href={BRAND_CONFIG.phoneHref}
              className="flex items-center gap-3 text-lg font-medium text-ivory py-2"
            >
              <Phone className="w-5 h-5 text-gold-light" strokeWidth={1.6} aria-hidden="true" />
              <span className="tabular-nums">{BRAND_CONFIG.phoneDisplay}</span>
            </a>
            <div className="grid grid-cols-2 gap-3 pt-2">
              <a
                href={BRAND_CONFIG.phoneHref}
                className="inline-flex items-center justify-center gap-2 py-3.5 px-4 border border-ivory/30 text-sm font-medium text-ivory hover:bg-ivory/10 transition-colors"
              >
                <Phone className="w-4 h-4" strokeWidth={1.7} aria-hidden="true" />
                <span>Appeler</span>
              </a>
              <a
                href={BRAND_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 py-3.5 px-4 bg-gold text-forest-deep text-sm font-medium hover:bg-gold-light transition-colors"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.7} aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
