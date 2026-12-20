import { useState } from 'react';
import { Expand, Play, X } from 'lucide-react';
import { BRAND_CONFIG, GALLERY_PHOTOS, type GalleryPhoto } from '../data/smartDeco';
import { SafeImage } from './SafeImage';

interface GallerySectionProps {
  onSelectPhoto: (index: number) => void;
}

function getEmbedUrl(rawUrl: string): string | null {
  if (!rawUrl.trim()) return null;
  if (rawUrl.includes('youtube.com/watch?v=')) {
    const id = rawUrl.split('v=')[1]?.split('&')[0];
    return id ? `https://www.youtube.com/embed/${id}?autoplay=1` : null;
  }
  if (rawUrl.includes('youtu.be/')) {
    const id = rawUrl.split('youtu.be/')[1]?.split('?')[0];
    return id ? `https://www.youtube.com/embed/${id}?autoplay=1` : null;
  }
  if (rawUrl.includes('vimeo.com/')) {
    const id = rawUrl.split('vimeo.com/')[1]?.split('?')[0];
    return id ? `https://player.vimeo.com/video/${id}?autoplay=1` : null;
  }
  return null;
}

export function GallerySection({ onSelectPhoto }: GallerySectionProps) {
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  const { videoUrl, posterImage, title, subtitle } = BRAND_CONFIG.presentationVideo;
  const embedUrl = getEmbedUrl(videoUrl);

  return (
    <section
      id="galerie"
      className="py-20 md:py-28 lg:py-32 bg-ivory border-b border-rule/70"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 md:mb-16">
          <div className="max-w-2xl">
            <p className="text-xs font-sans font-medium tracking-[0.2em] uppercase text-gold-dark mb-3">
              Galerie photo &amp; vidéo
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-forest leading-[1.12]">
              Regard immersif sur les textures et les volumes.
            </h2>
          </div>
          <p className="text-sm text-stone-muted max-w-sm leading-relaxed">
            Sélectionnez une photographie pour l’afficher en grand format. Utilisez les flèches du
            clavier ou les boutons de navigation.
          </p>
        </div>

        {/* Asymmetric editorial photo grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {GALLERY_PHOTOS.map((photo: GalleryPhoto, index: number) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => onSelectPhoto(index)}
              aria-label={`Agrandir la photo : ${photo.title}`}
              className={`group relative overflow-hidden bg-parchment text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${photo.layoutClass}`}
            >
              <SafeImage
                src={photo.src}
                alt={photo.alt}
                className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] ${
                  photo.imagePosition || 'object-center'
                }`}
                containerClassName="w-full h-full"
              />

              {/* Hover caption overlay with measured scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/85 via-forest-deep/20 to-transparent opacity-80 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5">
                <div className="flex justify-end">
                  <span className="inline-flex items-center justify-center w-9 h-9 bg-ivory/90 text-forest">
                    <Expand className="w-4 h-4" strokeWidth={1.7} aria-hidden="true" />
                  </span>
                </div>
                <div>
                  <p className="text-[11px] tracking-[0.16em] uppercase text-gold-light">
                    {photo.category}
                  </p>
                  <p className="font-serif text-xl text-ivory mt-0.5">{photo.title}</p>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Integrated Video Presentation Slot */}
        <div className="mt-20 md:mt-24 pt-16 border-t border-rule">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-sans font-medium tracking-[0.2em] uppercase text-gold-dark mb-3">
                Présentation vidéo
              </p>
              <h3 className="font-serif text-3xl md:text-4xl font-normal text-forest leading-[1.15]">
                {title}
              </h3>
              <p className="mt-4 text-sm md:text-base leading-relaxed text-stone-muted">
                {subtitle}
              </p>
              <p className="mt-5 pt-4 border-t border-rule/70 text-xs leading-relaxed text-stone-muted">
                Format compatible : fichier MP4 hébergé ou lien YouTube / Vimeo intégré dans la
                configuration du site avant la mise en ligne officielle.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="relative aspect-video w-full overflow-hidden bg-forest-deep">
                {videoUrl && embedUrl ? (
                  <iframe
                    src={embedUrl}
                    title={title}
                    className="w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : videoUrl ? (
                  <video
                    src={videoUrl}
                    poster={posterImage}
                    controls
                    preload="metadata"
                    className="w-full h-full object-cover"
                  >
                    Votre navigateur ne prend pas en charge la lecture vidéo.
                  </video>
                ) : (
                  <button
                    type="button"
                    onClick={() => setVideoModalOpen(true)}
                    className="group relative w-full h-full block cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                    aria-label="Ouvrir l’emplacement vidéo de présentation Smart Deco"
                  >
                    <SafeImage
                      src={posterImage}
                      alt="Aperçu de l’espace réservé à la vidéo de présentation de SMART DECO"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      containerClassName="w-full h-full"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-forest-deep/55 group-hover:bg-forest-deep/45 transition-colors duration-300"
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
                      <span className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 border border-ivory/75 bg-forest-deep/50 text-ivory transition-transform duration-300 group-hover:scale-105">
                        <Play className="w-6 h-6 md:w-7 md:h-7 ml-1 fill-ivory" aria-hidden="true" />
                      </span>
                      <span className="mt-5 font-serif text-xl md:text-2xl text-ivory">
                        Vidéo de présentation — emplacement réservé
                      </span>
                      <span className="mt-1.5 text-xs tracking-[0.14em] uppercase text-gold-light">
                        Cliquer pour afficher les détails d’intégration
                      </span>
                    </div>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Video Slot Info Modal */}
      {videoModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Emplacement vidéo SMART DECO"
          className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-forest-deep/85 backdrop-blur-sm"
          onClick={() => setVideoModalOpen(false)}
        >
          <div
            className="w-full max-w-lg bg-ivory text-ink p-8 md:p-10 relative border border-rule"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setVideoModalOpen(false)}
              aria-label="Fermer la fenêtre"
              className="absolute top-5 right-5 w-10 h-10 inline-flex items-center justify-center text-ink/70 hover:text-forest transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-gold"
            >
              <X className="w-5 h-5" strokeWidth={1.7} aria-hidden="true" />
            </button>

            <p className="text-xs font-medium tracking-[0.2em] uppercase text-gold-dark mb-3">
              Lecteur vidéo prêt
            </p>
            <h3 className="font-serif text-3xl text-forest leading-tight">
              Espace réservé à la vidéo officielle
            </h3>
            <p className="mt-4 text-sm md:text-base leading-relaxed text-stone-muted">
              Aucune vidéo officielle de Smart Deco n’ayant encore été fournie pour cette
              proposition, ce lecteur affiche une image d’attente élégante. Dès réception de votre
              vidéo (MP4, YouTube ou Vimeo), elle pourra être intégrée en une seule ligne dans le
              fichier de configuration du site.
            </p>
            <div className="mt-8 flex items-center justify-end gap-4">
              <a
                href="#contact"
                onClick={() => setVideoModalOpen(false)}
                className="text-sm font-medium text-forest underline underline-offset-4 hover:text-gold-dark transition-colors"
              >
                Nous contacter
              </a>
              <button
                type="button"
                onClick={() => setVideoModalOpen(false)}
                className="px-5 py-2.5 bg-forest text-ivory text-sm font-medium hover:bg-forest-soft transition-colors cursor-pointer"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
