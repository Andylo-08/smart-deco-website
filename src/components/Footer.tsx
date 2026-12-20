import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND_CONFIG, NAV_LINKS } from '../data/smartDeco';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-forest-deep text-ivory">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-ivory/15">
          {/* Brand */}
          <div className="md:col-span-5">
            <a
              href="#accueil"
              className="font-serif text-2xl md:text-3xl tracking-[0.14em] uppercase text-ivory"
            >
              {BRAND_CONFIG.name}
            </a>
            <p className="mt-3 font-serif italic text-xl text-gold-light">
              {BRAND_CONFIG.tagline}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ivory/70 max-w-sm">
              Décoration intérieure, créations artisanales et confection d’articles décoratifs —{' '}
              {BRAND_CONFIG.location}.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h4 className="font-sans text-xs font-medium tracking-[0.18em] uppercase text-gold-light mb-4">
              Navigation
            </h4>
            <ul className="space-y-3 text-sm text-ivory/80">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-ivory transition-colors underline-offset-4 hover:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Official Contact */}
          <div className="md:col-span-4">
            <h4 className="font-sans text-xs font-medium tracking-[0.18em] uppercase text-gold-light mb-4">
              Coordonnées officielles
            </h4>
            <div className="space-y-3">
              <a
                href={BRAND_CONFIG.phoneHref}
                className="flex items-center gap-3 text-base text-ivory hover:text-gold-light transition-colors tabular-nums w-fit"
              >
                <Phone className="w-4 h-4 text-gold-light" strokeWidth={1.7} aria-hidden="true" />
                <span>{BRAND_CONFIG.phoneDisplay}</span>
              </a>
              <a
                href={BRAND_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-ivory/85 hover:text-gold-light transition-colors w-fit"
              >
                <MessageCircle
                  className="w-4 h-4 text-gold-light"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
                <span>Écrire sur WhatsApp</span>
              </a>
              <a
                href={BRAND_CONFIG.googleMapsSearchHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-sm text-ivory/80 hover:text-gold-light transition-colors w-fit pt-1"
              >
                <MapPin
                  className="w-4 h-4 text-gold-light shrink-0 mt-0.5"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
                <span>
                  {BRAND_CONFIG.addressDistrict}, {BRAND_CONFIG.addressStreet}
                  <br />
                  {BRAND_CONFIG.location}
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom legal & proposal note */}
        <div className="pt-8 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-ivory/60">
          <p>
            © {year} {BRAND_CONFIG.name} · {BRAND_CONFIG.location}
          </p>
          <p className="md:text-right max-w-xl leading-relaxed">
            Maquette de présentation commerciale conçue par OptiGrowth — contenus et visuels de
            référence à valider avant publication officielle.
          </p>
        </div>
      </div>
    </footer>
  );
}
