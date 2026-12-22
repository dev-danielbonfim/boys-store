import { useState } from 'react';
import { Menu, MessageCircle, Search, ShoppingBag, X } from 'lucide-react';
import { buildWhatsAppUrl, LOGO_URL } from '../data/products';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onFocusSearch: () => void;
}

const NAV_LINKS = [
  { href: '#destaque-mz', label: 'Linha MZ' },
  { href: '#catalogo', label: 'Catálogo' },
  { href: '#kit-completo', label: 'Conjuntos & Kits' },
  { href: '#avaliacoes', label: 'Clientes' },
  { href: '#loja-fisica', label: 'Loja Física' },
];

export function Navbar({ cartCount, onOpenCart, onFocusSearch }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 sm:top-4 sm:left-4 sm:right-4">
      <div className="mx-auto max-w-7xl border-b border-white/12 bg-[#070709]/95 backdrop-blur-md sm:border">
        <div className="flex h-16 items-center justify-between gap-2 px-3.5 sm:h-[72px] sm:px-6">
          <a
            href="#topo"
            className="flex min-w-0 items-center gap-2.5 text-[#F7F7F5] transition-opacity duration-200 hover:opacity-90 sm:gap-3.5 cursor-pointer"
            aria-label="Boys Store — Página Inicial"
          >
            <img
              src={LOGO_URL}
              alt="Brasão oficial Boys Store"
              className="h-10 w-10 shrink-0 object-contain sm:h-12 sm:w-12"
            />
            <div className="flex min-w-0 flex-col leading-none">
              <span className="truncate font-display text-xl font-extrabold tracking-tight uppercase sm:text-2xl">
                BOYS STORE
              </span>
              <span className="mt-0.5 hidden font-mono text-[10px] tracking-[0.14em] text-[#A1A1AA] uppercase sm:block">
                CANHEMA · DESDE 2021
              </span>
            </div>
          </a>

          <nav aria-label="Navegação principal" className="hidden items-center gap-6 lg:flex xl:gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap text-sm font-medium text-[#D4D4D8] transition-colors duration-200 hover:text-[#FFFFFF] cursor-pointer"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onFocusSearch();
              }}
              aria-label="Buscar produtos no catálogo"
              className="touch-target flex h-11 w-11 items-center justify-center border border-white/12 text-[#D4D4D8] transition-colors duration-200 hover:border-white/40 hover:text-[#FFFFFF] cursor-pointer"
            >
              <Search className="h-4 w-4" strokeWidth={1.75} />
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCart();
              }}
              aria-label={`Abrir sacola com ${cartCount} itens`}
              className="touch-target flex h-11 items-center gap-2 bg-[#FFFFFF] px-3 text-sm font-bold text-[#070709] transition-colors duration-200 hover:bg-[#E4E4E7] sm:px-4 cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4 shrink-0" strokeWidth={2} />
              <span className="hidden sm:inline">Sacola</span>
              <span className="font-mono text-xs font-bold tabular-nums">({cartCount})</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={mobileOpen}
              className="touch-target flex h-11 w-11 items-center justify-center border border-white/12 text-[#F7F7F5] lg:hidden cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" strokeWidth={1.75} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.75} />
              )}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            aria-label="Menu móvel"
            className="border-t border-white/10 bg-[#070709] px-4 pt-2 pb-5 lg:hidden"
          >
            <div className="flex flex-col divide-y divide-white/8">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[48px] items-center text-base font-medium text-[#E4E4E7] transition-colors hover:text-[#FFFFFF]"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <a
              href={buildWhatsAppUrl('Salve Boys Store! Vim pelo site oficial no celular.')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-4 flex h-12 w-full items-center justify-center gap-2 bg-[#E11D2E] text-sm font-bold tracking-wide text-[#FFFFFF] uppercase"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={2} />
              <span>Chamar no WhatsApp</span>
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
