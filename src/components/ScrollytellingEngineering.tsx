import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ENGINEERING_CHAPTERS } from '../data/vehicleData';
import { SafeMedia } from './SafeMedia';

gsap.registerPlugin(ScrollTrigger);

export function ScrollytellingEngineering() {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const chapters = gsap.utils.toArray<HTMLElement>('.scrolly-chapter');

      chapters.forEach((chapter) => {
        const textBlock = chapter.querySelector('.scrolly-text');
        const mediaImg = chapter.querySelector('.scrolly-media-inner');

        if (textBlock) {
          gsap.fromTo(
            textBlock,
            { opacity: 0.25, y: 28 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: chapter,
                start: 'top 80%',
                end: 'top 42%',
                scrub: false,
                once: true,
              },
            },
          );
        }

        if (mediaImg) {
          gsap.fromTo(
            mediaImg,
            { scale: 1.09, y: -16 },
            {
              scale: 1,
              y: 16,
              ease: 'none',
              scrollTrigger: {
                trigger: chapter,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            },
          );
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="engenharia"
      ref={containerRef}
      aria-labelledby="engineering-heading"
      className="py-20 sm:py-28 bg-[#090A0C] border-t border-white/[0.07]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="max-w-3xl mb-16">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#9BA1A8]">
            Engenharia Aplicada
          </p>
          <h2
            id="engineering-heading"
            className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#F4F5F7]"
          >
            Do Circuito à Estrada em Quatro Capítulos
          </h2>
        </div>

        <div className="space-y-20 sm:space-y-28">
          {ENGINEERING_CHAPTERS.map((item, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <article
                key={item.id}
                className="scrolly-chapter grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch"
              >
                <div
                  className={`scrolly-text lg:col-span-5 flex flex-col justify-center ${
                    reversed ? 'lg:order-2' : ''
                  }`}
                >
                  <span className="text-xs font-medium text-[#D5001C] tracking-wide">
                    {item.chapter}
                  </span>
                  <h3 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-[#F4F5F7] leading-tight">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-base text-[#B6BCC4] leading-relaxed">
                    {item.body}
                  </p>

                  <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 gap-6">
                    {item.metrics.map((metric) => (
                      <div key={metric.label}>
                        <span className="block text-xs text-[#9BA1A8]">{metric.label}</span>
                        <span className="mt-1 block font-mono-data text-lg font-semibold text-[#F4F5F7]">
                          {metric.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  className={`lg:col-span-7 relative aspect-[16/10] lg:aspect-[16/9] overflow-hidden rounded-sm border border-white/10 bg-[#111318] ${
                    reversed ? 'lg:order-1' : ''
                  }`}
                >
                  <div className="scrolly-media-inner w-full h-full will-change-transform">
                    <SafeMedia
                      src={item.image}
                      alt={item.alt}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
