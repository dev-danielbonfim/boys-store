import { useRef, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BrandTicker } from './components/BrandTicker';
import { TrustAuthorityBar } from './components/TrustAuthorityBar';
import { FlagshipShowcase } from './components/FlagshipShowcase';
import { CatalogSection } from './components/CatalogSection';
import { LookbookSection } from './components/LookbookSection';
import { SocialProofSection } from './components/SocialProofSection';
import { DeliverySection } from './components/DeliverySection';
import { StoreLocationSection } from './components/StoreLocationSection';
import { VipDropSection } from './components/VipDropSection';
import { Footer } from './components/Footer';
import { ProductDrawer } from './components/ProductDrawer';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { buildWhatsAppUrl, Product, PRODUCTS } from './data/products';

export function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const addToCart = (product: Product, size: string, openDrawer = true) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id && i.size === size);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id && i.size === size
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { product, size, quantity: 1 }];
    });
    if (openDrawer) setCartOpen(true);
  };

  const addBundleToCart = (bundle: { product: Product; size: string }[]) => {
    setCartItems((prev) => {
      const next = [...prev];
      for (const { product, size } of bundle) {
        const idx = next.findIndex((i) => i.product.id === product.id && i.size === size);
        if (idx >= 0) {
          next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
        } else {
          next.push({ product, size, quantity: 1 });
        }
      }
      return next;
    });
    setCartOpen(true);
  };

  const updateQty = (productId: string, size: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((i) =>
          i.product.id === productId && i.size === size
            ? { ...i, quantity: i.quantity + delta }
            : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const removeItem = (productId: string, size: string) => {
    setCartItems((prev) =>
      prev.filter((i) => !(i.product.id === productId && i.size === size))
    );
  };

  const handleFocusSearch = () => {
    const el = document.getElementById('catalogo');
    el?.scrollIntoView({ behavior: 'smooth' });
    window.setTimeout(() => {
      searchInputRef.current?.focus();
    }, 350);
  };

  return (
    <div className="min-h-screen bg-[#070709] text-[#F7F7F5]">
      <Navbar
        cartCount={totalCount}
        onOpenCart={() => setCartOpen(true)}
        onFocusSearch={handleFocusSearch}
      />

      <main>
        <HeroSection />

        <BrandTicker />

        <TrustAuthorityBar />

        <FlagshipShowcase
          products={PRODUCTS}
          onAddToCart={(product, size) => addToCart(product, size, true)}
          onSelectProduct={setSelectedProduct}
        />

        <CatalogSection
          products={PRODUCTS}
          searchInputRef={searchInputRef}
          onSelectProduct={setSelectedProduct}
          onQuickAdd={(product, size) => addToCart(product, size, true)}
        />

        <LookbookSection
          products={PRODUCTS}
          onAddBundle={addBundleToCart}
        />

        <SocialProofSection />

        <DeliverySection />

        <StoreLocationSection />

        <VipDropSection />
      </main>

      <Footer />

      <a
        href={buildWhatsAppUrl('Salve Boys Store! Preciso de ajuda para escolher meu modelo no site.')}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Atendimento rápido no WhatsApp Boys Store"
        className="touch-target fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 inline-flex h-12 w-12 items-center justify-center gap-2.5 border border-white/20 bg-[#070709]/95 text-xs font-bold tracking-wide text-[#FFFFFF] uppercase shadow-lg transition-colors duration-200 hover:border-[#E11D2E] sm:right-5 sm:w-auto sm:px-4 cursor-pointer"
      >
        <MessageCircle className="h-4 w-4 text-[#E11D2E]" strokeWidth={2} />
        <span className="hidden sm:inline">Atendimento WhatsApp</span>
      </a>

      <ProductDrawer
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={(product, size) => addToCart(product, size, true)}
      />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={updateQty}
        onRemoveItem={removeItem}
        onClearCart={() => setCartItems([])}
      />
    </div>
  );
}

export default App;
