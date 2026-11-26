import { useEffect, useRef, useState } from 'react';
import { HERO_KEY_METRICS, SPEC_CATEGORIES } from '../data/vehicleData';

function AnimatedNumber({
  target,
  decimals = 0,
  suffix = '',
  active,
}: {
  target: number;
  decimals?: number;
  suffix?: string;
  active: boolean;
}) {
  const [display, setDisplay] = useState(target);

  useEffect(() => {
    if (!active) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplay(target);
      return;
    }

    let rafId = 0;
    const duration = 900;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(target * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setDisplay(target);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [active, target]);

  const formatted =
    decimals > 0
      ? display.toFixed(decimals).replace('.', ',')
      : Math.round(display).toLocaleString('pt-BR');

  return (
    <span className="font-mono-data">
      {formatted}
      {suffix}
    </span>
  );
}

export function TechnicalSpecs() {
  const [activeCategoryId, setActiveCategoryId] = useState(SPEC_CATEGORIES[0].id);
  const [countersStarted, setCountersStarted] = useState(false);
  const metricsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = metricsRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setCountersStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const currentCategory =
    SPEC_CATEGORIES.find((cat) => cat.id === activeCategoryId) ?? SPEC_CATEGORIES[0];

  return (
    <section
      id="ficha-tecnica"
      aria-labelledby="specs-heading"
      className="py-20 sm:py-28 bg-[#0C0E12] border-t border-white/[0.07]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#9BA1A8]">
              Dados Oficiais Verificados · Geração 992
            </p>
            <h2
              id="specs-heading"
              className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#F4F5F7]"
            >
              Ficha Técnica Completa
            </h2>
          </div>
          <p className="text-sm text-[#9BA1A8] max-w-md">
            Especificações técnicas oficiais para o Porsche 911 GT3 (992) com motor 4.0L aspirado,
            câmbio PDK de 7 marchas ou manual GT Sport de 6 marchas.
          </p>
        </div>

        {/* Animated Key Metrics Strip */}
        <div
          ref={metricsRef}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px bg-white/10 border border-white/10 rounded-sm overflow-hidden mb-12"
        >
          {HERO_KEY_METRICS.map((metric) => (
            <div key={metric.label} className="bg-[#111318] p-5 sm:p-6">
              <span className="block text-xs text-[#9BA1A8]">{metric.label}</span>
              <div className="mt-2 text-2xl sm:text-3xl font-bold text-[#F4F5F7]">
                <AnimatedNumber
                  target={metric.value}
                  decimals={metric.decimals}
                  suffix={metric.suffix}
                  active={countersStarted}
                />
              </div>
              <span className="mt-1 block text-xs text-[#7B828C]">{metric.detail}</span>
            </div>
          ))}
        </div>

        {/* Category Tabs + Specification Table */}
        <div className="bg-[#111318] border border-white/10 rounded-sm overflow-hidden">
          <div
            role="tablist"
            aria-label="Categorias da ficha técnica"
            className="flex items-center gap-2 p-3 border-b border-white/10 overflow-x-auto bg-[#0E1014]"
          >
            {SPEC_CATEGORIES.map((category) => {
              const selected = category.id === activeCategoryId;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCategoryId(category.id)}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selected
                      ? 'bg-[#D5001C] text-white'
                      : 'text-[#9BA1A8] hover:text-white hover:bg-white/[0.05]'
                  }`}
                >
                  {category.title}
                </button>
              );
            })}
          </div>

          <div role="tabpanel" className="divide-y divide-white/[0.07]">
            {currentCategory.rows.map((row) => (
              <div
                key={row.label}
                className="px-5 sm:px-8 py-4 sm:py-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-8 hover:bg-white/[0.02] transition-colors"
              >
                <span className="text-sm text-[#9BA1A8] sm:w-2/5 shrink-0">{row.label}</span>
                <div className="sm:w-3/5 sm:text-right">
                  <span className="font-mono-data text-sm sm:text-base font-medium text-[#F4F5F7]">
                    {row.value}
                  </span>
                  {row.note && (
                    <span className="block text-xs text-[#7B828C] mt-0.5">{row.note}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
