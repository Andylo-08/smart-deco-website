import { useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, LocateFixed, MapPin, Navigation } from 'lucide-react';
import { BRAND_CONFIG } from '../data/smartDeco';

const ATTRIBUTION_ID = 'gmp_mcp_codeassist_v1_aistudio';

interface ResolvedLocation {
  center: google.maps.LatLngLiteral;
  viewport: google.maps.LatLngBoundsLiteral | null;
  formattedAddress: string | null;
  displayName: string | null;
}

function isQuotaError(error: unknown): boolean {
  if (!error) return false;
  const text = String(error).toLowerCase();
  return (
    text.includes('resource_exhausted') ||
    text.includes('over_query_limit') ||
    text.includes('quota') ||
    text.includes('429')
  );
}

interface MapViewportControllerProps {
  resolved: ResolvedLocation;
  recenterSignal: number;
}

function MapViewportController({ resolved, recenterSignal }: MapViewportControllerProps) {
  const map = useMap();

  useEffect(() => {
    if (!map) return;
    if (resolved.viewport) {
      map.fitBounds(resolved.viewport, 48);
    } else {
      map.setCenter(resolved.center);
      map.setZoom(16);
    }
  }, [map, resolved.center.lat, resolved.center.lng, resolved.viewport, recenterSignal]);

  return null;
}

interface InteractiveMapViewProps {
  query: string;
}

