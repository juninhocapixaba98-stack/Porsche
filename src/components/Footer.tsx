import { VEHICLE_IDENTITY } from '../data/vehicleData';

export function Footer() {
  return (
    <footer className="bg-[#090A0C] border-t border-white/[0.08] py-12">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6 text-xs text-[#9BA1A8]">
        <div>
          <span className="font-display text-lg font-bold tracking-[0.06em] uppercase text-[#F4F5F7]">
            {VEHICLE_IDENTITY.brand} {VEHICLE_IDENTITY.model}
          </span>
          <p className="mt-1 text-[#7B828C]">
            Showroom digital demonstrativo · Geração {VEHICLE_IDENTITY.generation} · {VEHICLE_IDENTITY.year} ·{' '}
            {VEHICLE_IDENTITY.colorName}
          </p>
        </div>

        <nav aria-label="Links do rodapé" className="flex flex-wrap items-center gap-6">
          <a href="#hero" className="hover:text-[#F4F5F7] transition-colors">
            Início
          </a>
          <a href="#showroom" className="hover:text-[#F4F5F7] transition-colors">
            Showroom
          </a>
          <a href="#interior" className="hover:text-[#F4F5F7] transition-colors">
            Interior
          </a>
          <a href="#engenharia" className="hover:text-[#F4F5F7] transition-colors">
            Engenharia
          </a>
          <a href="#ficha-tecnica" className="hover:text-[#F4F5F7] transition-colors">
            Ficha Técnica
          </a>
          <a href="#galeria" className="hover:text-[#F4F5F7] transition-colors">
            Galeria
          </a>
          <a href="#contato" className="hover:text-[#F4F5F7] transition-colors">
            Proposta
          </a>
        </nav>
      </div>
    </footer>
  );
}
