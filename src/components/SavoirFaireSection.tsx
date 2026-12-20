import { SAVOIR_FAIRE_CHAPTERS } from '../data/smartDeco';
import { SafeImage } from './SafeImage';

export function SavoirFaireSection() {
  return (
    <section
      id="savoir-faire"
      className="py-20 md:py-28 lg:py-32 bg-parchment border-b border-rule/70"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Section lead */}
        <div className="max-w-3xl mb-16 md:mb-24">
          <p className="text-xs font-sans font-medium tracking-[0.2em] uppercase text-gold-dark mb-3">
            Notre savoir-faire
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-normal text-forest leading-[1.1]">
            Donner une nouvelle vie aux matières.
          </h2>
          <p className="mt-5 text-base md:text-lg leading-relaxed text-stone-muted max-w-2xl">
            Au croisement de la créativité contemporaine et du geste artisanal, cette approche
            éditoriale valorise la confection d’objets décoratifs pensés pour traverser les modes
            et dialoguer avec les intérieurs nigériens.
          </p>
        </div>

        {/* Alternating editorial chapters */}
        <div className="space-y-20 md:space-y-28">
          {SAVOIR_FAIRE_CHAPTERS.map((chapter, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <div
                key={chapter.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
              >
                <div
                  className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <div className={`overflow-hidden bg-sand ${chapter.aspectClass}`}>
                    <SafeImage
                      src={chapter.image}
                      alt={chapter.alt}
                      className={`w-full h-full object-cover ${chapter.imagePosition}`}
                      containerClassName="w-full h-full"
                    />
                  </div>
                </div>

                <div
                  className={`lg:col-span-6 ${
                    isReversed ? 'lg:order-1 lg:pr-6' : 'lg:order-2 lg:pl-6'
                  }`}
                >
                  <span className="font-sans text-xs font-medium tracking-[0.2em] text-gold-dark tabular-nums">
                    {chapter.index}
                  </span>
                  <h3 className="mt-3 font-serif text-3xl md:text-4xl font-normal text-forest leading-[1.15]">
                    {chapter.title}
                  </h3>
                  <p className="mt-5 text-base md:text-[17px] leading-[1.75] text-ink/82 max-w-xl">
                    {chapter.text}
                  </p>

                  <div className="mt-8 pt-5 border-t border-rule max-w-xl">
                    <p className="text-xs leading-relaxed text-stone-muted italic">
                      {chapter.note}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quiet editorial statement band */}
        <div className="mt-20 md:mt-28 py-12 border-y border-rule text-center">
          <blockquote className="font-serif italic text-2xl sm:text-3xl md:text-4xl text-forest max-w-3xl mx-auto leading-[1.28]">
            « Chaque espace mérite des pièces choisies avec intention, capables de réchauffer le
            regard et de durer dans le temps. »
          </blockquote>
          <p className="mt-4 text-xs tracking-[0.18em] uppercase text-stone-muted">
            SMART DECO · Direction éditoriale proposée
          </p>
        </div>
      </div>
    </section>
  );
}
