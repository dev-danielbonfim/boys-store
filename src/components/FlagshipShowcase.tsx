import { useState } from 'react';
import { Check, ShoppingBag } from 'lucide-react';
import { formatBRL, Product } from '../data/products';

interface FlagshipShowcaseProps {
  products: Product[];
  onAddToCart: (product: Product, size: string) => void;
  onSelectProduct: (product: Product) => void;
}

export function FlagshipShowcase({
  products,
  onAddToCart,
  onSelectProduct,
}: FlagshipShowcaseProps) {
  const flagshipItems = products.filter((p) => p.featured);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProduct = flagshipItems[activeIndex] ?? products[0];
  const [selectedSize, setSelectedSize] = useState(activeProduct.sizes[2] ?? activeProduct.sizes[0]);
  const [justAdded, setJustAdded] = useState(false);

  const handleModelSwitch = (idx: number) => {
    setActiveIndex(idx);
    const next = flagshipItems[idx];
    if (next) {
      setSelectedSize(next.sizes[2] ?? next.sizes[0]);
    }
    setJustAdded(false);
  };

  const handleAdd = () => {
    onAddToCart(activeProduct, selectedSize);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <section id="destaque-mz" className="bg-[#070709] py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 lg:hidden">
          <h2 className="fluid-section-title font-display font-extrabold uppercase text-[#FFFFFF]">
            Linha MZ Prophecy.
            <br />
            Nosso carro-chefe.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#B4B4BC]">
            Escolha a versão, selecione sua numeração e feche sem fila no atendimento.
          </p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* On mobile/tablet, show live product preview FIRST so model switches are immediately visible */}
          <div className="order-1 min-w-0 lg:order-2 lg:col-span-7">
            <div className="overflow-hidden border border-white/10 bg-[#101014]">
              <img
                src={activeProduct.image}
                alt={activeProduct.name}
                className="aspect-[4/3] w-full object-cover object-center transition-all duration-500"
              />
              <div className="grid grid-cols-2 gap-4 border-t border-white/10 p-4 sm:grid-cols-3 sm:p-6">
                <div>
                  <span className="block text-xs text-[#A1A1AA]">À vista no Pix (5% off)</span>
                  <span className="mt-1 block font-mono text-base font-bold text-[#FFFFFF] tabular-nums sm:text-lg">
                    {formatBRL(activeProduct.price * 0.95)}
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-[#A1A1AA]">Cartão sem juros</span>
                  <span className="mt-1 block font-mono text-base font-bold text-[#FFFFFF] tabular-nums sm:text-lg">
                    6x {formatBRL(activeProduct.price / 6)}
                  </span>
                </div>
                <div className="col-span-2 border-t border-white/10 pt-3 sm:col-span-1 sm:border-t-0 sm:pt-0">
                  <span className="block text-xs text-[#A1A1AA]">Disponibilidade</span>
                  <span className="mt-1 block text-sm font-semibold text-[#FFFFFF]">
                    Pronta entrega · Canhema
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="order-2 min-w-0 lg:order-1 lg:col-span-5">
            <div className="hidden lg:block">
              <h2 className="fluid-section-title font-display font-extrabold uppercase text-[#FFFFFF]">
                Linha MZ Prophecy.
                <br />
                Nosso carro-chefe.
              </h2>

              <p className="mt-5 max-w-md text-base leading-relaxed text-[#B4B4BC]">
                Os modelos mais procurados da loja reunidos com estoque atualizado em tempo real.
                Escolha a versão, selecione sua numeração e feche sem fila no atendimento.
              </p>
            </div>

            <div className="flex flex-col gap-2 lg:mt-8" role="tablist" aria-label="Modelos Linha MZ">
              {flagshipItems.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleModelSwitch(idx)}
                    className={`touch-target flex items-center justify-between gap-3 border px-4 py-3.5 text-left transition-colors duration-200 cursor-pointer ${
                      isSelected
                        ? 'border-[#FFFFFF] bg-[#16161C] text-[#FFFFFF]'
                        : 'border-white/10 bg-transparent text-[#A1A1AA] hover:border-white/25 hover:text-[#FFFFFF]'
                    }`}
                  >
                    <div className="min-w-0">
                      <span className="block truncate text-sm font-bold">{item.shortName}</span>
                      <span className="mt-0.5 block truncate text-xs text-[#A1A1AA]">
                        {item.colorway}
                      </span>
                    </div>
                    <span className="shrink-0 font-mono text-sm font-bold tabular-nums">
                      {formatBRL(item.price)}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-7 border-t border-white/10 pt-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-[#D4D4D8]">Selecione o tamanho</span>
                <span className="font-mono text-xs text-[#A1A1AA]">{activeProduct.sku}</span>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {activeProduct.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`touch-target h-11 min-w-[46px] border font-mono text-sm font-semibold transition-colors duration-150 cursor-pointer ${
                      selectedSize === size
                        ? 'border-[#FFFFFF] bg-[#FFFFFF] text-[#070709]'
                        : 'border-white/15 bg-transparent text-[#D4D4D8] hover:border-white/40'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={handleAdd}
                  className="touch-target inline-flex h-12 w-full flex-1 items-center justify-center gap-2 bg-[#E11D2E] px-6 text-sm font-bold tracking-wide text-[#FFFFFF] uppercase transition-colors duration-200 hover:bg-[#BE1222] cursor-pointer"
                >
                  {justAdded ? (
                    <>
                      <Check className="h-4 w-4" strokeWidth={2.2} />
                      <span>Adicionado à sacola</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-4 w-4" strokeWidth={2} />
                      <span>Adicionar {activeProduct.shortName}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => onSelectProduct(activeProduct)}
                  className="touch-target h-12 w-full border border-white/20 px-5 text-sm font-semibold text-[#FFFFFF] transition-colors duration-200 hover:border-white/50 sm:w-auto cursor-pointer"
                >
                  Detalhes
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
