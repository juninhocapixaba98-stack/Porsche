import { useEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight, Compass } from 'lucide-react';
import { IMAGES, VEHICLE_IDENTITY } from '../data/vehicleData';
import { SafeMedia } from './SafeMedia';

interface HeroSectionProps {
  onExplore: () => void;
  onRequestProposal: () => void;
}

export function HeroSection({ onExplore, onRequestProposal }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const carLayerRef = useRef<HTMLDivElement>(null);
  const textLayerRef = useRef<HTMLDivElement>(null);
  const glowLayerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const section = sectionRef.current;
    if (!section) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2; // -1 to 1
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2; // -1 to 1
      targetX = Math.max(-1, Math.min(1, nx));
      targetY = Math.max(-1, Math.min(1, ny));
    };

    const handleMouseLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    const tick = () => {
      // Exponential damping for smooth automotive inertia
      const damping = 0.075;
      currentX += (targetX - currentX) * damping;
      currentY += (targetY - currentY) * damping;

      if (carLayerRef.current) {
        const rotY = currentX * 8; // up to ±8 deg
        const rotX = -currentY * 4.5; // up to ±4.5 deg
        const tx = currentX * 26; // up to ±26 px
        const ty = currentY * 13; // up to ±13 px
        carLayerRef.current.style.transform = `perspective(1400px) translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale(1.045)`;
      }

      if (bgLayerRef.current) {
        const bgTx = -currentX * 14;
        const bgTy = -currentY * 8;
        bgLayerRef.current.style.transform = `translate3d(${bgTx.toFixed(2)}px, ${bgTy.toFixed(2)}px, 0) scale(1.06)`;
      }

      if (textLayerRef.current) {
        const textTx = currentX * 10;
        const textTy = currentY * 6;
        textLayerRef.current.style.transform = `translate3d(${textTx.toFixed(2)}px, ${textTy.toFixed(2)}px, 0)`;
      }

      if (glowLayerRef.current) {
        const gx = 50 + currentX * 22;
        const gy = 48 + currentY * 16;
        glowLayerRef.current.style.background = `radial-gradient(650px circle at ${gx.toFixed(1)}% ${gy.toFixed(1)}%, rgba(255,255,255,0.10), rgba(213,0,28,0.05) 38%, transparent 72%)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    section.addEventListener('mousemove', handleMouseMove, { passive: true });
    section.addEventListener('mouseleave', handleMouseLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      section.removeEventListener('mousemove', handleMouseMove);
      section.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-label="Apresentação do Porsche 911 GT3"
      className="relative min-h-[100svh] pt-16 flex flex-col justify-between overflow-hidden bg-[#090A0C]"
    >
      {/* Background depth layer with studio photography */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          ref={bgLayerRef}
          className="absolute inset-0 will-change-transform bg-gradient-to-b from-[#0C0E12] via-[#090A0C] to-[#090A0C]"
        />

        {/* Vehicle 3D mouse-parallax layer */}
        <div
          ref={carLayerRef}
          className="absolute inset-0 will-change-transform flex items-center justify-center"
          style={{ transform: 'perspective(1400px) scale(1.045)' }}
        >
          <SafeMedia
            src={IMAGES.hero}
            alt="Porsche 911 GT3 Geração 992 em Prata GT Metálico no showroom arquitetônico"
            eager
            className="w-full h-full object-cover object-center brightness-[0.94] contrast-[1.04]"
          />
        </div>

        {/* Dynamic interactive light layer following cursor */}
        <div
          ref={glowLayerRef}
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{
            background:
              'radial-gradient(650px circle at 50% 48%, rgba(255,255,255,0.09), rgba(213,0,28,0.04) 40%, transparent 72%)',
          }}
        />

        {/* Measured contrast scrims for legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#090A0C] via-[#090A0C]/35 to-[#090A0C]/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#090A0C]/80 via-[#090A0C]/20 to-transparent" />
      </div>

      {/* Top editorial identity strip */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-8 pt-8 sm:pt-12">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#9BA1A8] tracking-wide">
          <span className="text-[#F4F5F7] font-medium">{VEHICLE_IDENTITY.brand}</span>
          <span aria-hidden="true">·</span>
          <span>Geração {VEHICLE_IDENTITY.generation}</span>
          <span aria-hidden="true">·</span>
          <span>Ano {VEHICLE_IDENTITY.year}</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-2 text-[#D5D9DF]">
            <span
              className="w-2.5 h-2.5 rounded-full border border-white/30 shrink-0"
              style={{ backgroundColor: VEHICLE_IDENTITY.colorHex }}
              aria-hidden="true"
            />
            {VEHICLE_IDENTITY.colorName}
          </span>
        </div>
      </div>

      {/* Main focal statement & commercial actions */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-8 pb-10 sm:pb-14 pt-12">
        <div ref={textLayerRef} className="max-w-3xl will-change-transform">
          <p className="font-display text-6xl sm:text-8xl lg:text-[7.25rem] font-bold tracking-[0.02em] leading-[0.88] text-[#F4F5F7] uppercase">
            911 GT3
          </p>

          <h1 className="mt-4 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.06] max-w-2xl">
            Precisão de pista homologada para a estrada.
          </h1>

          <p className="mt-3 text-base sm:text-lg text-[#C7CCD3] max-w-xl leading-relaxed">
            Motor 4.0L boxer naturalmente aspirado de 510 cv até 9.000 rpm, suspensão dianteira
            double-wishbone e aerodinâmica swan-neck em Prata GT Metálico.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExplore}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#D5001C] hover:bg-[#B80018] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Compass className="w-4 h-4" />
              Explorar o Veículo
            </button>

            <button
              type="button"
              onClick={onRequestProposal}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#F4F5F7] bg-[#12151B]/85 hover:bg-[#1B1F28] border border-white/15 rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Solicitar Proposta
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom quick-spec strip + scroll indicator */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-3">
            <div>
              <span className="block text-xs text-[#9BA1A8]">Potência Máxima</span>
              <span className="font-mono-data text-lg font-semibold text-[#F4F5F7]">510 cv</span>
            </div>
            <div>
              <span className="block text-xs text-[#9BA1A8]">Rotação Máxima</span>
              <span className="font-mono-data text-lg font-semibold text-[#F4F5F7]">9.000 rpm</span>
            </div>
            <div>
              <span className="block text-xs text-[#9BA1A8]">0 a 100 km/h (PDK)</span>
              <span className="font-mono-data text-lg font-semibold text-[#F4F5F7]">3,4 s</span>
            </div>
            <div>
              <span className="block text-xs text-[#9BA1A8]">Velocidade Máxima</span>
              <span className="font-mono-data text-lg font-semibold text-[#F4F5F7]">318 km/h</span>
            </div>
          </div>

          <a
            href="#showroom"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#9BA1A8] hover:text-[#F4F5F7] transition-colors self-start sm:self-center shrink-0"
          >
            <span>Role para explorar</span>
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}
