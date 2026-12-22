import { FormEvent, useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface ShippingResult {
  region: string;
  options: { label: string; eta: string; price: string }[];
}

export function DeliverySection() {
  const [cep, setCep] = useState('');
  const [result, setResult] = useState<ShippingResult | null>(null);
  const [error, setError] = useState('');

  const handleCalculate = (e: FormEvent) => {
    e.preventDefault();
    const digits = cep.replace(/\D/g, '');
    if (digits.length !== 8) {
      setError('Digite um CEP válido com 8 números (ex: 09941-000).');
      setResult(null);
      return;
    }

    setError('');
    const prefix = digits.slice(0, 2);

    if (prefix === '09') {
      setResult({
        region: 'ABC Paulista (Diadema, SBC, Santo André e São Caetano)',
        options: [
          { label: 'Motoboy Express Boys Store', eta: 'Entrega hoje (até 3h)', price: 'R$ 15,00' },
          { label: 'Retirada na loja — Canhema', eta: 'Pronto em 30 min', price: 'Grátis' },
        ],
      });
    } else if (prefix === '01' || prefix === '02' || prefix === '03' || prefix === '04' || prefix === '05' || prefix === '08') {
      setResult({
        region: 'São Paulo Capital e Região Metropolitana',
        options: [
          { label: 'Motoboy Agendado SP', eta: 'Hoje ou próximo dia útil', price: 'R$ 24,00' },
          { label: 'SEDEX Correios', eta: '1 a 2 dias úteis', price: 'R$ 19,90' },
        ],
      });
    } else {
      setResult({
        region: 'Envio Nacional via Correios',
        options: [
          { label: 'SEDEX Expresso', eta: '2 a 4 dias úteis', price: 'R$ 32,00' },
          { label: 'PAC Rastreado', eta: '5 a 8 dias úteis', price: 'R$ 22,00' },
        ],
      });
    }
  };

  return (
    <section id="entrega" className="border-t border-white/10 bg-[#070709] py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="fluid-section-title font-display font-extrabold uppercase text-[#FFFFFF]">
            Do Canhema para o ABC hoje.
            <br />
            E para todo o Brasil.
          </h2>
          <p className="mt-4 text-base text-[#B4B4BC]">
            Você escolhe como quer receber: retira provando na loja física, recebe em casa hoje
            pelo motoboy ou acompanha o rastreio pelos Correios.
          </p>
        </div>

        <div className="mt-14 grid gap-10 border-t border-white/10 pt-10 md:grid-cols-3">
          <div>
            <h3 className="text-lg font-semibold text-[#F7F7F5]">Motoboy Express no ABC</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
              Pedidos confirmados até as 17h saem no mesmo dia para Diadema, São Bernardo, Santo
              André e São Caetano. Opção de pagar na entrega ou antecipado no Pix.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-[#F7F7F5]">Retirada na Loja Física</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
              Reserve sua numeração pelo site para não perder o par e passe na Rua Santa Cruz,
              1234 — Canhema para provar e retirar sem custo de frete.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-[#F7F7F5]">Correios para Todo o Brasil</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
              Despacho em até 24h úteis com caixa protegida e código de rastreio enviado direto
              no seu WhatsApp assim que o pacote entra na agência.
            </p>
          </div>
        </div>

        <div className="mt-14 border border-white/12 bg-[#121215] p-6 sm:p-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-5">
              <h3 className="text-lg font-semibold text-[#F7F7F5]">Simule prazo e frete</h3>
              <p className="mt-1 text-sm text-[#A1A1AA]">
                Informe seu CEP para consultar motoboy express ou Correios (simulação demonstrativa).
              </p>
            </div>

            <form onSubmit={handleCalculate} className="min-w-0 lg:col-span-7">
              <div className="flex flex-col gap-3 sm:flex-row">
                <label htmlFor="cep-input" className="sr-only">
                  CEP para entrega
                </label>
                <input
                  id="cep-input"
                  type="text"
                  inputMode="numeric"
                  maxLength={9}
                  value={cep}
                  onChange={(e) => setCep(e.target.value)}
                  placeholder="Ex: 09941-000"
                  className="h-12 flex-1 border border-white/15 bg-[#070709] px-4 font-mono text-base text-[#FFFFFF] placeholder:text-[#71717A] focus:border-[#FFFFFF] focus:outline-none sm:text-sm"
                />
                <button
                  type="submit"
                  className="touch-target inline-flex h-12 w-full items-center justify-center gap-2 bg-[#FFFFFF] px-6 text-sm font-bold text-[#070709] transition-colors duration-200 hover:bg-[#E4E4E7] sm:w-auto cursor-pointer"
                >
                  <span>Calcular frete</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={2} />
                </button>
              </div>

              {error && <p className="mt-3 text-sm text-[#F87171]">{error}</p>}

              {result && (
                <div className="mt-4 border-t border-white/10 pt-4">
                  <p className="text-xs font-medium text-[#A1A1AA]">{result.region}</p>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {result.options.map((opt) => (
                      <div
                        key={opt.label}
                        className="flex items-center justify-between border border-white/10 bg-[#09090B] px-4 py-3"
                      >
                        <div>
                          <p className="text-sm font-semibold text-[#F7F7F5]">{opt.label}</p>
                          <p className="text-xs text-[#A1A1AA]">{opt.eta}</p>
                        </div>
                        <span className="font-mono text-sm font-semibold text-[#F7F7F5] tabular-nums">
                          {opt.price}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
