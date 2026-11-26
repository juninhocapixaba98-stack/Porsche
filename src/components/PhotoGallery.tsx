import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X, ZoomIn, ZoomOut } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem } from '../data/vehicleData';
import { SafeMedia } from './SafeMedia';

type FilterType = 'all' | 'exterior' | 'interior' | 'detalhes';

const FILTERS: { id: FilterType; label: string }[] = [
  { id: 'all', label: 'Todas' },
  { id: 'exterior', label: 'Exterior' },
  { id: 'interior', label: 'Interior' },
  { id: 'detalhes', label: 'Detalhes' },
];

export function PhotoGallery() {
  const [filter, setFilter] = useState<FilterType>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [lightboxZoomed, setLightboxZoomed] = useState(false);

  const filteredItems: GalleryItem[] =
    filter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  const activeItem = lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
        setLightboxZoomed(false);
      } else if (e.key === 'ArrowRight') {
        setLightboxZoomed(false);
        setLightboxIndex((prev) =>
          prev !== null ? (prev + 1) % filteredItems.length : null,
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxZoomed(false);
        setLightboxIndex((prev) =>
          prev !== null
            ? (prev - 1 + filteredItems.length) % filteredItems.length
            : null,
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, filteredItems.length]);

  const openLightbox = (index: number) => {
    setLightboxZoomed(false);
    setLightboxIndex(index);
  };

  return (
    <section
      id="galeria"
      aria-labelledby="gallery-heading"
      className="py-20 sm:py-28 bg-[#090A0C] border-t border-white/[0.07]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#9BA1A8]">
              Acervo de Estúdio
            </p>
            <h2
              id="gallery-heading"
              className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#F4F5F7]"
            >
              Galeria Fotográfica
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filtrar fotografias"
            className="inline-flex items-center p-1 bg-[#12141A] border border-white/10 rounded-sm self-start"
          >
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  setFilter(f.id);
                  setLightboxIndex(null);
                }}
                className={`px-4 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === f.id
                    ? 'bg-[#D5001C] text-white'
                    : 'text-[#9BA1A8] hover:text-white'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetric editorial gallery grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {filteredItems.map((item, idx) => {
            const isWide = idx === 0 || idx === 5;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => openLightbox(idx)}
                className={`group relative text-left overflow-hidden rounded-sm border border-white/10 bg-[#111318] cursor-pointer focus-visible:ring-2 focus-visible:ring-[#D5001C] ${
                  isWide ? 'md:col-span-2 aspect-[16/9]' : 'aspect-[4/3]'
                }`}
              >
                <SafeMedia
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090A0C]/90 via-[#090A0C]/20 to-transparent" />

                <div className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-sm bg-[#090A0C]/75 border border-white/15 text-[#F4F5F7] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" />
                </div>

                <div className="absolute bottom-0 inset-x-0 p-5">
                  <span className="text-xs text-[#C7CCD3]">{item.categoryLabel}</span>
                  <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-white">
                    {item.title}
                  </h3>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-[#07080A]/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
        >
          <div className="flex items-center justify-between gap-4">
            <div>
              <span className="text-xs text-[#9BA1A8]">
                {activeItem.categoryLabel} · {lightboxIndex + 1} / {filteredItems.length}
              </span>
              <h3 className="font-display text-2xl font-bold text-[#F4F5F7]">
                {activeItem.title}
              </h3>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setLightboxZoomed((prev) => !prev)}
                aria-label={lightboxZoomed ? 'Reduzir ampliação' : 'Ampliar fotografia'}
                className="w-11 h-11 flex items-center justify-center bg-[#14171D] hover:bg-[#1E222B] text-white border border-white/15 rounded-sm cursor-pointer"
              >
                {lightboxZoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={() => {
                  setLightboxIndex(null);
                  setLightboxZoomed(false);
                }}
                aria-label="Fechar galeria em tela cheia"
                className="w-11 h-11 flex items-center justify-center bg-[#14171D] hover:bg-[#D5001C] text-white border border-white/15 rounded-sm cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="relative flex-1 my-4 flex items-center justify-center overflow-hidden">
            <button
              type="button"
              onClick={() => {
                setLightboxZoomed(false);
                setLightboxIndex(
                  (lightboxIndex - 1 + filteredItems.length) % filteredItems.length,
                );
              }}
              aria-label="Fotografia anterior"
              className="absolute left-2 sm:left-4 z-20 w-11 h-11 flex items-center justify-center bg-[#090A0C]/80 hover:bg-[#D5001C] text-white border border-white/15 rounded-sm cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="w-full h-full max-w-6xl max-h-[75vh] overflow-hidden flex items-center justify-center">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                referrerPolicy="no-referrer"
                onClick={() => setLightboxZoomed((prev) => !prev)}
                className={`max-h-[75vh] w-auto object-contain transition-transform duration-300 cursor-zoom-in ${
                  lightboxZoomed ? 'scale-150 cursor-zoom-out' : 'scale-100'
                }`}
              />
            </div>

            <button
              type="button"
              onClick={() => {
                setLightboxZoomed(false);
                setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
              }}
              aria-label="Próxima fotografia"
              className="absolute right-2 sm:right-4 z-20 w-11 h-11 flex items-center justify-center bg-[#090A0C]/80 hover:bg-[#D5001C] text-white border border-white/15 rounded-sm cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <p className="text-center text-sm text-[#C7CCD3] max-w-2xl mx-auto">
            {activeItem.caption}
          </p>
        </div>
      )}
    </section>
  );
}
