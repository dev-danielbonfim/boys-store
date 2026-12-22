import { RefObject, useMemo, useState } from 'react';
import { Search, ShoppingBag, X } from 'lucide-react';
import { CATEGORIES, formatBRL, Product, ProductCategory } from '../data/products';

interface CatalogSectionProps {
  products: Product[];
  searchInputRef: RefObject<HTMLInputElement | null>;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product, size: string) => void;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc';

export function CatalogSection({
  products,
  searchInputRef,
  onSelectProduct,
  onQuickAdd,
}: CatalogSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | ProductCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [cardSizes, setCardSizes] = useState<Record<string, string>>({});

  const getSelectedSize = (product: Product) =>
    cardSizes[product.id] ?? product.sizes[Math.min(2, product.sizes.length - 1)];

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = products.filter((item) => {
      const matchesCat = activeCategory === 'all' || item.category === activeCategory;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.colorway.toLowerCase().includes(query) ||
        item.categoryLabel.toLowerCase().includes(query);
      return matchesCat && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [products, activeCategory, searchQuery, sortBy]);

  return (
    <section id="catalogo" className="border-t border-white/10 bg-[#0B0B0F] py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="fluid-section-title font-display font-extrabold uppercase text-[#FFFFFF]">
              Catálogo oficial
            </h2>
            <p className="mt-3 max-w-xl text-base text-[#B4B4BC]">
              Peças reais disponíveis na Boys Store. Escolha o tamanho direto no card para adicionar
              à sacola ou toque na foto para ver detalhes.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative w-full sm:w-64">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#A1A1AA]"
                strokeWidth={1.75}
              />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar MZ, conjunto, slide..."
                aria-label="Buscar modelo ou cor no catálogo"
                className="h-11 w-full border border-white/15 bg-[#121217] pr-9 pl-10 text-base text-[#FFFFFF] placeholder:text-[#71717A] focus:border-[#FFFFFF] focus:outline-none sm:text-sm"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Limpar busca"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 p-1 text-[#A1A1AA] hover:text-[#FFFFFF] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <label className="sr-only" htmlFor="catalog-sort">
              Ordenar produtos
            </label>
            <select
              id="catalog-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="h-11 w-full border border-white/15 bg-[#121217] px-3.5 text-base text-[#FFFFFF] focus:border-[#FFFFFF] focus:outline-none sm:w-auto sm:text-sm cursor-pointer"
            >
              <option value="featured">Destaques</option>
              <option value="price-asc">Menor preço</option>
              <option value="price-desc">Maior preço</option>
            </select>
          </div>
        </div>

        <div
          className="-mx-4 mt-7 flex gap-2 overflow-x-auto border-b border-white/10 px-4 pb-5 no-scrollbar sm:mx-0 sm:mt-8 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-6"
          role="tablist"
          aria-label="Filtrar por categoria"
        >
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(cat.id)}
                className={`touch-target h-11 shrink-0 whitespace-nowrap border px-4 text-sm font-semibold transition-colors duration-200 cursor-pointer ${
                  active
                    ? 'border-[#FFFFFF] bg-[#FFFFFF] text-[#070709]'
                    : 'border-white/12 bg-transparent text-[#D4D4D8] hover:border-white/40 hover:text-[#FFFFFF]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {filteredProducts.length === 0 ? (
          <div className="mt-12 border border-white/10 bg-[#121217] p-10 text-center">
            <p className="text-base font-semibold text-[#FFFFFF]">
              Nenhum modelo encontrado para &ldquo;{searchQuery}&rdquo;.
            </p>
            <p className="mt-2 text-sm text-[#A1A1AA]">
              Tente limpar o filtro ou buscar por MZ, Tactel, Moletom, Slide ou NK.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="mt-5 h-10 bg-[#FFFFFF] px-5 text-sm font-bold text-[#070709] cursor-pointer"
            >
              Ver todos os modelos
            </button>
          </div>
        ) : (
          <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => {
              const chosenSize = getSelectedSize(product);
              return (
                <article
                  key={product.id}
                  className="group flex flex-col border border-white/10 bg-[#101014] transition-colors duration-200 hover:border-white/25"
                >
                  <div className="relative overflow-hidden bg-[#141419]">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="block w-full text-left cursor-pointer"
                      aria-label={`Ver detalhes de ${product.name}`}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        className="aspect-[4/5] w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </button>

                    {product.badge && (
                      <span className="pointer-events-none absolute top-3 left-3 bg-[#070709]/92 border border-white/15 px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-[#FFFFFF] uppercase">
                        {product.badge}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="text-left text-base font-bold text-[#FFFFFF] transition-colors hover:text-[#E11D2E] cursor-pointer"
                      >
                        {product.name}
                      </button>
                      <p className="mt-1 text-xs text-[#A1A1AA]">{product.colorway}</p>

                      <div className="mt-4 flex items-baseline justify-between gap-2">
                        <div className="flex items-baseline gap-2">
                          <span className="font-mono text-lg font-bold text-[#FFFFFF] tabular-nums">
                            {formatBRL(product.price)}
                          </span>
                          {product.originalPrice && (
                            <span className="font-mono text-xs text-[#71717A] line-through tabular-nums">
                              {formatBRL(product.originalPrice)}
                            </span>
                          )}
                        </div>
                        <span className="font-mono text-xs font-medium text-[#D4D4D8] tabular-nums">
                          {formatBRL(product.price * 0.95)} Pix
                        </span>
                      </div>
                    </div>

                    <div className="mt-5 border-t border-white/10 pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {product.sizes.slice(0, 6).map((size) => (
                          <button
                            key={size}
                            type="button"
                            onClick={() =>
                              setCardSizes((prev) => ({ ...prev, [product.id]: size }))
                            }
                            className={`h-10 min-w-[40px] border px-2 font-mono text-xs font-semibold transition-colors cursor-pointer ${
                              chosenSize === size
                                ? 'border-[#FFFFFF] bg-[#FFFFFF] text-[#070709]'
                                : 'border-white/12 text-[#D4D4D8] hover:border-white/35'
                            }`}
                          >
                            {size}
                          </button>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => onQuickAdd(product, chosenSize)}
                        className="touch-target mt-3.5 inline-flex h-12 w-full items-center justify-center gap-2 bg-[#E11D2E] text-xs font-bold tracking-wider text-[#FFFFFF] uppercase transition-colors duration-200 hover:bg-[#BE1222] cursor-pointer"
                      >
                        <ShoppingBag className="h-3.5 w-3.5" strokeWidth={2.2} />
                        <span>Adicionar Tam. {chosenSize}</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
