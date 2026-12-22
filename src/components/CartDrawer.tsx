import { useEffect, useState } from 'react';
import { Check, Copy, MessageCircle, Minus, Plus, QrCode, Trash2, X } from 'lucide-react';
import { buildWhatsAppUrl, formatBRL, Product } from '../data/products';

export interface CartItem {
  product: Product;
  size: string;
  quantity: number;
}

type DeliveryMethod = 'pickup' | 'motoboy' | 'correios';
type CheckoutStep = 'bag' | 'pix' | 'confirmed';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, size: string, delta: number) => void;
  onRemoveItem: (productId: string, size: string) => void;
  onClearCart: () => void;
}

const DELIVERY_OPTIONS: { id: DeliveryMethod; label: string; detail: string; fee: number }[] = [
  { id: 'pickup', label: 'Retirar na loja (Canhema)', detail: 'Rua Santa Cruz, 1234', fee: 0 },
  { id: 'motoboy', label: 'Motoboy Express ABC', detail: 'Entrega hoje', fee: 15 },
  { id: 'correios', label: 'Correios Nacional', detail: 'Envio rastreado', fee: 28 },
];

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [delivery, setDelivery] = useState<DeliveryMethod>('motoboy');
  const [step, setStep] = useState<CheckoutStep>('bag');
  const [copied, setCopied] = useState(false);
  const [orderCode, setOrderCode] = useState('');

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const deliveryObj = DELIVERY_OPTIONS.find((d) => d.id === delivery) ?? DELIVERY_OPTIONS[0];
  const shippingFee = items.length === 0 ? 0 : deliveryObj.fee;
  const totalRegular = subtotal + shippingFee;
  const totalPix = subtotal * 0.95 + shippingFee;

  const buildOrderMessage = () => {
    const lines = items.map(
      (i) =>
        `• ${i.quantity}x ${i.product.name} (Tam. ${i.size}) — ${formatBRL(i.product.price * i.quantity)}`
    );
    return [
      'Salve Boys Store! Montei meu pedido no site oficial:',
      '',
      ...lines,
      '',
      `Entrega: ${deliveryObj.label} (${shippingFee === 0 ? 'Grátis' : formatBRL(shippingFee)})`,
      `Total no cartão: ${formatBRL(totalRegular)}`,
      `Total no Pix (5% off): ${formatBRL(totalPix)}`,
    ].join('\n');
  };

  const handleCopyPix = () => {
    navigator.clipboard?.writeText('00020126580014BR.GOV.BCB.PIX0114BOYSSTORE2021DEMO5204000053039865802BR');
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleConfirmDemoPayment = () => {
    const code = `BS-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderCode(code);
    onClearCart();
    setStep('confirmed');
  };

  const handleClose = () => {
    if (step === 'confirmed') setStep('bag');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75"
      role="dialog"
      aria-modal="true"
      aria-label="Sacola de compras Boys Store"
      onClick={handleClose}
    >
      <div
        className="flex h-[100dvh] w-full flex-col border-l border-white/15 bg-[#070709] sm:max-w-md"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <h2 className="font-display text-2xl font-extrabold uppercase text-[#F7F7F5]">
            {step === 'bag' && 'Sua sacola'}
            {step === 'pix' && 'Checkout Pix (Simulação)'}
            {step === 'confirmed' && 'Pedido confirmado'}
          </h2>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Fechar sacola"
            className="flex h-10 w-10 items-center justify-center border border-white/10 text-[#F7F7F5] transition-colors hover:border-white/40 cursor-pointer"
          >
            <X className="h-5 w-5" strokeWidth={1.75} />
          </button>
        </div>

        {step === 'confirmed' ? (
          <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
            <span className="flex h-14 w-14 items-center justify-center bg-[#E11D2E] text-[#F7F7F5]">
              <Check className="h-7 w-7" strokeWidth={2.4} />
            </span>
            <h3 className="mt-5 font-display text-3xl font-extrabold uppercase text-[#F7F7F5]">
              Pedido recebido
            </h3>
            <p className="mt-2 font-mono text-sm text-[#D4D4D8]">Protocolo #{orderCode}</p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#A1A1AA]">
              Esta é uma demonstração do checkout próprio da Boys Store. Na versão em produção, o
              cliente recebe o comprovante automático e o estoque é baixado na hora.
            </p>
            <button
              type="button"
              onClick={() => {
                setStep('bag');
                onClose();
              }}
              className="mt-8 h-12 w-full bg-[#F7F7F5] text-sm font-semibold text-[#09090B] transition-colors hover:bg-[#E4E4E7] cursor-pointer"
            >
              Voltar para a loja
            </button>
          </div>
        ) : step === 'pix' ? (
          <div className="flex flex-1 flex-col justify-between overflow-y-auto p-6">
            <div>
              <p className="text-sm text-[#B4B4BC]">
                Simulação de pagamento instantâneo via Pix com 5% de desconto aplicado nos produtos.
              </p>

              <div className="mt-6 flex flex-col items-center border border-white/15 bg-[#121215] p-6">
                <div className="flex h-36 w-36 items-center justify-center border border-white/20 bg-[#F7F7F5] text-[#09090B]">
                  <QrCode className="h-24 w-24" strokeWidth={1.5} />
                </div>
                <span className="mt-4 font-mono text-2xl font-bold text-[#F7F7F5] tabular-nums">
                  {formatBRL(totalPix)}
                </span>
                <span className="mt-1 text-xs text-[#A1A1AA]">{deliveryObj.label}</span>

                <button
                  type="button"
                  onClick={handleCopyPix}
                  className="mt-5 inline-flex h-10 items-center gap-2 border border-white/20 px-4 text-xs font-semibold text-[#F7F7F5] hover:border-white/50 cursor-pointer"
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? 'Código Pix copiado' : 'Copiar Pix Copia e Cola'}</span>
                </button>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <button
                type="button"
                onClick={handleConfirmDemoPayment}
                className="h-12 w-full bg-[#E11D2E] text-sm font-semibold text-[#F7F7F5] transition-colors hover:bg-[#BE1222] cursor-pointer"
              >
                Confirmar pagamento simulado
              </button>
              <button
                type="button"
                onClick={() => setStep('bag')}
                className="h-11 w-full border border-white/15 text-sm font-medium text-[#D4D4D8] hover:border-white/40 cursor-pointer"
              >
                Voltar para a sacola
              </button>
            </div>
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
            <p className="text-base font-semibold text-[#F7F7F5]">Sua sacola está vazia</p>
            <p className="mt-2 max-w-xs text-sm text-[#A1A1AA]">
              Escolha seus modelos favoritos no catálogo para calcular o frete e fechar direto pelo
              site ou WhatsApp.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-6 h-11 bg-[#F7F7F5] px-6 text-sm font-semibold text-[#09090B] cursor-pointer"
            >
              Ver catálogo
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-5">
              <div className="divide-y divide-white/10">
                {items.map((item) => (
                  <div
                    key={`${item.product.id}-${item.size}`}
                    className="flex gap-4 py-4 first:pt-0"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.shortName}
                      className="h-20 w-16 shrink-0 border border-white/10 object-cover"
                    />
                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-sm font-semibold text-[#F7F7F5]">
                            {item.product.shortName}
                          </p>
                          <p className="mt-0.5 font-mono text-xs text-[#A1A1AA]">
                            Tam. {item.size}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.product.id, item.size)}
                          aria-label={`Remover ${item.product.shortName}`}
                          className="p-1 text-[#71717A] transition-colors hover:text-[#F87171] cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" strokeWidth={1.75} />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center border border-white/15">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.product.id, item.size, -1)}
                            aria-label="Diminuir quantidade"
                            className="flex h-8 w-8 items-center justify-center text-[#D4D4D8] hover:text-[#F7F7F5] cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-8 text-center font-mono text-xs font-semibold text-[#F7F7F5] tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.product.id, item.size, 1)}
                            aria-label="Aumentar quantidade"
                            className="flex h-8 w-8 items-center justify-center text-[#D4D4D8] hover:text-[#F7F7F5] cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <span className="font-mono text-sm font-semibold text-[#F7F7F5] tabular-nums">
                          {formatBRL(item.product.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 border-t border-white/10 pt-5">
                <span className="block text-xs font-semibold tracking-wider text-[#D4D4D8] uppercase">
                  Forma de recebimento
                </span>
                <div className="mt-3 space-y-2">
                  {DELIVERY_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setDelivery(opt.id)}
                      className={`flex w-full items-center justify-between border px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                        delivery === opt.id
                          ? 'border-[#F7F7F5] bg-[#16161B]'
                          : 'border-white/10 hover:border-white/25'
                      }`}
                    >
                      <div>
                        <span className="block text-xs font-semibold text-[#F7F7F5]">
                          {opt.label}
                        </span>
                        <span className="block text-[11px] text-[#A1A1AA]">{opt.detail}</span>
                      </div>
                      <span className="font-mono text-xs font-semibold text-[#F7F7F5] tabular-nums">
                        {opt.fee === 0 ? 'Grátis' : formatBRL(opt.fee)}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-white/10 bg-[#101014] p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-6">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-[#A1A1AA]">
                  <span>Subtotal</span>
                  <span className="font-mono tabular-nums">{formatBRL(subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#A1A1AA]">
                  <span>Entrega</span>
                  <span className="font-mono tabular-nums">
                    {shippingFee === 0 ? 'Grátis' : formatBRL(shippingFee)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-white/10 pt-2.5 text-base font-semibold text-[#F7F7F5]">
                  <span>Total no Pix (5% off)</span>
                  <span className="font-mono tabular-nums">{formatBRL(totalPix)}</span>
                </div>
                <p className="text-right font-mono text-xs text-[#A1A1AA] tabular-nums">
                  ou {formatBRL(totalRegular)} em até 6x sem juros
                </p>
              </div>

              <div className="mt-5 flex flex-col gap-2.5">
                <a
                  href={buildWhatsAppUrl(buildOrderMessage())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 w-full items-center justify-center gap-2 bg-[#E11D2E] text-sm font-semibold text-[#F7F7F5] transition-colors hover:bg-[#BE1222] cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={2} />
                  <span>Finalizar pedido no WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={() => setStep('pix')}
                  className="h-11 w-full border border-white/20 text-sm font-semibold text-[#F7F7F5] transition-colors hover:border-white/50 cursor-pointer"
                >
                  Simular pagamento online (Pix)
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
