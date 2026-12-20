export const BRAND_CONFIG = {
  name: 'SMART DECO',
  tagline: "L'art de transformer les espaces.",
  location: 'Niamey, Niger',
  addressDistrict: 'Quartier Koira Kano',
  addressStreet: 'Avenue Askia Mohamed',
  addressFull: 'Quartier Koira Kano, Avenue Askia Mohamed, Niamey, Niger',
  mapsQuery: 'Avenue Askia Mohamed, Koira Kano, Niamey, Niger',
  googleMapsSearchHref: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    'Avenue Askia Mohamed, Koira Kano, Niamey, Niger'
  )}`,
  googleMapsDirectionsHref: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    'Avenue Askia Mohamed, Koira Kano, Niamey, Niger'
  )}`,
  phoneDisplay: '+227 99 21 90 19',
  phoneHref: 'tel:+22799219019',
  whatsappNumber: '22799219019',
  whatsappHref: 'https://wa.me/22799219019',
  /**
   * Emplacement vidéo facilement modifiable.
   * Renseigner une URL MP4 directe ou une URL d'intégration YouTube/Vimeo
   * pour activer automatiquement la lecture de la vidéo officielle.
   */
  presentationVideo: {
    videoUrl: '',
    posterImage: '/src/assets/images/hero_smart_deco_living_1797764523392.jpg',
    title: 'Découvrir l’univers Smart Deco',
    subtitle: 'Emplacement réservé à la future vidéo de présentation de l’atelier et des créations.',
  },
} as const;

export const NAV_LINKS = [
  { label: 'Créations', href: '#creations' },
  { label: 'Savoir-faire', href: '#savoir-faire' },
  { label: 'Galerie', href: '#galerie' },
  { label: 'Contact', href: '#contact' },
] as const;

export type CreationCategory =
  | 'Toutes'
  | 'Objets décoratifs'
  | 'Décoration intérieure'
  | 'Créations artisanales'
  | 'Autres créations';

export const CREATION_CATEGORIES: CreationCategory[] = [
  'Toutes',
  'Objets décoratifs',
  'Décoration intérieure',
  'Créations artisanales',
  'Autres créations',
];

export interface CreationItem {
  id: string;
  title: string;
  category: Exclude<CreationCategory, 'Toutes'>;
  description: string;
  image: string;
  alt: string;
  imagePosition?: string;
  referenceNote: string;
  materialNote: string;
}

export const HERO_MEDIA = {
  image: '/src/assets/images/hero_smart_deco_living_1797764523392.jpg',
  alt: 'Intérieur contemporain lumineux mêlant enduits ivoire, boiseries vert profond et objets décoratifs artisanaux',
};

export const CREATIONS_DATA: CreationItem[] = [
  {
    id: 'creation-vases-sculptes',
    title: 'Trio de vases sculpturaux',
    category: 'Objets décoratifs',
    description:
      'Silhouette organique et jeu de textures minérales associant ivoire mat, vert profond émaillé et rehaut doré discret.',
    image: '/src/assets/images/creation_vase_sculptural_1797764523495.jpg',
    alt: 'Trois vases décoratifs aux lignes sculpturales posés sur un socle en pierre beige claire',
    referenceNote: 'Visuel de référence — catalogue à valider',
    materialNote: 'Terre texturée, finition mate et émail satiné',
  },
  {
    id: 'creation-console-salon',
    title: 'Harmonie de salon & luminaire',
    category: 'Décoration intérieure',
    description:
      'Mise en scène d’un coin de vie apaisant autour de tons bois chauds, d’une lampe céramique vert forêt et de murs à la chaux.',
    image: '/src/assets/images/creation_interior_salon_1797764523392.jpg',
    alt: 'Aménagement intérieur élégant composé d’une console en bois, d’une lampe céramique vert profond et d’un mur ivoire',
    referenceNote: 'Visuel de référence — catalogue à valider',
    materialNote: 'Bois massif, céramique émaillée et lin naturel',
  },
  {
    id: 'creation-composition-murale',
    title: 'Composition murale en relief',
    category: 'Créations artisanales',
    description:
      'Œuvre murale pensée comme un dialogue entre fibres végétales travaillées à la main, géométrie bois et détails laiton.',
    image: '/src/assets/images/creation_artisan_piece_1797764524896.jpg',
    alt: 'Création murale artisanale combinant fibres naturelles tressées, formes en bois sculpté et accents dorés',
    referenceNote: 'Visuel de référence — catalogue à valider',
    materialNote: 'Fibres naturelles, bois sculpté et métal brossé',
  },
  {
    id: 'creation-centre-de-table',
    title: 'Ensemble centre de table',
    category: 'Autres créations',
    description:
      'Association délicate d’un plateau martelé aux reflets dorés, de photophores minéraux sombres et d’une coupe ivoire épurée.',
    image: '/src/assets/images/creation_table_objet_1797764525274.jpg',
    alt: 'Nature morte décorative réunissant un plateau en laiton martelé, deux bougeoirs en pierre sombre et une coupe blanche',
    referenceNote: 'Visuel de référence — catalogue à valider',
    materialNote: 'Métal martelé, pierre naturelle et céramique brute',
  },
];

