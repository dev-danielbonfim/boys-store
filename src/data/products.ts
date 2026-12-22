export type ProductCategory = 'mz' | 'conjuntos' | 'slides' | 'street';

export interface Product {
  id: string;
  sku: string;
  name: string;
  shortName: string;
  category: ProductCategory;
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  colorway: string;
  sizes: string[];
  image: string;
  description: string;
  highlights: string[];
  badge?: string;
  featured?: boolean;
}

export const WHATSAPP_NUMBER = '5511993590467';
export const STORE_ADDRESS = 'Rua Santa Cruz, 1234 — Jardim Canhema, Diadema - SP';
export const INSTAGRAM_URL = 'https://www.instagram.com/boysstore_reserva/';
export const LOGO_URL = '/images/boys-store-logo.png';

export const PRODUCTS: Product[] = [
  {
    id: 'mz-16-black-cyan',
    sku: 'BS-MZ16-CY',
    name: 'MZ Prophecy 16 Black Cyan',
    shortName: 'MZ 16 Black Cyan',
    category: 'mz',
    categoryLabel: 'Linha MZ',
    price: 450,
    colorway: 'Preto / Azul Ciano / Branco',
    sizes: ['38', '39', '40', '41', '42', '43'],
    image: '/images/hero-mz16-cyan.jpg',
    description:
      'O carro-chefe da Boys Store. Cabedal mesh técnico preto com recorte lateral em azul ciano elétrico, entressola branca de contraste e placa Wave vazada de alto impacto.',
    highlights: [
      'Placa Wave vazada com acabamento em ciano e preto brilhante',
      'Pronta entrega na loja do Canhema e motoboy hoje no ABC',
      'Acompanha caixa oficial e troca garantida em 7 dias',
    ],
    badge: 'Carro-chefe',
    featured: true,
  },
  {
    id: 'kit-tactel-royal',
    sku: 'BS-CJ-TR01',
    name: 'Conjunto Tactel Corta-Vento Royal',
    shortName: 'Conjunto Tactel Royal',
    category: 'conjuntos',
    categoryLabel: 'Conjuntos',
    price: 340,
    originalPrice: 390,
    colorway: 'Preto / Branco / Azul Royal',
    sizes: ['P', 'M', 'G', 'GG'],
    image: '/images/kit-tactel-royal.jpg',
    description:
      'Jaqueta corta-vento gola alta + calça jogger em tactel leve com recortes geométricos em branco e azul royal. Caimento estruturado para fechar o visual completo da noite.',
    highlights: [
      'Conjunto completo (jaqueta com zíper + calça com punho elástico)',
      'Tecido tactel leve de secagem rápida e toque premium',
      'Combina direto com a linha MZ Prophecy',
    ],
    badge: 'Novo drop',
  },
  {
    id: 'kit-moletom-motorsport',
    sku: 'BS-CJ-MS02',
    name: 'Conjunto Moletom Motorsport Black',
    shortName: 'Moletom Motorsport',
    category: 'conjuntos',
    categoryLabel: 'Conjuntos',
    price: 320,
    originalPrice: 370,
    colorway: 'Preto Total / Frisos Racing',
    sizes: ['P', 'M', 'G', 'GG'],
    image: '/images/kit-motorsport.jpg',
    description:
      'Blusão canguru com capuz encorpado e calça jogger preta com frisos vermelhos e azuis estilo motorsport. Moletom pesado de alto padrão para quem exige presença.',
    highlights: [
      'Moletom 3 cabos felpado com costuras reforçadas',
      'Detalhes em vivo vermelho e azul no bolso e na perna',
      'Disponível para retirada hoje na Rua Santa Cruz, 1234',
    ],
    badge: 'Mais pedido',
  },
  {
    id: 'slide-mz-black-gold',
    sku: 'BS-SL-MZG',
    name: 'Chinelo Slide MZ Black Gold',
    shortName: 'Slide MZ Gold',
    category: 'slides',
    categoryLabel: 'Slides',
    price: 135,
    colorway: 'Preto Fosco / Dourado Metálico',
    sizes: ['37/38', '39/40', '41/42', '43/44'],
    image: '/images/slide-mz-gold.jpg',
    description:
      'Slide esculpido em preto fosco com detalhe lateral ondulado e emblema central em dourado metálico. Palmilha anatômica frisada de altíssimo conforto.',
    highlights: [
      'Acabamento lateral em dourado metálico de alto relevo',
      'Solado macio em EVA injetado com tração antiderrapante',
      'Desconto de 5% no Pix ou envio imediato no ABC',
    ],
    badge: 'Destaque',
  },
  {
    id: 'slide-tmmy-white-flag',
    sku: 'BS-SL-TMW',
    name: 'Chinelo Slide TMMY White Flag',
    shortName: 'Slide TMMY Branco',
    category: 'slides',
    categoryLabel: 'Slides',
    price: 120,
    colorway: 'Branco / Marinho / Vermelho',
    sizes: ['37/38', '39/40', '41/42', '43/44'],
    image: '/images/slide-tmmy-flag.jpg',
    description:
      'Clássico branco limpo com tira larga tricolor marinho, branco e vermelho. O slide de giro rápido da Boys Store no preço certo.',
    highlights: [
      'Estrutura moldada resistente à água e fácil de limpar',
      'Tira larga que não machuca o peito do pé',
      'Preço direto da loja — R$ 114,00 à vista no Pix',
    ],
    badge: 'Só preçinho',
  },
  {
    id: 'nk-hightop-collection',
    sku: 'BS-NK-HI12',
    name: 'Tênis NK High-Top Street (12 Cores)',
    shortName: 'NK High-Top Street',
    category: 'street',
    categoryLabel: 'Tênis & Camisetas',
    price: 240,
    originalPrice: 290,
    colorway: 'Preto/Vermelho · Panda · Royal · Ice',
    sizes: ['38', '39', '40', '41', '42', '43'],
    image: '/images/nk-hightop-grid.jpg',
    description:
      'Linha completa cano médio com tira de velcro no tornozelo em 12 combinações de cor — do clássico Panda e Chicago ao Azul Royal e Cinza. Escolha sua cor favorita no fechamento.',
    highlights: [
      '12 colorways em estoque — confirme sua cor preferida na sacola',
      'Cano estruturado acolchoado com tira de ajuste superior',
      'Solado caixa reto de alta durabilidade',
    ],
    badge: '12 cores',
  },
  {
    id: 'mz-16-crimson-chrome',
    sku: 'BS-MZ16-CR',
    name: 'MZ Prophecy 16 Crimson Chrome',
    shortName: 'MZ 16 Crimson',
    category: 'mz',
    categoryLabel: 'Linha MZ',
    price: 450,
    colorway: 'Preto / Prata / Vermelho Carmim',
    sizes: ['38', '39', '40', '41', '42', '43', '44'],
    image: '/images/sneaker-mz16.jpg',
    description:
      'Construção agressiva com contraste cirúrgico em vermelho carmim e placa metálica prata. Conforto de corrida aliado à estética pesada do streetwear.',
    highlights: [
      'Placa Wave com amortecimento em toda a base',
      'Grade estendida até a numeração 44',
      'Entrega no mesmo dia por motoboy no ABC Paulista',
    ],
    featured: true,
  },
  {
    id: 'mz-14-camaleao',
    sku: 'BS-MZ14-CM',
    name: 'MZ Prophecy 14 Camaleão',
    shortName: 'MZ 14 Camaleão',
    category: 'mz',
    categoryLabel: 'Linha MZ',
    price: 380,
    originalPrice: 430,
    colorway: 'Obsidiana / Furta-cor Esmeralda',
    sizes: ['38', '39', '40', '41', '42'],
    image: '/images/sneaker-chameleon.jpg',
    description:
      'Acabamento iridescente que muda de cor conforme a luz bate no cabedal. Um dos modelos mais disputados da loja, agora com reserva garantida online.',
    highlights: [
      'Pintura furta-cor com reflexo metálico sob luz noturna',
      'Condição promocional de R$ 430 por R$ 380',
      'Envio rápido pelos Correios com rastreio no WhatsApp',
    ],
    badge: 'Drop limitado',
    featured: true,
  },
  {
    id: 'tee-heavy-milano',
    sku: 'BS-VS-AX09',
    name: 'Camiseta Heavyweight Milano Charcoal',
    shortName: 'Camiseta Milano',
    category: 'street',
    categoryLabel: 'Tênis & Camisetas',
    price: 140,
    colorway: 'Chumbo Estonado',
    sizes: ['P', 'M', 'G', 'GG'],
    image: '/images/tee-heavy.jpg',
    description:
      'Malha pesada 240g com gola canelada reforçada e caimento reto nos ombros. Feita para manter o corte impecável no dia a dia.',
    highlights: [
      'Algodão penteado fio 30.1 de gramatura alta',
      'Gola grossa de 2,8 cm que não esgarça',
      'Caimento streetwear moderno',
    ],
  },
];

export const CATEGORIES: { id: 'all' | ProductCategory; label: string }[] = [
  { id: 'all', label: 'Todo o catálogo' },
  { id: 'mz', label: 'Linha MZ' },
  { id: 'conjuntos', label: 'Conjuntos' },
  { id: 'slides', label: 'Slides' },
  { id: 'street', label: 'Tênis & Camisetas' },
];

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
