import { ArrowDownRight } from 'lucide-react';
import { BRAND_CONFIG, HERO_MEDIA } from '../data/smartDeco';
import { SafeImage } from './SafeImage';

export function Hero() {
  return (
    <section
      id="accueil"
      className="relative min-h-[92vh] lg:min-h-[100svh] w-full flex items-end bg-forest-deep overflow-hidden"
    >
      {/* Background editorial photograph */}
      <div className="absolute inset-0">
        <SafeImage
          src={HERO_MEDIA.image}
          alt={HERO_MEDIA.alt}
          loading="eager"
          fetchPriority="high"
          className="w-full h-full object-cover object-center"
          containerClassName="w-full h-full"
        />
        {/* Measured scrim ensuring crisp WCAG contrast over photography */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-forest-deep/45 to-forest-deep/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-forest-deep/75 via-forest-deep/25 to-transparent"
        />
      </div>

      {/* Editorial hero foreground */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10 pt-28 pb-14 md:pb-20 lg:pb-24">
        <div className="max-w-3xl">
          <p className="animate-fade-rise text-xs md:text-sm font-sans font-medium tracking-[0.22em] uppercase text-gold-light mb-5">
            {BRAND_CONFIG.name} · {BRAND_CONFIG.location}
          </p>

          <h1 className="animate-fade-rise-delay-1 font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal leading-[1.06] tracking-[-0.01em] text-ivory">
            {BRAND_CONFIG.tagline}
          </h1>

          <p className="animate-fade-rise-delay-2 mt-6 max-w-xl text-base md:text-lg leading-relaxed text-ivory/88 font-normal">
            Décoration intérieure contemporaine et confection d’articles décoratifs façonnés avec
            exigence. Une signature sobre et chaleureuse, pensée pour révéler le caractère de
            chaque intérieur.
          </p>

          <div className="animate-fade-rise-delay-3 mt-9 flex flex-col sm:flex-row sm:items-center gap-4">
            <a
              href="#creations"
              className="inline-flex items-center justify-center gap-2.5 bg-ivory text-forest px-7 py-3.5 text-sm font-medium tracking-wide hover:bg-parchment transition-colors duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <span>Découvrir nos créations</span>
              <ArrowDownRight className="w-4 h-4 text-gold-dark" strokeWidth={1.75} aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center px-7 py-3.5 border border-ivory/45 text-ivory text-sm font-medium tracking-wide hover:bg-ivory/10 hover:border-ivory transition-colors duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              Nous contacter
            </a>
          </div>
        </div>

        {/* Quiet bottom editorial rule */}
        <div className="mt-14 pt-6 border-t border-ivory/20 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-ivory/75">
          <span>Créations artisanales &amp; décoration intérieure</span>
          <a
            href={BRAND_CONFIG.phoneHref}
            className="tabular-nums hover:text-gold-light transition-colors w-fit"
          >
            {BRAND_CONFIG.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
