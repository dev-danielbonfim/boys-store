import { Instagram, MapPin, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, INSTAGRAM_URL, LOGO_URL, STORE_ADDRESS } from '../data/products';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#070709] pt-16 pb-10 text-[#A1A1AA]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-4 text-[#FFFFFF]">
              <img
                src={LOGO_URL}
                alt="Logo oficial Boys Store"
                className="h-16 w-16 object-contain"
              />
              <div>
                <span className="block font-display text-3xl font-extrabold uppercase leading-none">
                  BOYS STORE
                </span>
                <span className="mt-1 block font-mono text-[11px] tracking-wider text-[#A1A1AA] uppercase">
                  Multimarcas & Sneakers · Desde 2021
                </span>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#A1A1AA]">
              Casa oficial da Boys Store na internet: catálogo atualizado, estoque organizado e
              venda direta sem depender de algoritmos ou instabilidades de redes sociais.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-bold text-[#FFFFFF]">Navegação</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#destaque-mz" className="hover:text-[#FFFFFF] transition-colors">
                  Linha MZ Prophecy
                </a>
              </li>
              <li>
                <a href="#catalogo" className="hover:text-[#FFFFFF] transition-colors">
                  Catálogo completo
                </a>
              </li>
              <li>
                <a href="#kit-completo" className="hover:text-[#FFFFFF] transition-colors">
                  Conjuntos & Kits
                </a>
              </li>
              <li>
                <a href="#avaliacoes" className="hover:text-[#FFFFFF] transition-colors">
                  Avaliações de clientes
                </a>
              </li>
              <li>
                <a href="#entrega" className="hover:text-[#FFFFFF] transition-colors">
                  Frete e entregas
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-sm font-bold text-[#FFFFFF]">Contato e loja física</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E11D2E]" strokeWidth={1.75} />
                <span>{STORE_ADDRESS}</span>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl('Salve Boys Store! Vim pelo site oficial.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-[#FFFFFF] transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-[#E11D2E]" strokeWidth={1.75} />
                  <span className="font-mono">(11) 99359-0467</span>
                </a>
              </li>
              <li>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-[#FFFFFF] transition-colors"
                >
                  <Instagram className="h-4 w-4 text-[#E11D2E]" strokeWidth={1.75} />
                  <span>@boysstore_reserva</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-[#71717A] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Boys Store — Canhema, Diadema/SP. Todos os direitos reservados.</p>
          <p>Protótipo comercial interativo · Pagamento e frete simulados para apresentação.</p>
        </div>
      </div>
    </footer>
  );
}
