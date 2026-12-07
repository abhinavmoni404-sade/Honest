import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  Pin,
  InfoWindow,
  useMapsLibrary,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  APILoadingStatus,
} from '@vis.gl/react-google-maps';
import { MapPin, Navigation, RefreshCw, AlertTriangle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/resortData';

const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

interface LatLngLiteral {
  lat: number;
  lng: number;
}

interface ResolvedPlace {
  location: LatLngLiteral;
  displayName: string;
  formattedAddress: string;
}

const ResortMapCanvas: React.FC = () => {
  const placesLib = useMapsLibrary('places');
  const loadingStatus = useApiLoadingStatus();
  const [markerRef, marker] = useAdvancedMarkerRef();

  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlace | null>(null);
  const [isSearching, setIsSearching] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoOpen, setInfoOpen] = useState<boolean>(true);
  const [searchNonce, setSearchNonce] = useState<number>(0);

  const lastFetchedKeyRef = useRef<string | null>(null);
  const inFlightRef = useRef<{ key: string; promise: Promise<void> } | null>(null);

  const runPlaceLookup = useCallback(
    async (
      places: NonNullable<ReturnType<typeof useMapsLibrary<'places'>>>,
      key: string,
      cancelledRef: { current: boolean }
    ) => {
      try {
        const primaryResponse = await places.Place.searchByText({
          textQuery: BUSINESS_INFO.address,
          fields: ['displayName', 'formattedAddress', 'location'],
          region: 'in',
          language: 'en',
          maxResultCount: 1,
        });

        let found = primaryResponse.places?.[0];

        if (!found?.location) {
          const fallbackResponse = await places.Place.searchByText({
            textQuery: 'Langhin, Assam 782441, India',
            fields: ['displayName', 'formattedAddress', 'location'],
            region: 'in',
            language: 'en',
            maxResultCount: 1,
          });
          found = fallbackResponse.places?.[0];
        }

        if (cancelledRef.current) return;
        lastFetchedKeyRef.current = key;

        if (found?.location) {
          const lat = typeof found.location.lat === 'function' ? found.location.lat() : Number(found.location.lat);
          const lng = typeof found.location.lng === 'function' ? found.location.lng() : Number(found.location.lng);

          setResolvedPlace({
            location: { lat, lng },
            displayName: BUSINESS_INFO.name,
            formattedAddress: found.formattedAddress || BUSINESS_INFO.address,
          });
          setErrorMsg(null);
        } else {
          setErrorMsg('Unable to pinpoint the map coordinates right now.');
        }
      } catch (err: unknown) {
        if (cancelledRef.current) return;
        lastFetchedKeyRef.current = key;
        const msg = err instanceof Error ? err.message : String(err);
        if (
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.includes('429')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setErrorMsg('Interactive map preview could not be loaded. Use Get Directions to open Google Maps directly.');
      } finally {
        if (!cancelledRef.current) {
          setIsSearching(false);
        }
      }
    },
    []
  );

  useEffect(() => {
    if (loadingStatus === APILoadingStatus.FAILED || loadingStatus === APILoadingStatus.AUTH_FAILURE) {
      setIsSearching(false);
      setErrorMsg('Google Maps authentication or loading failed.');
      return;
    }

    if (!placesLib) return;

    const requestKey = `${BUSINESS_INFO.address}:${searchNonce}`;
    if (lastFetchedKeyRef.current === requestKey) return;

    const cancelledRef = { current: false };
    setIsSearching(true);
    setErrorMsg(null);

    if (inFlightRef.current && inFlightRef.current.key === requestKey) {
      void inFlightRef.current.promise.finally(() => {
        if (!cancelledRef.current) {
          setIsSearching(false);
        }
      });
    } else {
      const promise = runPlaceLookup(placesLib, requestKey, cancelledRef).finally(() => {
        if (inFlightRef.current?.key === requestKey) {
          inFlightRef.current = null;
        }
      });
      inFlightRef.current = { key: requestKey, promise };
    }

    return () => {
      cancelledRef.current = true;
    };
  }, [placesLib, loadingStatus, searchNonce, runPlaceLookup]);

  const handleRetry = () => {
    lastFetchedKeyRef.current = null;
    setSearchNonce((n) => n + 1);
  };

  if (isSearching && !resolvedPlace) {
    return (
      <div className="w-full h-[380px] sm:h-[440px] bg-[#141416] border border-[#C8A46B]/20 flex flex-col items-center justify-center p-6 text-center">
        <div className="w-8 h-8 border-2 border-[#C8A46B]/30 border-t-[#C8A46B] rounded-full animate-spin mb-4" />
        <p className="font-serif text-xl text-[#F5F2EB]">Loading Resort Location Map</p>
        <p className="text-xs text-[#DDD7CB]/70 mt-1">{BUSINESS_INFO.address}</p>
      </div>
    );
  }

  if (errorMsg || !resolvedPlace) {
    return (
      <div className="w-full h-[380px] sm:h-[440px] bg-[#141416] border border-[#C8A46B]/25 flex flex-col items-center justify-center p-8 text-center">
        <AlertTriangle className="w-8 h-8 text-[#C8A46B] mb-3" strokeWidth={1.5} />
        <h4 className="font-serif text-2xl text-[#F5F2EB]">{BUSINESS_INFO.name}</h4>
        <p className="text-sm text-[#DDD7CB]/80 mt-2 max-w-md">{BUSINESS_INFO.address}</p>
        <p className="text-xs text-[#DDD7CB]/60 mt-2 max-w-md">
          {errorMsg || 'Interactive map is currently unavailable.'}
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href={BUSINESS_INFO.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] bg-[#C8A46B] text-[#0B0B0C] hover:bg-[#DFC394] transition-colors whitespace-nowrap"
          >
            <Navigation className="w-3.5 h-3.5" />
            <span>Get Directions</span>
          </a>
          <button
            type="button"
            onClick={handleRetry}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] border border-white/20 text-[#F5F2EB] hover:border-[#C8A46B] transition-colors cursor-pointer whitespace-nowrap"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Retry Map</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-[380px] sm:h-[440px] border border-[#C8A46B]/25 overflow-hidden bg-[#141416]">
      <GoogleMap
        defaultCenter={resolvedPlace.location}
        defaultZoom={15}
        mapId="DEMO_MAP_ID"
        gestureHandling="cooperative"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%' }}
      >
        <AdvancedMarker
          ref={markerRef}
          position={resolvedPlace.location}
          onClick={() => setInfoOpen((prev) => !prev)}
          title={BUSINESS_INFO.name}
        >
          <Pin background="#C8A46B" borderColor="#0B0B0C" glyphColor="#0B0B0C" scale={1.15} />
        </AdvancedMarker>

        {infoOpen && marker && (
          <InfoWindow anchor={marker} onCloseClick={() => setInfoOpen(false)} maxWidth={260}>
            <div className="p-1 text-[#141416] space-y-1.5">
              <p className="font-semibold text-sm tracking-wide">{BUSINESS_INFO.name}</p>
              <p className="text-xs text-stone-600 leading-relaxed">{BUSINESS_INFO.address}</p>
              <a
                href={BUSINESS_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 hover:text-amber-950 underline pt-1"
              >
                <span>Open Directions</span>
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
};

interface ResortMapSectionProps {
  compact?: boolean;
}

export const ResortMapSection: React.FC<ResortMapSectionProps> = ({ compact = false }) => {
  return (
    <section
      aria-labelledby="resort-location-heading"
      className={`${compact ? 'py-16 md:py-20' : 'py-20 md:py-28'} bg-[#0B0B0C] text-[#F5F2EB] border-t border-white/10`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Location Editorial Column */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A46B]">
                Location & Arrival
              </p>
              <h2
                id="resort-location-heading"
                className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium leading-tight text-balance"
              >
                Rooted in Langhin, Assam
              </h2>
              <p className="text-sm sm:text-base text-[#DDD7CB]/80 leading-relaxed">
                Positioned in Langhin within the Karbi Anglong region, {BUSINESS_INFO.shortName} serves as an accessible and tranquil sanctuary along the Langhin–Dokmoka–Dimapur–Guwahati highway corridor.
              </p>
            </div>

            <div className="space-y-6 pt-6 border-t border-white/10">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#C8A46B] shrink-0 mt-0.5" />
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#C8A46B]">
                    Verified Resort Address
                  </p>
                  <p className="text-base font-medium text-[#F5F2EB]">{BUSINESS_INFO.address}</p>
                  <p className="text-sm text-[#DDD7CB]/75 leading-relaxed">
                    {BUSINESS_INFO.locationReference}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={BUSINESS_INFO.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] bg-[#C8A46B] text-[#0B0B0C] hover:bg-[#DFC394] transition-colors whitespace-nowrap"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Get Directions</span>
                </a>
                <a
                  href={BUSINESS_INFO.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] border border-white/20 text-[#F5F2EB] hover:border-[#C8A46B] transition-colors whitespace-nowrap"
                >
                  View on Google Maps
                </a>
              </div>
            </div>
          </div>

          {/* Interactive Google Map Column */}
          <div className="lg:col-span-7">
            {GOOGLE_MAPS_API_KEY ? (
              <APIProvider apiKey={GOOGLE_MAPS_API_KEY} language="en" region="IN">
                <ResortMapCanvas />
              </APIProvider>
            ) : (
              <div className="w-full h-[380px] sm:h-[440px] bg-[#141416] border border-[#C8A46B]/25 flex flex-col items-center justify-center p-8 text-center">
                <MapPin className="w-8 h-8 text-[#C8A46B] mb-3" strokeWidth={1.5} />
                <h3 className="font-serif text-2xl text-[#F5F2EB]">{BUSINESS_INFO.name}</h3>
                <p className="text-sm text-[#DDD7CB]/80 mt-2">{BUSINESS_INFO.address}</p>
                <p className="text-xs text-[#DDD7CB]/65 mt-2 max-w-md">
                  {BUSINESS_INFO.locationReference}
                </p>
                <a
                  href={BUSINESS_INFO.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] bg-[#C8A46B] text-[#0B0B0C] hover:bg-[#DFC394] transition-colors"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Get Directions</span>
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
