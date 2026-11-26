import { useState } from 'react';
import { RotateCcw, ZoomIn } from 'lucide-react';
import { IMAGES, INTERIOR_HOTSPOTS, InteriorHotspot } from '../data/vehicleData';
import { SafeMedia } from './SafeMedia';

export function InteriorExplorer() {
  const [activeView, setActiveView] = useState<'cockpit' | 'seats'>('cockpit');
  const [selectedSpot, setSelectedSpot] = useState<InteriorHotspot>(INTERIOR_HOTSPOTS[0]);
  const [zoomed, setZoomed] = useState(false);

  const visibleHotspots = INTERIOR_HOTSPOTS.filter((h) => h.targetImage === activeView);

  const handleSelectHotspot = (spot: InteriorHotspot) => {
    setActiveView(spot.targetImage);
    setSelectedSpot(spot);
    setZoomed(true);
  };

  const resetCabinZoom = () => {
    setZoomed(false);
  };

  const scale = zoomed ? 1.55 : 1;
  const panX = zoomed ? (50 - selectedSpot.x) * 0.45 : 0;
  const panY = zoomed ? (50 - selectedSpot.y) * 0.45 : 0;

  return (
    <section
      id="interior"
      aria-labelledby="interior-heading"
      className="py-20 sm:py-28 bg-[#0C0E12] border-t border-white/[0.07]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#9BA1A8]">
              Interior &amp; Ergonomia de Competição
            </p>
            <h2
              id="interior-heading"
              className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#F4F5F7]"
            >
              Cabine em Couro e Race-Tex
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#9BA1A8] max-w-2xl">
              Ambiente focado no condutor com volante GT Sport, conta-giros central de 9.000 rpm,
              central PCM de 10,9 polegadas e bancos concha em CFRP.
            </p>
          </div>

          <div
            role="group"
            aria-label="Alternar ambiente interno"
            className="inline-flex items-center p-1 bg-[#14171D] border border-white/10 rounded-sm self-start"
          >
            <button
              type="button"
              onClick={() => {
                setActiveView('cockpit');
                setZoomed(false);
                setSelectedSpot(INTERIOR_HOTSPOTS[0]);
              }}
              className={`px-4 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeView === 'cockpit'
                  ? 'bg-[#D5001C] text-white'
                  : 'text-[#9BA1A8] hover:text-white'
              }`}
            >
              Painel &amp; Volante
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveView('seats');
                setZoomed(false);
                const seatSpot = INTERIOR_HOTSPOTS.find((h) => h.targetImage === 'seats');
                if (seatSpot) setSelectedSpot(seatSpot);
              }}
              className={`px-4 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeView === 'seats'
                  ? 'bg-[#D5001C] text-white'
                  : 'text-[#9BA1A8] hover:text-white'
              }`}
            >
              Bancos CFRP &amp; Console
            </button>
          </div>
        </div>

        {/* Two-column interactive interior explorer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-8 relative aspect-[16/10] lg:aspect-auto lg:min-h-[520px] overflow-hidden rounded-sm border border-white/10 bg-[#090A0C]">
            <div
              className="relative w-full h-full will-change-transform transition-transform duration-500 ease-out"
              style={{
                transform: `scale(${scale}) translate3d(${panX}%, ${panY}%, 0)`,
              }}
            >
              <SafeMedia
                src={activeView === 'cockpit' ? IMAGES.cockpit : IMAGES.seats}
                alt={
                  activeView === 'cockpit'
                    ? 'Cockpit do Porsche 911 GT3 com volante GT Sport em Race-Tex, painel e central PCM'
                    : 'Bancos concha integrais em fibra de carbono e console central do Porsche 911 GT3'
                }
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090A0C]/55 via-transparent to-transparent pointer-events-none" />

              {visibleHotspots.map((spot) => {
                const isSelected = selectedSpot.id === spot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => handleSelectHotspot(spot)}
                    aria-label={`Explorar ${spot.label}`}
                    style={{
                      left: `${spot.x}%`,
                      top: `${spot.y}%`,
                      transform: `translate(-50%, -50%) scale(${(1 / scale).toFixed(3)})`,
                    }}
                    className={`absolute z-20 w-9 h-9 rounded-full border flex items-center justify-center transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#D5001C] border-white text-white shadow-[0_0_0_6px_rgba(213,0,28,0.28)]'
                        : 'bg-[#090A0C]/80 border-white/65 text-white hover:bg-[#D5001C] hover:border-white'
                    }`}
                  >
                    <span className="w-2 h-2 rounded-full bg-current" aria-hidden="true" />
                  </button>
                );
              })}
            </div>

            <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoomed((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#F4F5F7] bg-[#090A0C]/85 hover:bg-[#171A21] border border-white/15 rounded-sm transition-colors cursor-pointer"
              >
                {zoomed ? <RotateCcw className="w-3.5 h-3.5" /> : <ZoomIn className="w-3.5 h-3.5" />}
                {zoomed ? 'Visão Ampla' : 'Aproximar'}
              </button>
            </div>
          </div>

          {/* Right detail & selector list */}
          <div className="lg:col-span-4 bg-[#12141A] border border-white/10 rounded-sm p-6 flex flex-col justify-between">
            <div>
              <span className="text-xs text-[#9BA1A8]">{selectedSpot.subtitle}</span>
              <h3 className="mt-1 font-display text-3xl font-bold text-[#F4F5F7]">
                {selectedSpot.label}
              </h3>
              <p className="mt-3 text-sm text-[#C7CCD3] leading-relaxed">
                {selectedSpot.description}
              </p>

              <ul className="mt-5 space-y-2 border-t border-white/10 pt-4">
                {selectedSpot.highlights.map((item) => (
                  <li key={item} className="text-xs font-mono-data text-[#E5E8EE]">
                    {item}
                  </li>
                ))}
              </ul>

              {zoomed && (
                <button
                  type="button"
                  onClick={resetCabinZoom}
                  className="mt-4 text-xs font-medium text-[#D5001C] hover:underline cursor-pointer"
                >
                  Restaurar enquadramento da cabine
                </button>
              )}
            </div>

            {/* Interactive list of all cabin elements */}
            <div className="mt-6 pt-5 border-t border-white/10">
              <p className="text-xs font-medium text-[#9BA1A8] mb-3">
                Componentes internos
              </p>
              <div className="grid grid-cols-1 gap-1.5">
                {INTERIOR_HOTSPOTS.map((spot) => {
                  const active = selectedSpot.id === spot.id;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => handleSelectHotspot(spot)}
                      className={`text-left px-3 py-2 text-xs rounded-sm border transition-colors cursor-pointer ${
                        active
                          ? 'bg-white/[0.08] border-[#D5001C] text-white font-medium'
                          : 'bg-transparent border-white/[0.06] text-[#9BA1A8] hover:text-white hover:border-white/20'
                      }`}
                    >
                      {spot.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
