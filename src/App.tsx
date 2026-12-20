import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CreationsSection } from './components/CreationsSection';
import { SavoirFaireSection } from './components/SavoirFaireSection';
import { GallerySection } from './components/GallerySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { LightboxModal, type LightboxItem } from './components/LightboxModal';
import { CREATIONS_DATA, GALLERY_PHOTOS, type CreationItem } from './data/smartDeco';

const CREATION_LIGHTBOX_ITEMS: LightboxItem[] = CREATIONS_DATA.map((item) => ({
  src: item.image,
  alt: item.alt,
  title: item.title,
  category: item.category,
  caption: `${item.description} — ${item.referenceNote}.`,
}));

const GALLERY_LIGHTBOX_ITEMS: LightboxItem[] = GALLERY_PHOTOS.map((photo) => ({
  src: photo.src,
  alt: photo.alt,
  title: photo.title,
  category: photo.category,
  caption: photo.caption,
}));

export default function App() {
  const [lightboxState, setLightboxState] = useState<{
    items: LightboxItem[];
    index: number;
  } | null>(null);

  const handleSelectCreation = (creation: CreationItem) => {
    const idx = CREATIONS_DATA.findIndex((item) => item.id === creation.id);
    setLightboxState({
      items: CREATION_LIGHTBOX_ITEMS,
      index: idx >= 0 ? idx : 0,
    });
  };

  const handleSelectGalleryPhoto = (index: number) => {
    setLightboxState({
      items: GALLERY_LIGHTBOX_ITEMS,
      index,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-ink">
      <Navbar />

      <main className="flex-1">
        <Hero />
        <CreationsSection onSelectCreation={handleSelectCreation} />
        <SavoirFaireSection />
        <GallerySection onSelectPhoto={handleSelectGalleryPhoto} />
        <ContactSection />
      </main>

      <Footer />
      <FloatingWhatsApp />

      <LightboxModal
        items={lightboxState?.items ?? []}
        currentIndex={lightboxState?.index ?? null}
        onClose={() => setLightboxState(null)}
        onNavigate={(nextIndex) =>
          setLightboxState((prev) => (prev ? { ...prev, index: nextIndex } : null))
        }
      />
    </div>
  );
}
