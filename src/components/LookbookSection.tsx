import { useState } from 'react';
import { Check, ShoppingBag } from 'lucide-react';
import { formatBRL, Product } from '../data/products';

interface LookbookSectionProps {
  products: Product[];
  onAddBundle: (items: { product: Product; size: string }[]) => void;
}

export function LookbookSection({ products, onAddBundle }: LookbookSectionProps) {
  const [added, setAdded] = useState(false);

  const tracksuit = products.find((p) => p.id === 'kit-tactel-royal') ?? products[0];
  const sneaker = products.find((p) => p.id === 'mz-16-black-cyan') ?? products[1];
  const slide = products.find((p) => p.id === 'slide-mz-black-gold') ?? products[2];

  const bundleItems = [
    { product: tracksuit, defaultSize: 'G' },
    { product: sneaker, defaultSize: '41' },
    { product: slide, defaultSize: '41/42' },
  ];

  const regularTotal = bundleItems.reduce((acc, item) => acc + item.product.price, 0);
  const discount = 85;
  const comboPrice = regularTotal - discount;

  const handleAddKit = () => {
    onAddBundle(
      bundleItems.map((b) => ({
        product: b.product,
        size: b.defaultSize,
      }))
    );
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2200);
  };

  return (
    <section id="kit-completo" className="bg-[#F4F4F2] py-16 text-[#0D0D10] sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-6">
            <div className="overflow-hidden border border-black/15 bg-[#E8E8E4]">
              <img
                src="/images/lookbook-street.jpg"
                alt="Editorial urbano Boys Store — Kit completo de rua"
                loading="lazy"
                className="aspect-[3/4] w-full object-cover object-top"
              />
            </div>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <h2 className="fluid-section-title font-display font-extrabold uppercase text-[#0D0D10]">
              Monte o kit inteiro.
              <br />
              Economize no combo.
            </h2>

            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#3F3F46] sm:mt-5">
              Quem cola na Boys Store já sai vestido dos pés à cabeça. Juntamos o Conjunto Tactel
              Royal, o MZ 16 Black Cyan e o Slide MZ Gold com condição exclusiva no kit completo.
            </p>

            <div className="mt-7 divide-y divide-black/12 border-y border-black/12 sm:mt-8">
              {bundleItems.map(({ product, defaultSize }) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between gap-3 py-4"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <img
                      src={product.image}
                      alt={product.shortName}
                      className="h-14 w-12 shrink-0 border border-black/12 object-cover sm:h-16 sm:w-14"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-[#0D0D10]">
                        {product.shortName}
                      </p>
                      <p className="truncate text-xs text-[#4A4A52]">
                        Tam. {defaultSize} · {product.colorway}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 whitespace-nowrap font-mono text-sm font-bold text-[#0D0D10] tabular-nums">
                    {formatBRL(product.price)}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-col gap-5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
              <div className="min-w-0">
                <span className="block text-xs font-medium text-[#4A4A52]">
                  Separado sairia{' '}
                  <span className="font-mono line-through tabular-nums">
                    {formatBRL(regularTotal)}
                  </span>
                </span>
                <div className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-mono text-2xl font-bold text-[#0D0D10] tabular-nums sm:text-3xl">
                    {formatBRL(comboPrice)}
                  </span>
                  <span className="text-xs font-bold text-[#BE1222]">
                    Economize {formatBRL(discount)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleAddKit}
                className="touch-target inline-flex h-12 w-full items-center justify-center gap-2.5 bg-[#0D0D10] px-7 text-sm font-bold tracking-wide text-[#FFFFFF] uppercase transition-colors duration-200 hover:bg-[#E11D2E] sm:w-auto cursor-pointer"
              >
                {added ? (
                  <>
                    <Check className="h-4 w-4" strokeWidth={2.2} />
                    <span>Kit adicionado</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" strokeWidth={2} />
                    <span>Levar kit completo</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
