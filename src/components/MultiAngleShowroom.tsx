import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  MoveHorizontal,
  Pause,
  Play,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  HotspotItem,
  STUDIO_ANGLES,
  VEHICLE_IDENTITY,
} from '../data/vehicleData';
import { SafeMedia } from './SafeMedia';

type LightingMode = 'obsidian' | 'neutral' | 'architectural';

const LIGHTING_MODES: { id: LightingMode; label: string; filterClass: string; overlay: string }[] = [
  {
    id: 'obsidian',
    label: 'Showroom Obsidian',
    filterClass: 'brightness-[0.98] contrast-[1.04]',
    overlay: 'from-[#090A0C]/60 via-transparent to-[#090A0C]/45',
  },
  {
    id: 'neutral',
    label: 'Estúdio Neutro',
    filterClass: 'brightness-[1.06] contrast-[1.00]',
    overlay: 'from-[#0F1116]/30 via-transparent to-[#0F1116]/25',
  },
  {
    id: 'architectural',
    label: 'Luz Arquitetônica',
    filterClass: 'brightness-[1.02] contrast-[1.09] saturate-[0.96]',
    overlay: 'from-[#090A0C]/50 via-white/[0.03] to-[#090A0C]/50',
  },
];

export function MultiAngleShowroom() {
  const [angleIndex, setAngleIndex] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [autoRotate, setAutoRotate] = useState(false);
  const [activeHotspot, setActiveHotspot] = useState<HotspotItem | null>(null);
  const [showHotspots, setShowHotspots] = useState(true);
  const [lightingMode, setLightingMode] = useState<LightingMode>('obsidian');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragStartRef = useRef<{
    clientX: number;
    clientY: number;
    startPanX: number;
    startPanY: number;
    moved: boolean;
  } | null>(null);

  const currentAngle = STUDIO_ANGLES[angleIndex];
  const currentLighting = LIGHTING_MODES.find((m) => m.id === lightingMode) ?? LIGHTING_MODES[0];

  const resetView = useCallback(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setActiveHotspot(null);
  }, []);

  const selectAngle = useCallback((idx: number) => {
    const normalized = ((idx % STUDIO_ANGLES.length) + STUDIO_ANGLES.length) % STUDIO_ANGLES.length;
    setAngleIndex(normalized);
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setActiveHotspot(null);
  }, []);

  // Auto-cycle angles when toggled on
  useEffect(() => {
    if (!autoRotate) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const interval = window.setInterval(
      () => {
        setAngleIndex((prev) => (prev + 1) % STUDIO_ANGLES.length);
        setActiveHotspot(null);
        setZoom(1);
        setPan({ x: 0, y: 0 });
      },
      prefersReduced ? 4500 : 2800,
    );
    return () => window.clearInterval(interval);
  }, [autoRotate]);

  // Sync native fullscreen events
  useEffect(() => {
    const onFsChange = () => {
      if (!document.fullscreenElement) {
        setIsFullscreen(false);
      }
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = async () => {
    if (!containerRef.current) return;
    try {
      if (!document.fullscreenElement) {
        await containerRef.current.requestFullscreen();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch {
      // Fallback expanded presentation if browser iframe blocks native Fullscreen API
      setIsFullscreen((prev) => !prev);
    }
  };

  const handleZoomChange = (delta: number) => {
    setAutoRotate(false);
    setZoom((prev) => {
      const next = Math.max(1, Math.min(2.4, Number((prev + delta).toFixed(2))));
      if (next === 1) {
        setPan({ x: 0, y: 0 });
      }
      return next;
    });
  };

  const focusHotspot = (hotspot: HotspotItem) => {
    setAutoRotate(false);
    setActiveHotspot(hotspot);
    const targetZoom = 1.75;
    setZoom(targetZoom);

    if (stageRef.current) {
      const rect = stageRef.current.getBoundingClientRect();
      // Shift image opposite to hotspot offset from center (50%, 50%)
      const offsetX = ((50 - hotspot.x) / 100) * rect.width * (targetZoom - 1) * 0.72;
      const offsetY = ((50 - hotspot.y) / 100) * rect.height * (targetZoom - 1) * 0.72;
      const maxPanX = (rect.width * (targetZoom - 1)) / 2;
      const maxPanY = (rect.height * (targetZoom - 1)) / 2;
      setPan({
        x: Math.max(-maxPanX, Math.min(maxPanX, offsetX)),
        y: Math.max(-maxPanY, Math.min(maxPanY, offsetY)),
      });
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Ignore pointer down if clicking a hotspot button directly
    if ((e.target as HTMLElement).closest('button')) return;
    setAutoRotate(false);
    setIsDragging(true);
    dragStartRef.current = {
      clientX: e.clientX,
      clientY: e.clientY,
      startPanX: pan.x,
      startPanY: pan.y,
      moved: false,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.clientX;
    const dy = e.clientY - dragStartRef.current.clientY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      dragStartRef.current.moved = true;
    }

    if (zoom > 1 && stageRef.current) {
      const rect = stageRef.current.getBoundingClientRect();
      const maxPanX = (rect.width * (zoom - 1)) / 2;
      const maxPanY = (rect.height * (zoom - 1)) / 2;
      setPan({
        x: Math.max(-maxPanX, Math.min(maxPanX, dragStartRef.current.startPanX + dx)),
        y: Math.max(-maxPanY, Math.min(maxPanY, dragStartRef.current.startPanY + dy)),
      });
    } else if (Math.abs(dx) >= 65) {
      // Scrub to next/previous studio angle on horizontal drag
      const step = dx < 0 ? 1 : -1;
      selectAngle(angleIndex + step);
      dragStartRef.current.clientX = e.clientX;
      dragStartRef.current.clientY = e.clientY;
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartRef.current) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // ignore if already released
      }
    }
    dragStartRef.current = null;
    setIsDragging(false);
  };

  return (
    <section
      id="showroom"
      aria-labelledby="showroom-heading"
      className="py-20 sm:py-28 bg-[#090A0C] border-t border-white/[0.07]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        {/* Section header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#9BA1A8]">
              Visualização Multiângulo de Estúdio
            </p>
            <h2
              id="showroom-heading"
              className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#F4F5F7]"
            >
              Inspeção Exterior em Seis Ângulos
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#9BA1A8] max-w-2xl">
              Arraste horizontalmente sobre o estúdio para alternar entre os seis ângulos oficiais,
              utilize o zoom para aproximação e clique nos pontos técnicos para inspecionar cada componente.
            </p>
          </div>

          {/* Official color & lighting environment selector */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 shrink-0">
            <div className="flex items-center gap-3 px-4 py-2.5 bg-[#121419] border border-white/10 rounded-sm">
              <span
                className="w-5 h-5 rounded-full border border-white/30 shrink-0"
                style={{ backgroundColor: VEHICLE_IDENTITY.colorHex }}
                aria-hidden="true"
              />
              <div className="text-xs leading-tight">
                <span className="block font-medium text-[#F4F5F7]">
                  {VEHICLE_IDENTITY.colorName}
                </span>
                <span className="text-[#9BA1A8]">{VEHICLE_IDENTITY.colorCode} · Cor única do estúdio</span>
              </div>
            </div>

            <div
              role="group"
              aria-label="Iluminação do estúdio"
              className="inline-flex items-center p-1 bg-[#121419] border border-white/10 rounded-sm"
            >
              {LIGHTING_MODES.map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setLightingMode(mode.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    lightingMode === mode.id
                      ? 'bg-[#F4F5F7] text-[#090A0C]'
                      : 'text-[#9BA1A8] hover:text-[#F4F5F7]'
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive Stage Container */}
        <div
          ref={containerRef}
          className={`bg-[#0E1014] border border-white/10 rounded-sm overflow-hidden ${
            isFullscreen ? 'fixed inset-0 z-50 flex flex-col justify-between bg-[#090A0C] p-4 sm:p-6' : ''
          }`}
        >
          {/* Main Viewport */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div
              ref={stageRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight') selectAngle(angleIndex + 1);
                if (e.key === 'ArrowLeft') selectAngle(angleIndex - 1);
                if (e.key === 'Escape') resetView();
              }}
              aria-label={`Visualizador multiângulo: ${currentAngle.label}. Use as setas ou arraste para alternar ângulos.`}
              className={`relative ${
                activeHotspot ? 'lg:col-span-8' : 'lg:col-span-12'
              } aspect-[16/9] min-h-[320px] max-h-[72vh] w-full overflow-hidden select-none touch-pan-y bg-[#0B0D11] ${
                isDragging ? 'cursor-grabbing' : zoom > 1 ? 'cursor-grab' : 'cursor-ew-resize'
              }`}
            >
              {/* Transformed Stage (Image + Locked Hotspots inside same coordinate space) */}
              <div
                className="relative w-full h-full will-change-transform transition-transform duration-300 ease-out"
                style={{
                  transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                  transitionDuration: isDragging ? '0ms' : '320ms',
                }}
              >
                <SafeMedia
                  src={currentAngle.image}
                  alt={`Porsche 911 GT3 — ${currentAngle.label}`}
                  eager
                  className={`w-full h-full object-cover object-center transition-[filter] duration-300 ${currentLighting.filterClass}`}
                />

                <div
                  className={`absolute inset-0 pointer-events-none bg-gradient-to-t ${currentLighting.overlay}`}
                />

                {/* Hotspots anchored to exact percentages inside transformed container */}
                {showHotspots &&
                  currentAngle.hotspots.map((spot) => {
                    const isSelected = activeHotspot?.id === spot.id;
                    return (
                      <button
                        key={spot.id}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (isSelected) {
                            resetView();
                          } else {
                            focusHotspot(spot);
                          }
                        }}
                        aria-label={`Inspecionar ${spot.label}`}
                        aria-pressed={isSelected}
                        style={{
                          left: `${spot.x}%`,
                          top: `${spot.y}%`,
                          transform: `translate(-50%, -50%) scale(${(1 / zoom).toFixed(3)})`,
                        }}
                        className={`group absolute z-20 flex items-center justify-center w-9 h-9 rounded-full border transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#D5001C] border-white text-white shadow-[0_0_0_6px_rgba(213,0,28,0.28)]'
                            : 'bg-[#090A0C]/80 border-white/65 text-white hover:bg-[#D5001C] hover:border-white'
                        }`}
                      >
                        <span className="w-2 h-2 rounded-full bg-current" aria-hidden="true" />
                        <span className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-full mb-2 px-2.5 py-1 text-xs font-medium text-[#F4F5F7] bg-[#090A0C]/95 border border-white/15 rounded-sm whitespace-nowrap opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                          {spot.label}
                        </span>
                      </button>
                    );
                  })}
              </div>

              {/* Top-left angle indicator */}
              <div className="pointer-events-none absolute top-4 left-4 z-10 flex items-center gap-2 px-3 py-1.5 bg-[#090A0C]/80 backdrop-blur-sm border border-white/10 rounded-sm text-xs text-[#F4F5F7]">
                <MoveHorizontal className="w-3.5 h-3.5 text-[#9BA1A8]" />
                <span>{currentAngle.label}</span>
                <span className="text-[#9BA1A8] font-mono-data">
                  {angleIndex + 1}/{STUDIO_ANGLES.length}
                </span>
              </div>

              {/* Top-right quick controls */}
              <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleZoomChange(0.35)}
                  aria-label="Aproximar zoom"
                  disabled={zoom >= 2.4}
                  className="w-10 h-10 flex items-center justify-center bg-[#090A0C]/85 hover:bg-[#181B22] disabled:opacity-40 text-[#F4F5F7] border border-white/15 rounded-sm transition-colors cursor-pointer"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleZoomChange(-0.35)}
                  aria-label="Afastar zoom"
                  disabled={zoom <= 1}
                  className="w-10 h-10 flex items-center justify-center bg-[#090A0C]/85 hover:bg-[#181B22] disabled:opacity-40 text-[#F4F5F7] border border-white/15 rounded-sm transition-colors cursor-pointer"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={resetView}
                  aria-label="Restaurar posição"
                  className="w-10 h-10 flex items-center justify-center bg-[#090A0C]/85 hover:bg-[#181B22] text-[#F4F5F7] border border-white/15 rounded-sm transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={toggleFullscreen}
                  aria-label={isFullscreen ? 'Sair da tela cheia' : 'Visualizar em tela cheia'}
                  className="w-10 h-10 flex items-center justify-center bg-[#090A0C]/85 hover:bg-[#181B22] text-[#F4F5F7] border border-white/15 rounded-sm transition-colors cursor-pointer"
                >
                  {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                </button>
              </div>

              {/* Prev / Next angle buttons */}
              <button
                type="button"
                onClick={() => selectAngle(angleIndex - 1)}
                aria-label="Ângulo anterior"
                className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center bg-[#090A0C]/75 hover:bg-[#D5001C] text-white border border-white/15 rounded-sm transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => selectAngle(angleIndex + 1)}
                aria-label="Próximo ângulo"
                className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center bg-[#090A0C]/75 hover:bg-[#D5001C] text-white border border-white/15 rounded-sm transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Hotspot Detail Panel when a component is selected */}
            {activeHotspot && (
              <aside
                aria-label={`Detalhes do componente ${activeHotspot.label}`}
                className="lg:col-span-4 bg-[#12151B] border-t lg:border-t-0 lg:border-l border-white/10 p-6 flex flex-col justify-between gap-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="text-xs text-[#9BA1A8]">{activeHotspot.category}</span>
                      <h3 className="mt-1 font-display text-2xl font-bold text-[#F4F5F7]">
                        {activeHotspot.label}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={resetView}
                      aria-label="Fechar inspeção do componente"
                      className="w-9 h-9 flex items-center justify-center text-[#9BA1A8] hover:text-white border border-white/10 rounded-sm cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="mt-4 aspect-[4/3] w-full overflow-hidden rounded-sm border border-white/10 bg-[#090A0C]">
                    <SafeMedia
                      src={activeHotspot.detailImage}
                      alt={activeHotspot.label}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <p className="mt-4 text-sm text-[#C7CCD3] leading-relaxed">
                    {activeHotspot.summary}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                    {activeHotspot.specs.map((item) => (
                      <li
                        key={item}
                        className="font-mono-data text-xs text-[#E4E7EC] flex items-center justify-between"
                      >
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={resetView}
                  className="w-full py-2.5 px-4 text-xs font-semibold text-[#F4F5F7] bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 rounded-sm transition-colors cursor-pointer"
                >
                  Restaurar Visão Geral
                </button>
              </aside>
            )}
          </div>

          {/* Bottom Controls Bar: Angle Selector + Utility Toggles */}
          <div className="border-t border-white/10 bg-[#111318] px-4 sm:px-6 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
              {STUDIO_ANGLES.map((angle, idx) => (
                <button
                  key={angle.id}
                  type="button"
                  onClick={() => selectAngle(idx)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-sm border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    idx === angleIndex
                      ? 'bg-[#D5001C] border-[#D5001C] text-white'
                      : 'bg-[#171A21] border-white/10 text-[#C7CCD3] hover:text-white hover:border-white/25'
                  }`}
                >
                  {angle.shortLabel}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <span className="font-mono-data text-xs text-[#9BA1A8]">
                Zoom {zoom.toFixed(2)}×
              </span>

              <button
                type="button"
                onClick={() => setShowHotspots((prev) => !prev)}
                className={`px-3.5 py-2 text-xs font-medium rounded-sm border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  showHotspots
                    ? 'bg-white/10 border-white/25 text-white'
                    : 'bg-transparent border-white/10 text-[#9BA1A8] hover:text-white'
                }`}
              >
                {showHotspots ? 'Ocultar Hotspots' : 'Mostrar Hotspots'}
              </button>

              <button
                type="button"
                onClick={() => setAutoRotate((prev) => !prev)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-sm border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  autoRotate
                    ? 'bg-[#D5001C]/20 border-[#D5001C] text-white'
                    : 'bg-[#171A21] border-white/10 text-[#C7CCD3] hover:text-white'
                }`}
              >
                {autoRotate ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {autoRotate ? 'Pausar Ciclo' : 'Rotação Automática'}
              </button>
            </div>
          </div>
        </div>

        {/* Subtle angle context caption + quick hotspot list for keyboard accessibility */}
        <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#9BA1A8]">
          <p>{currentAngle.description}</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 shrink-0">
            <span>Pontos neste ângulo:</span>
            {currentAngle.hotspots.map((spot) => (
              <button
                key={spot.id}
                type="button"
                onClick={() => focusHotspot(spot)}
                className={`underline-offset-4 hover:underline cursor-pointer ${
                  activeHotspot?.id === spot.id ? 'text-white font-medium underline' : 'text-[#C7CCD3]'
                }`}
              >
                {spot.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
