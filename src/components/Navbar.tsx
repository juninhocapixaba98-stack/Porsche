import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onRequestProposal: () => void;
}

const NAV_LINKS = [
  { href: '#showroom', label: 'Showroom' },
  { href: '#interior', label: 'Interior' },
  { href: '#engenharia', label: 'Engenharia' },
  { href: '#ficha-tecnica', label: 'Ficha Técnica' },
  { href: '#galeria', label: 'Galeria' },
];

export function Navbar({ onRequestProposal }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-40 h-16 bg-[#090A0C]/85 backdrop-blur-md border-b border-white/[0.08]">
      <div className="max-w-[1440px] mx-auto h-full px-4 sm:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Single clean wordmark */}
        <a
          href="#hero"
          className="font-display text-xl sm:text-2xl font-bold tracking-[0.06em] uppercase text-[#F4F5F7] whitespace-nowrap shrink-0 hover:text-white transition-colors"
        >
          Porsche 911 GT3
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#9BA1A8]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#F4F5F7] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#D5001C]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onRequestProposal}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#D5001C] hover:bg-[#B80018] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Solicitar Proposta
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#F4F5F7] border border-white/10 rounded-sm hover:bg-white/5 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[#0E1014] border-b border-white/10 px-4 py-4 flex flex-col gap-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="py-2.5 px-2 text-base font-medium text-[#F4F5F7] hover:text-[#D5001C] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onRequestProposal();
            }}
            className="mt-2 w-full py-3 px-4 text-sm font-semibold text-white bg-[#D5001C] hover:bg-[#B80018] rounded-sm transition-colors cursor-pointer"
          >
            Solicitar Proposta
          </button>
        </div>
      )}
    </header>
  );
}
