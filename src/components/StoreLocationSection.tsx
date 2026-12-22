import { Clock, ExternalLink, MapPin, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, STORE_ADDRESS } from '../data/products';

export function StoreLocationSection() {
  const mapsUrl =
    'https://www.google.com/maps/search/?api=1&query=Rua+Santa+Cruz+1234+Canhema+Diadema+SP';
  const whatsappUrl = buildWhatsAppUrl(
    'Salve Boys Store! Quero confirmar o horário de hoje para passar na loja do Canhema.'
  );

  return (
    <section id="loja-fisica" className="border-t border-white/10 bg-[#0B0B0F] py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex min-w-0 flex-col justify-between lg:col-span-5">
            <div>
              <h2 className="fluid-section-title font-display font-extrabold uppercase text-[#FFFFFF]">
                Venha provar
                <br />
                no Canhema.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#B4B4BC]">
                Nossa loja física em Diadema está de portas abertas desde 2021. Passe para
                conferir o caimento das peças, experimentar a numeração certa e ver os lançamentos
                antes de irem para os stories.
              </p>

              <div className="mt-8 space-y-5 border-t border-white/10 pt-6 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E11D2E]" strokeWidth={2} />
                  <div className="min-w-0">
                    <p className="font-semibold text-[#FFFFFF]">Endereço oficial</p>
                    <p className="mt-0.5 text-[#A1A1AA]">{STORE_ADDRESS}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#E11D2E]" strokeWidth={2} />
                  <div className="min-w-0">
                    <p className="font-semibold text-[#FFFFFF]">Horário de atendimento</p>
                    <p className="mt-0.5 text-[#A1A1AA]">
                      Segunda a Sábado · 10h às 20h
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="touch-target inline-flex h-12 w-full items-center justify-center gap-2 bg-[#FFFFFF] px-6 text-sm font-bold text-[#070709] transition-colors duration-200 hover:bg-[#E4E4E7] sm:w-auto cursor-pointer"
              >
                <span>Traçar rota no Maps</span>
                <ExternalLink className="h-4 w-4" strokeWidth={2} />
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="touch-target inline-flex h-12 w-full items-center justify-center gap-2 border border-white/20 px-6 text-sm font-semibold text-[#FFFFFF] transition-colors duration-200 hover:border-white/50 sm:w-auto cursor-pointer"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
                <span>WhatsApp da loja</span>
              </a>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <div className="relative h-[320px] w-full overflow-hidden border border-white/12 bg-[#121215] sm:h-[400px] lg:h-full lg:min-h-[430px]">
              <iframe
                title="Mapa da loja física Boys Store — Rua Santa Cruz 1234, Canhema, Diadema"
                src="https://www.google.com/maps?q=Rua+Santa+Cruz+1234,+Canhema,+Diadema,+SP&z=16&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full border-0 grayscale contrast-125 invert-[0.9] hue-rotate-180"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