export const SAVOIR_FAIRE_CHAPTERS = [
  {
    id: 'geste-artisanal',
    index: '01',
    title: 'Le sens du détail et du geste manuel',
    text:
      'Chaque pièce imaginée pour un intérieur raconte un équilibre entre forme, texture et lumière. Cette présentation met en valeur une approche où le travail manuel et le soin des finitions confèrent aux objets décoratifs une présence singulière et durable.',
    note: 'Texte éditorial proposé — à affiner avec la direction de Smart Deco selon les procédés propres à l’atelier.',
    image: '/src/assets/images/savoir_faire_atelier_1797764525862.jpg',
    alt: 'Mains d’artisan façonnant avec précision une pièce décorative en matière minérale texturée dans la lumière naturelle',
    imagePosition: 'object-[center_72%]',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'valorisation-matieres',
    index: '02',
    title: 'Donner une nouvelle vie aux matières',
    text:
      'La récupération et la valorisation créative des matériaux représentent un axe éditorial particulièrement fort dans la décoration contemporaine : transformer une matière existante en objet raffiné, pensé pour traverser le temps.',
    note: 'À confirmer par Smart Deco : les pratiques exactes de récupération, réemploi ou sourcing local seront précisées après validation.',
    image: '/src/assets/images/creation_artisan_piece_1797764524896.jpg',
    alt: 'Détail de composition murale texturée mêlant matières naturelles, bois et touches dorées',
    imagePosition: 'object-center',
    aspectClass: 'aspect-[4/3]',
  },
];

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: string;
  caption: string;
  layoutClass: string;
  imagePosition?: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-1',
    src: '/src/assets/images/hero_smart_deco_living_1797764523392.jpg',
    alt: 'Salon contemporain baigné de lumière avec accents vert profond et tons sable',
    title: 'Perspective de salon',
    category: 'Décoration intérieure',
    caption: 'Jeu d’ombres, boiseries profondes et textiles naturels pour une atmosphère apaisante. Visuel de référence.',
    layoutClass: 'md:col-span-2 md:row-span-2 aspect-[16/10] md:aspect-auto md:min-h-[420px]',
  },
  {
    id: 'gal-2',
    src: '/src/assets/images/creation_vase_sculptural_1797764523495.jpg',
    alt: 'Trio de vases sculpturaux mats et émaillés posés sur un socle beige',
    title: 'Textures & courbes',
    category: 'Objets décoratifs',
    caption: 'Dialogue de matières entre minéral brut et émail vert forêt souligné d’or subtil. Visuel de référence.',
    layoutClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-3',
    src: '/src/assets/images/creation_table_objet_1797764525274.jpg',
    alt: 'Plateau en laiton martelé, coupe claire et photophores en pierre sombre',
    title: 'Art de la table',
    category: 'Autres créations',
    caption: 'Composition d’objets pensés pour réchauffer une table ou un buffet. Visuel de référence.',
    layoutClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-4',
    src: '/src/assets/images/creation_interior_salon_1797764523392.jpg',
    alt: 'Console en bois sculpté surmontée d’une lampe céramique vert profond',
    title: 'Angle lumineux',
    category: 'Décoration intérieure',
    caption: 'Équilibre des volumes et lumière douce au service d’un accueil raffiné. Visuel de référence.',
    layoutClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-5',
    src: '/src/assets/images/savoir_faire_atelier_1797764525862.jpg',
    alt: 'Travail artisanal de finition sur un contenant texturé à l’atelier',
    title: 'Façonnage & finitions',
    category: 'Savoir-faire',
    caption: 'Le geste précis qui donne à chaque surface sa nuance et son caractère. Visuel de référence.',
    layoutClass: 'aspect-[4/3]',
    imagePosition: 'object-[center_72%]',
  },
  {
    id: 'gal-6',
    src: '/src/assets/images/creation_artisan_piece_1797764524896.jpg',
    alt: 'Pièce murale décorative associant fibres tressées et bois sculpté',
    title: 'Relief mural',
    category: 'Créations artisanales',
    caption: 'Contraste organique et géométrique pour signer un mur de caractère. Visuel de référence.',
    layoutClass: 'aspect-[4/3]',
  },
];

export const INQUIRY_SUBJECTS = [
  'Renseignement sur les créations',
  'Commande sur mesure',
  'Aménagement & décoration intérieure',
  'Partenariat ou projet professionnel',
  'Autre demande',
] as const;

export function buildWhatsAppLink(message?: string): string {
  if (!message || !message.trim()) {
    return BRAND_CONFIG.whatsappHref;
  }
  return `${BRAND_CONFIG.whatsappHref}?text=${encodeURIComponent(message.trim())}`;
}
