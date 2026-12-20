import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { SafeImage } from './SafeImage';

export interface LightboxItem {
  src: string;
  alt: string;
  title: string;
  category: string;
  caption: string;
}

interface LightboxModalProps {
  items: LightboxItem[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function LightboxModal({
  items,
  currentIndex,
  onClose,
  onNavigate,
}: LightboxModalProps) {
  const isOpen = currentIndex !== null && items.length > 0;
  const activeItem = isOpen ? items[currentIndex] : null;

  useEffect(() => {
    if (!isOpen || currentIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && items.length > 1) {
        onNavigate((currentIndex + 1) % items.length);
      } else if (event.key === 'ArrowLeft' && items.length > 1) {
        onNavigate((currentIndex - 1 + items.length) % items.length);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, currentIndex, items.length, onClose, onNavigate]);

  if (!isOpen || !activeItem || currentIndex === null) return null;

  const canNavigate = items.length > 1;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Aperçu agrandi : ${activeItem.title}`}
      className="fixed inset-0 z-50 bg-forest-deep/95 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-6 md:p-10"
      onClick={onClose}
    >
      {/* Top controls */}
      <div
        className="flex items-center justify-between text-ivory"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-xs tracking-[0.18em] uppercase text-gold-light tabular-nums">
          {activeItem.category} · {currentIndex + 1} / {items.length}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer l’aperçu agrandi"
          className="inline-flex items-center justify-center w-11 h-11 text-ivory/85 hover:text-ivory border border-ivory/20 hover:border-ivory/50 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-gold"
        >
          <X className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
        </button>
      </div>

      {/* Main image frame */}
      <div
        className="relative flex-1 flex items-center justify-center my-4 min-h-0"
        onClick={(e) => e.stopPropagation()}
      >
        {canNavigate && (
          <button
            type="button"
            onClick={() => onNavigate((currentIndex - 1 + items.length) % items.length)}
            aria-label="Photo précédente"
            className="hidden sm:inline-flex items-center justify-center w-12 h-12 mr-4 shrink-0 text-ivory border border-ivory/25 hover:border-gold-light hover:text-gold-light transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-gold"
          >
            <ChevronLeft className="w-6 h-6" strokeWidth={1.5} aria-hidden="true" />
          </button>
        )}

        <div className="max-w-5xl w-full max-h-[70vh] flex items-center justify-center overflow-hidden">
          <SafeImage
            src={activeItem.src}
            alt={activeItem.alt}
            loading="eager"
            className="max-h-[70vh] w-auto max-w-full object-contain"
            containerClassName="w-full h-[55vh]"
          />
        </div>

        {canNavigate && (
          <button
            type="button"
            onClick={() => onNavigate((currentIndex + 1) % items.length)}
            aria-label="Photo suivante"
            className="hidden sm:inline-flex items-center justify-center w-12 h-12 ml-4 shrink-0 text-ivory border border-ivory/25 hover:border-gold-light hover:text-gold-light transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-gold"
          >
            <ChevronRight className="w-6 h-6" strokeWidth={1.5} aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Bottom caption + mobile navigation */}
      <div
        className="max-w-4xl mx-auto w-full text-center text-ivory"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="font-serif text-2xl sm:text-3xl font-normal">{activeItem.title}</h3>
        <p className="mt-1.5 text-sm text-ivory/75 max-w-2xl mx-auto leading-relaxed">
          {activeItem.caption}
        </p>

        {canNavigate && (
          <div className="flex sm:hidden items-center justify-center gap-4 mt-5">
            <button
              type="button"
              onClick={() => onNavigate((currentIndex - 1 + items.length) % items.length)}
              aria-label="Photo précédente"
              className="inline-flex items-center justify-center w-11 h-11 text-ivory border border-ivory/30"
            >
              <ChevronLeft className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate((currentIndex + 1) % items.length)}
              aria-label="Photo suivante"
              className="inline-flex items-center justify-center w-11 h-11 text-ivory border border-ivory/30"
            >
              <ChevronRight className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
