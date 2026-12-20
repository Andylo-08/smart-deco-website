import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  CREATION_CATEGORIES,
  CREATIONS_DATA,
  type CreationCategory,
  type CreationItem,
} from '../data/smartDeco';
import { SafeImage } from './SafeImage';

interface CreationsSectionProps {
  onSelectCreation: (item: CreationItem) => void;
}

export function CreationsSection({ onSelectCreation }: CreationsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CreationCategory>('Toutes');

  const filteredCreations = useMemo(() => {
    if (activeCategory === 'Toutes') return CREATIONS_DATA;
    return CREATIONS_DATA.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="creations"
      className="py-20 md:py-28 lg:py-32 bg-ivory border-b border-rule/70"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Section header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-rule">
          <div className="max-w-2xl">
            <p className="text-xs font-sans font-medium tracking-[0.2em] uppercase text-gold-dark mb-3">
              Nos créations
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-forest leading-[1.12]">
              Des pièces pensées pour habiller l’espace avec justesse.
            </h2>
          </div>

          <p className="max-w-md text-sm md:text-base leading-relaxed text-stone-muted">
            Parcourez les grandes familles de décoration proposées dans cette maquette. Les
            photographies présentées illustrent une direction artistique de référence.
          </p>
        </div>

        {/* Interactive category filter controls */}
        <div
          role="tablist"
          aria-label="Filtrer les créations par catégorie"
          className="flex flex-wrap items-center gap-2 sm:gap-3 py-8"
        >
          {CREATION_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 border cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                  isActive
                    ? 'bg-forest text-ivory border-forest'
                    : 'bg-transparent text-ink/75 border-rule hover:border-forest/50 hover:text-forest'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Editorial creation cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14 mt-2">
          {filteredCreations.map((item) => (
            <article key={item.id} className="group flex flex-col">
              <button
                type="button"
                onClick={() => onSelectCreation(item)}
                className="relative block w-full aspect-[4/3] overflow-hidden bg-parchment text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                aria-label={`Agrandir : ${item.title}`}
              >
                <SafeImage
                  src={item.image}
                  alt={item.alt}
                  className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
                    item.imagePosition || 'object-center'
                  }`}
                  containerClassName="w-full h-full"
                />
              </button>

              <div className="pt-5 flex flex-col flex-1">
                <div className="flex items-center justify-between gap-4 text-xs text-stone-muted">
                  <div className="flex items-center gap-2">
                    <span className="text-gold-dark font-medium">{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>Référence visuelle</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectCreation(item)}
                    className="inline-flex items-center gap-1 text-forest hover:text-gold-dark transition-colors font-medium shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    <span>Voir</span>
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </div>

                <h3 className="mt-2 font-serif text-2xl md:text-3xl font-normal text-forest group-hover:text-forest-soft transition-colors">
                  <button
                    type="button"
                    onClick={() => onSelectCreation(item)}
                    className="text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    {item.title}
                  </button>
                </h3>

                <p className="mt-2.5 text-sm md:text-[15px] leading-relaxed text-stone-muted max-w-xl">
                  {item.description}
                </p>

                <p className="mt-4 pt-3 border-t border-rule/70 text-xs text-stone-muted/90">
                  {item.materialNote}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Transparent proposal disclaimer */}
        <p className="mt-14 pt-6 border-t border-rule/70 text-xs leading-relaxed text-stone-muted max-w-3xl">
          Note de présentation : les visuels affichés dans cette maquette servent d’illustration
          artistique afin de projeter l’univers digital de SMART DECO. Ils ne constituent pas un
          catalogue commercial définitif et seront remplacés par les photographies officielles
          autorisées par l’entreprise avant publication.
        </p>
      </div>
    </section>
  );
}
