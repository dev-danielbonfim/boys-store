import { MouseEvent, useEffect, useRef } from 'react';
import { ArrowDownRight, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, LOGO_URL } from '../data/products';

export function HeroSection() {
  const mediaRef = useRef<HTMLDivElement | null>(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  const whatsappLink = buildWhatsAppUrl(
    'Salve Boys Store! Vim pelo site oficial e quero conferir os modelos disponíveis hoje.'
  );

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (reducedMotion || !finePointer) return;

    let rafId = 0;
    let curX = 0;
    let curY = 0;
    let curScroll = 0;

    const tick = () => {
      const targetScroll = Math.min(window.scrollY / 700, 1);
      curX += (pointerRef.current.x - curX) * 0.06;
      curY += (pointerRef.current.y - curY) * 0.06;
      curScroll += (targetScroll - curScroll) * 0.08;

      if (mediaRef.current) {
        const tx = -curX * 14;
        const ty = -curY * 10 + curScroll * 36;
        const scale = 1.04 + curScroll * 0.07;
        mediaRef.current.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${scale.toFixed(3)})`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
    };
  };

  const handleMouseLeave = () => {
    pointerRef.current = { x: 0, y: 0 };
  };

  return (
    <section
      id="topo"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex flex-col justify-center overflow-hidden bg-[#070709] pt-20 pb-12 sm:pt-28 sm:pb-16 lg:min-h-[86vh] lg:pt-36 lg:pb-24"
    >
      {/* Desktop-only full-bleed seamless campaign visual on the right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden overflow-hidden lg:left-[32%] lg:block"
        style={{
          maskImage:
            'linear-gradient(90deg, transparent 0%, black 26%, black 90%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(90deg, transparent 0%, black 26%, black 90%, transparent 100%)',
        }}
      >
        <div
          ref={mediaRef}
          className="h-full w-full will-change-transform"
          style={{ transform: 'scale(1.04)' }}
        >
          <img
            src="/images/sneaker-mz16.jpg"
            alt=""
            className="h-full w-full object-cover object-[center_58%] opacity-95"
          />
        </div>

        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #070709 0%, rgba(7,7,9,0.72) 22%, rgba(7,7,9,0.12) 52%, rgba(7,7,9,0.08) 85%, #070709 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(7,7,9,0.9) 0%, rgba(7,7,9,0.12) 24%, rgba(7,7,9,0.08) 74%, #070709 100%)',
          }}
        />
      </div>

      {/* Subtle architectural watermark of the official crest */}
      <img
        src={LOGO_URL}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -left-24 hidden h-[440px] w-[440px] object-contain opacity-[0.04] select-none lg:block"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Mobile & Tablet dedicated full-width editorial sneaker visual (zero text overlap) */}
        <div
          className="relative -mx-4 mb-6 overflow-hidden sm:-mx-6 sm:mb-8 lg:hidden"
          style={{
            maskImage:
              'linear-gradient(180deg, transparent 0%, black 12%, black 80%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(180deg, transparent 0%, black 12%, black 80%, transparent 100%)',
          }}
        >
          <img
            src="/images/sneaker-mz16.jpg"
            alt="MZ Prophecy 16 Preto, Prata e Vermelho Carmim"
            className="aspect-[16/11] w-full object-cover object-[center_58%] sm:aspect-[16/9]"
          />
        </div>

        <div className="max-w-xl reveal-up">
          <h1 className="fluid-hero-title font-display font-extrabold uppercase text-[#FFFFFF]">
            A rua veste
            <br />
            Boys Store.
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-[#D4D4D8] sm:mt-6 sm:text-lg">
            Sneakers da linha MZ Prophecy, conjuntos tactel, moletom motorsport e slides direto
            da nossa loja física no Canhema, Diadema. Motoboy hoje no ABC Paulista com pagamento
            na entrega e envio para todo o Brasil.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
            <a
              href="#catalogo"
              className="touch-target inline-flex h-13 w-full items-center justify-center gap-2.5 bg-[#E11D2E] px-7 text-sm font-bold tracking-wide text-[#FFFFFF] uppercase transition-colors duration-200 hover:bg-[#BE1222] sm:w-auto cursor-pointer"
            >
              <span>Garantir meu par</span>
              <ArrowDownRight className="h-4 w-4" strokeWidth={2.2} />
            </a>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="touch-target inline-flex h-13 w-full items-center justify-center gap-2.5 border border-white/30 bg-[#070709]/65 px-6 text-sm font-semibold text-[#FFFFFF] backdrop-blur-sm transition-colors duration-200 hover:border-white/70 hover:bg-[#070709]/90 sm:w-auto cursor-pointer"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.8} />
              <span>Fechar no WhatsApp</span>
            </a>
          </div>

          <div className="mt-9 grid max-w-md grid-cols-3 gap-3 border-t border-white/15 pt-5 sm:mt-12 sm:gap-6 sm:pt-6">
            <div>
              <span className="block font-mono text-lg font-bold text-[#FFFFFF] tabular-nums sm:text-xl">
                +31,4k
              </span>
              <span className="mt-0.5 block text-[11px] text-[#A1A1AA] sm:text-xs">
                Comunidade ativa
              </span>
            </div>
            <div>
              <span className="block font-mono text-lg font-bold text-[#FFFFFF] tabular-nums sm:text-xl">
                Até 3h
              </span>
              <span className="mt-0.5 block text-[11px] text-[#A1A1AA] sm:text-xs">
                Motoboy no ABC
              </span>
            </div>
            <div>
              <span className="block font-mono text-lg font-bold text-[#FFFFFF] tabular-nums sm:text-xl">
                5% OFF
              </span>
              <span className="mt-0.5 block text-[11px] text-[#A1A1AA] sm:text-xs">
                À vista no Pix
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
