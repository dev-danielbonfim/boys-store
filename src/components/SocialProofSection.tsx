import { CheckCircle2, Star } from 'lucide-react';

const REVIEWS = [
  {
    name: 'Lucas Ferreira',
    city: 'São Bernardo do Campo · SP',
    item: 'MZ Prophecy 16 Black Cyan',
    quote:
      'Chamei 14h e antes das 16h30 o motoboy já estava no meu portão com a caixa certinha. Paguei no Pix na entrega, acabamento absurdo.',
  },
  {
    name: 'Matheus Henrique',
    city: 'Canhema, Diadema · SP',
    item: 'Conjunto Tactel Corta-Vento Royal',
    quote:
      'Já compro na loja da Santa Cruz desde 2022. Com o site ficou muito mais fácil ver o que tem no meu tamanho antes de passar lá.',
  },
  {
    name: 'Gabriel Rocha',
    city: 'Santo André · SP',
    item: 'Slide MZ Black Gold + NK High-Top',
    quote:
      'Peguei o slide dourado e o cano médio preto e vermelho. Precisei trocar o tênis do 41 pro 42 e resolveram no mesmo dia sem enrolação.',
  },
];

export function SocialProofSection() {
  return (
    <section id="avaliacoes" className="border-t border-white/10 bg-[#070709] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 border-b border-white/10 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="font-display text-4xl leading-[0.94] font-extrabold uppercase text-[#FFFFFF] sm:text-6xl">
              Quem já veste Boys Store
            </h2>
            <p className="mt-3 max-w-xl text-base text-[#B4B4BC]">
              Confiança construída no balcão e nas entregas do ABC Paulista desde 2021.
            </p>
          </div>

          <div className="flex items-center gap-4 border border-white/12 bg-[#101014] px-5 py-3.5">
            <div className="flex items-center gap-1 text-[#FACC15]" aria-label="Avaliação 5 de 5">
              {[0, 1, 2, 3, 4].map((star) => (
                <Star key={star} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <div className="border-l border-white/12 pl-4">
              <span className="block font-mono text-lg font-bold text-[#FFFFFF] tabular-nums">
                4.9 / 5.0
              </span>
              <span className="block text-[11px] text-[#A1A1AA]">
                Baseado em entregas reais
              </span>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {REVIEWS.map((review) => (
            <blockquote
              key={review.name}
              className="flex flex-col justify-between border-l-2 border-white/15 pl-6"
            >
              <p className="text-base leading-relaxed text-[#E4E4E7]">
                &ldquo;{review.quote}&rdquo;
              </p>

              <footer className="mt-6">
                <div className="flex items-center gap-2 text-sm font-bold text-[#FFFFFF]">
                  <span>{review.name}</span>
                  <CheckCircle2 className="h-4 w-4 text-[#E11D2E]" strokeWidth={2} />
                </div>
                <p className="mt-0.5 text-xs text-[#A1A1AA]">{review.city}</p>
                <p className="mt-2 font-mono text-[11px] text-[#D4D4D8]">
                  Comprou: {review.item}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
