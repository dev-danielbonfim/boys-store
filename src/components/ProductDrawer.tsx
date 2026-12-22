import { useEffect, useState } from 'react';
import { Check, MessageCircle, ShoppingBag, X } from 'lucide-react';
import { buildWhatsAppUrl, formatBRL, Product } from '../data/products';

interface ProductDrawerProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size: string) => void;
}

export function ProductDrawer({ product, onClose, onAddToCart }: ProductDrawerProps) {
  const [selectedSize, setSelectedSize] = useState('');

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[Math.min(2, product.sizes.length - 1)]);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const whatsappDirect = buildWhatsAppUrl(
    `Salve Boys Store! Tenho interesse no *${product.name}* (Tam. ${selectedSize}) — ${formatBRL(product.price)}. Ainda tem a pronta entrega?`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75"
      role="dialog"
      aria-modal="true"
      aria-label={`Detalhes de ${product.name}`}
      onClick={onClose}
    >
      <div
        className="flex h-[100dvh] w-full flex-col overflow-y-auto border-l border-white/15 bg-[#070709] sm:max-w-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <span className="font-mono text-xs text-[#A1A1AA]">{product.sku}</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar detalhes do produto"
            className="flex h-10 w-10 items-center justify-center border border-white/10 text-[#F7F7F5] transition-colors hover:border-white/40 cursor-pointer"
          >
            <X className="h-5 w-5" strokeWidth={1.75} />
          </button>
        </div>

        <div className="flex-1 p-6">
          <div className="overflow-hidden border border-white/10 bg-[#121215]">
            <img
              src={product.image}
              alt={product.name}
              className="aspect-[4/3] w-full object-cover object-center"
            />
          </div>

          <h2 className="mt-6 font-display text-3xl font-extrabold uppercase text-[#F7F7F5]">
            {product.name}
          </h2>
          <p className="mt-1 text-sm text-[#A1A1AA]">{product.colorway}</p>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="font-mono text-2xl font-bold text-[#F7F7F5] tabular-nums">
              {formatBRL(product.price)}
            </span>
            {product.originalPrice && (
              <span className="font-mono text-sm text-[#71717A] line-through tabular-nums">
                {formatBRL(product.originalPrice)}
              </span>
            )}
            <span className="text-xs font-medium text-[#D4D4D8]">
              ou {formatBRL(product.price * 0.95)} no Pix
            </span>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-[#B4B4BC]">{product.description}</p>

          <div className="mt-6">
            <span className="block text-xs font-semibold tracking-wider text-[#D4D4D8] uppercase">
              Escolha o tamanho
            </span>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`h-11 min-w-[52px] border font-mono text-sm font-medium transition-colors cursor-pointer ${
                    selectedSize === size
                      ? 'border-[#F7F7F5] bg-[#F7F7F5] text-[#09090B]'
                      : 'border-white/15 text-[#D4D4D8] hover:border-white/40'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-sm text-[#D4D4D8]">
            {product.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#E11D2E]" strokeWidth={2.2} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-white/10 bg-[#101014] p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-6">
          <div className="flex flex-col gap-3">
            <button
              type="button"
              onClick={() => {
                onAddToCart(product, selectedSize);
                onClose();
              }}
              className="inline-flex h-12 w-full items-center justify-center gap-2 bg-[#E11D2E] text-sm font-semibold text-[#F7F7F5] transition-colors hover:bg-[#BE1222] cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4" strokeWidth={2} />
              <span>Adicionar à sacola — Tam. {selectedSize}</span>
            </button>

            <a
              href={whatsappDirect}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 w-full items-center justify-center gap-2 border border-white/20 text-sm font-semibold text-[#F7F7F5] transition-colors hover:border-white/50 cursor-pointer"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
              <span>Perguntar no WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
