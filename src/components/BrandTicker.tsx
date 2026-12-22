const TICKER_ITEMS = [
  'DESDE 2021 NO CANHEMA, DIADEMA',
  'LINHA MZ PROPHECY A PRONTA ENTREGA',
  'MOTOBOY EXPRESS NO ABC PAULISTA',
  'ENVIO VIA CORREIOS PARA TODO O BRASIL',
  '5% DE DESCONTO NO PIX',
  'LOJA FÍSICA · RUA SANTA CRUZ, 1234',
];

export function BrandTicker() {
  return (
    <div
      aria-label="Diferenciais Boys Store"
      className="overflow-hidden border-y border-white/10 bg-[#121215] py-3.5"
    >
      <div className="animate-ticker">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center">
            {TICKER_ITEMS.map((item) => (
              <div key={`${dup}-${item}`} className="flex items-center">
                <span className="px-6 text-xs font-semibold tracking-[0.14em] text-[#D4D4D8] uppercase">
                  {item}
                </span>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 bg-[#E11D2E]"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
