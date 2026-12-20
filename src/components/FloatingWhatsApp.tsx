import { MessageCircle } from 'lucide-react';
import { BRAND_CONFIG } from '../data/smartDeco';

export function FloatingWhatsApp() {
  return (
    <a
      href={BRAND_CONFIG.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Contacter SMART DECO sur WhatsApp (${BRAND_CONFIG.phoneDisplay})`}
      className="fixed bottom-5 right-5 z-30 inline-flex items-center justify-center w-12 h-12 md:w-auto md:h-auto md:px-4 md:py-3 md:gap-2 bg-forest text-ivory border border-gold/50 shadow-lg hover:bg-forest-soft transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
    >
      <MessageCircle className="w-5 h-5 text-gold-light shrink-0" strokeWidth={1.75} aria-hidden="true" />
      <span className="hidden md:inline text-xs font-medium tracking-wide whitespace-nowrap">
        WhatsApp
      </span>
    </a>
  );
}
