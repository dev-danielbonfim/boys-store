import { FormEvent, useState } from 'react';
import { Check } from 'lucide-react';

export function VipDropSection() {
  const [phone, setPhone] = useState('');
  const [sizePref, setSizePref] = useState('41');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (phone.trim().length < 8) return;
    setSubmitted(true);
  };

  return (
    <section className="border-t border-white/10 bg-[#E11D2E] py-16 text-[#F7F7F5] sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="font-display text-4xl leading-[0.94] font-extrabold uppercase sm:text-5xl">
              Canal oficial Boys Store.
              <br />
              Sem depender de algoritmo.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/90">
              Mesmo quando uma rede social oscila ou derruba contas, nossa casa oficial continua
              no ar. Entre na lista VIP para receber reposição da linha MZ e promoções direto no
              seu WhatsApp antes de esgotar.
            </p>
          </div>

          <div className="lg:col-span-6">
            {submitted ? (
              <div className="border border-white/30 bg-[#09090B] p-6 text-[#F7F7F5]">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center bg-[#E11D2E]">
                    <Check className="h-5 w-5" strokeWidth={2.2} />
                  </span>
                  <div>
                    <p className="text-base font-semibold">Cadastro confirmado na lista VIP</p>
                    <p className="text-sm text-[#A1A1AA]">
                      Você receberá os próximos drops na numeração {sizePref} direto no número{' '}
                      <span className="font-mono text-[#F7F7F5]">{phone}</span>.
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-3 sm:flex-row sm:items-end"
              >
                <div className="flex-1">
                  <label htmlFor="vip-whatsapp" className="block text-xs font-semibold text-white">
                    Seu WhatsApp com DDD
                  </label>
                  <input
                    id="vip-whatsapp"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(11) 99999-9999"
                    className="mt-1.5 h-12 w-full border border-white/30 bg-[#070709] px-4 font-mono text-base text-[#FFFFFF] placeholder:text-[#71717A] focus:border-white focus:outline-none sm:text-sm"
                  />
                </div>

                <div className="sm:w-28">
                  <label htmlFor="vip-size" className="block text-xs font-semibold text-white">
                    Numeração
                  </label>
                  <select
                    id="vip-size"
                    value={sizePref}
                    onChange={(e) => setSizePref(e.target.value)}
                    className="mt-1.5 h-12 w-full border border-white/30 bg-[#070709] px-3 font-mono text-base text-[#FFFFFF] focus:border-white focus:outline-none sm:text-sm cursor-pointer"
                  >
                    {['38', '39', '40', '41', '42', '43', '44'].map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  className="h-12 bg-[#09090B] px-6 text-sm font-semibold text-[#F7F7F5] transition-colors duration-200 hover:bg-[#1E1E24] cursor-pointer"
                >
                  Entrar na lista
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