function InteractiveMapView({ query }: InteractiveMapViewProps) {
  const placesLibrary = useMapsLibrary('places');
  const [markerRef, marker] = useAdvancedMarkerRef();

  const [resolved, setResolved] = useState<ResolvedLocation | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'not_found' | 'error'>('loading');
  const [infoOpen, setInfoOpen] = useState(true);
  const [recenterSignal, setRecenterSignal] = useState(0);

  const inFlightRef = useRef<{ key: string; promise: Promise<void> } | null>(null);
  const lastFetchedKeyRef = useRef<string | null>(null);

  useEffect(() => {
    if (!placesLibrary) return;
    if (lastFetchedKeyRef.current === query) return;
    if (inFlightRef.current && inFlightRef.current.key === query) return;

    let cancelled = false;
    setStatus('loading');

    const runSearch = async () => {
      try {
        const request: google.maps.places.SearchByTextRequest = {
          textQuery: query,
          fields: ['displayName', 'formattedAddress', 'location', 'viewport'],
          language: 'fr',
          region: 'NE',
          maxResultCount: 1,
          internalUsageAttributionIds: [ATTRIBUTION_ID],
        };

        const { places } = await placesLibrary.Place.searchByText(request);
        if (cancelled) return;

        lastFetchedKeyRef.current = query;
        const firstPlace = places?.[0];
        const location = firstPlace?.location;

        if (!location) {
          setStatus('not_found');
          return;
        }

        const nextCenter: google.maps.LatLngLiteral = {
          lat: location.lat(),
          lng: location.lng(),
        };

        const nextViewport = firstPlace.viewport ? firstPlace.viewport.toJSON() : null;

        setResolved({
          center: nextCenter,
          viewport: nextViewport,
          formattedAddress: firstPlace.formattedAddress ?? null,
          displayName: firstPlace.displayName ?? null,
        });
        setStatus('ready');
      } catch (err: unknown) {
        if (cancelled) return;
        lastFetchedKeyRef.current = query;
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setStatus('error');
      } finally {
        if (inFlightRef.current?.key === query) {
          inFlightRef.current = null;
        }
      }
    };

    const promise = runSearch();
    inFlightRef.current = { key: query, promise };

    return () => {
      cancelled = true;
    };
  }, [placesLibrary, query]);

  if (status === 'loading') {
    return (
      <div className="w-full h-[380px] sm:h-[420px] lg:h-[460px] bg-parchment border-t lg:border-t-0 lg:border-l border-rule flex flex-col items-center justify-center px-6 text-center">
        <MapPin className="w-6 h-6 text-gold-dark mb-3" strokeWidth={1.6} aria-hidden="true" />
        <p className="font-serif text-2xl text-forest">Localisation en cours…</p>
        <p className="mt-1.5 text-xs text-stone-muted max-w-xs">
          Chargement de la carte pour {BRAND_CONFIG.addressFull}
        </p>
      </div>
    );
  }

  if (status !== 'ready' || !resolved) {
    return (
      <div className="w-full h-[380px] sm:h-[420px] lg:h-[460px] bg-parchment border-t lg:border-t-0 lg:border-l border-rule flex flex-col items-center justify-center px-6 text-center">
        <MapPin className="w-7 h-7 text-forest mb-3" strokeWidth={1.6} aria-hidden="true" />
        <p className="font-serif text-2xl text-forest">{BRAND_CONFIG.addressDistrict}</p>
        <p className="mt-1 text-sm text-ink/80">{BRAND_CONFIG.addressStreet}</p>
        <p className="text-xs text-stone-muted mt-0.5">{BRAND_CONFIG.location}</p>
        <p className="mt-4 text-xs text-stone-muted max-w-sm leading-relaxed">
          {status === 'not_found'
            ? 'Le repère exact n’a pas pu être affiché automatiquement.'
            : 'La carte interactive est momentanément indisponible. Vous pouvez consulter l’emplacement directement sur Google Maps.'}
        </p>
        <a
          href={BRAND_CONFIG.googleMapsSearchHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 bg-forest text-ivory text-xs font-medium hover:bg-forest-soft transition-colors"
        >
          <span>Ouvrir dans Google Maps</span>
          <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.7} aria-hidden="true" />
        </a>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[380px] sm:h-[420px] lg:h-[460px] bg-parchment border-t lg:border-t-0 lg:border-l border-rule">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        internalUsageAttributionIds={[ATTRIBUTION_ID]}
        defaultCenter={resolved.center}
        defaultZoom={16}
        gestureHandling="cooperative"
        mapTypeControl={false}
        streetViewControl={false}
        fullscreenControl={true}
        className="w-full h-full"
      >
        <MapViewportController resolved={resolved} recenterSignal={recenterSignal} />

        <AdvancedMarker
          ref={markerRef}
          position={resolved.center}
          title={`${BRAND_CONFIG.name} — ${BRAND_CONFIG.addressFull}`}
          onClick={() => setInfoOpen(true)}
        >
          <Pin
            background="#133428"
            borderColor="#cbb07a"
            glyphColor="#f8f5ef"
            scale={1.15}
          />
        </AdvancedMarker>

        {infoOpen && marker && (
          <InfoWindow
            anchor={marker}
            maxWidth={260}
            onCloseClick={() => setInfoOpen(false)}
          >
            <div className="p-1 text-ink font-sans">
              <p className="font-serif text-lg font-medium text-forest leading-tight">
                {BRAND_CONFIG.name}
              </p>
              <p className="mt-1 text-xs font-medium text-ink/85">
                {BRAND_CONFIG.addressDistrict}
              </p>
              <p className="text-xs text-stone-muted">
                {BRAND_CONFIG.addressStreet}, {BRAND_CONFIG.location}
              </p>
              {resolved.formattedAddress && (
                <p className="mt-1.5 pt-1.5 border-t border-rule/80 text-[11px] text-stone-muted leading-snug">
                  Repère Google Maps : {resolved.formattedAddress}
                </p>
              )}
              <a
                href={BRAND_CONFIG.googleMapsDirectionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-forest underline underline-offset-2 hover:text-gold-dark"
              >
                <span>Itinéraire</span>
                <ExternalLink className="w-3 h-3" strokeWidth={1.8} aria-hidden="true" />
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>

      <button
        type="button"
        onClick={() => {
          setInfoOpen(true);
          setRecenterSignal((n) => n + 1);
        }}
        aria-label="Recentrer la carte sur SMART DECO"
        className="absolute bottom-4 left-4 z-10 inline-flex items-center gap-1.5 px-3.5 py-2 bg-ivory/95 text-forest border border-rule text-xs font-medium shadow-sm hover:bg-parchment transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-gold"
      >
        <LocateFixed className="w-3.5 h-3.5 text-gold-dark" strokeWidth={1.8} aria-hidden="true" />
        <span>Recentrer</span>
      </button>
    </div>
  );
}

export function LocationMap() {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  return (
    <div className="mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-12 items-stretch border border-rule bg-ivory">
      {/* Left editorial address panel */}
      <div className="lg:col-span-4 p-8 sm:p-10 flex flex-col justify-between bg-ivory">
        <div>
          <p className="text-xs font-sans font-medium tracking-[0.2em] uppercase text-gold-dark mb-3">
            Localisation
          </p>
          <h3 className="font-serif text-3xl md:text-[2.1rem] font-normal text-forest leading-[1.15]">
            Nous trouver à Niamey
          </h3>

          <address className="not-italic mt-6 space-y-1.5 text-sm md:text-[15px] text-ink/85 leading-relaxed">
            <p className="font-medium text-forest">{BRAND_CONFIG.addressDistrict}</p>
            <p>{BRAND_CONFIG.addressStreet}</p>
            <p className="text-stone-muted">{BRAND_CONFIG.location}</p>
          </address>

          <p className="mt-6 pt-5 border-t border-rule/80 text-xs leading-relaxed text-stone-muted">
            Le repère affiché sur la carte correspond à la zone de l’avenue Askia Mohamed dans le
            quartier Koira Kano, résolue via Google Maps Platform.
          </p>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row lg:flex-col gap-3">
          <a
            href={BRAND_CONFIG.googleMapsDirectionsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-forest text-ivory text-sm font-medium hover:bg-forest-soft transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <Navigation className="w-4 h-4 text-gold-light" strokeWidth={1.7} aria-hidden="true" />
            <span>Itinéraire</span>
          </a>

          <a
            href={BRAND_CONFIG.googleMapsSearchHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-rule text-forest text-sm font-medium hover:border-forest/60 hover:bg-parchment/60 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <ExternalLink className="w-4 h-4" strokeWidth={1.7} aria-hidden="true" />
            <span>Ouvrir Google Maps</span>
          </a>
        </div>
      </div>

      {/* Right interactive Google Map */}
      <div className="lg:col-span-8 min-w-0">
        {apiKey ? (
          <APIProvider apiKey={apiKey} language="fr" region="NE">
            <InteractiveMapView query={BRAND_CONFIG.mapsQuery} />
          </APIProvider>
        ) : (
          <div className="w-full h-[380px] sm:h-[420px] lg:h-[460px] bg-parchment border-t lg:border-t-0 lg:border-l border-rule flex flex-col items-center justify-center px-6 text-center">
            <MapPin className="w-7 h-7 text-forest mb-3" strokeWidth={1.6} aria-hidden="true" />
            <p className="font-serif text-2xl text-forest">{BRAND_CONFIG.addressDistrict}</p>
            <p className="mt-1 text-sm text-ink/80">{BRAND_CONFIG.addressStreet}</p>
            <p className="text-xs text-stone-muted mt-0.5">{BRAND_CONFIG.location}</p>
            <a
              href={BRAND_CONFIG.googleMapsSearchHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 bg-forest text-ivory text-xs font-medium hover:bg-forest-soft transition-colors"
            >
              <span>Voir sur Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.7} aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
