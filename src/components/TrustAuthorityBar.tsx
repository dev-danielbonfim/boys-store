const MANIFESTO_ITEMS = [
  {
    headline: 'CANHEMA · 1234',
    body: 'Rua Santa Cruz, Diadema. Loja física aberta desde 2021 para provar no pé.',
  },
  {
    headline: 'HOJE NO ABC',
    body: 'Motoboy express em até 3h com maquininha ou Pix direto na entrega.',
  },
  {
    headline: 'TROCA 7 DIAS',
    body: 'Não serviu a numeração? Trocamos direto no balcão ou por envio.',
  },
  {
    headline: 'TODO O BRASIL',
    body: 'Despacho em até 24h úteis com caixa reforçada e rastreio no WhatsApp.',
  },
];

export function TrustAuthorityBar() {
  return (
    <section
      aria-label="Diferenciais Boys Store"
      className="border-b border-white/10 bg-[#070709]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 divide-y divide-white/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
          {MANIFESTO_ITEMS.map((item, idx) => (
            <div
              key={item.headline}
              className={`min-w-0 py-6 sm:px-6 sm:py-8 ${
                idx === 0 ? 'sm:pl-0' : ''
              } ${
                idx > 0 ? 'lg:border-l lg:border-white/10' : ''
              } ${
                idx >= 2 ? 'sm:border-t sm:border-white/10 lg:border-t-0' : ''
              } ${
                idx % 2 === 1 ? 'sm:border-l sm:border-white/10' : ''
              }`}
            >
              <h2 className="font-display text-2xl font-extrabold tracking-tight uppercase text-[#FFFFFF] sm:text-[1.75rem]">
                {item.headline}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
