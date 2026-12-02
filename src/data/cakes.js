export const CATALOG_CATEGORIES = [
  "Todas",
  "Chocolate",
  "Vainilla & Manjar",
  "Frutales",
  "Temporada",
];

export const ORDER_SIZES = [
  "1/2 Kilo",
  "1 Kilo",
  "2+ Kilos / Al por mayor",
];

export const CUSTOM_PRODUCT_OPTION = "Diseño personalizado desde cero";

// Vitrina interactiva del Hero (3 tortas editables; fallback automático si aún no existen hero-cake-1/2/3.png)
export const HERO_CAKES = [
  {
    id: "hero-tematica",
    badge: "TEMÁTICA & PERSONALIZADA",
    title: "Tortas que Celebran y Transforman",
    subtitle:
      "Pedidos a medida en Chimbote y Nuevo Chimbote con acabado boutique e ingredientes frescos.",
    metaText: "Desde 1/2 Kg · 1 Kg · Eventos",
    watermark: "VICTORIA",
    productName: "Diseño personalizado desde cero",
    orderMode: "Personalizar",
    image: "/images/hero-cake-1.png",
    fallbackImages: [
      "/images/hero-cake.png",
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1100&q=85",
    ],
  },
  {
    id: "hero-clasica",
    badge: "CLÁSICA DEL TALLER",
    title: "Sabor Casero, Acabado Boutique",
    subtitle:
      "Bizcochos húmedos y rellenos preparados al día en lotes pequeños con recetas de casa.",
    metaText: "Personaliza sabor y diseño",
    watermark: "ARTESANAL",
    productName: "Vainilla & Manjar de Olla",
    orderMode: "Personalizar",
    image: "/images/hero-cake-2.png",
    fallbackImages: [
      "/images/hero-cake-1.png",
      "/images/hero-cake.png",
      "https://images.unsplash.com/photo-1727056353548-128931097fc3?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    id: "hero-eventos",
    badge: "EVENTOS & EMPRESAS",
    title: "Cada Torta Impulsa un Taller de Mujeres",
    subtitle:
      "Pedidos para cumpleaños, eventos sociales y convenios corporativos que generan empleo digno.",
    metaText: "Pedidos al por mayor y eventos",
    watermark: "PROPÓSITO",
    productName: "Diseño personalizado desde cero",
    orderMode: "Evento / Al por mayor",
    image: "/images/hero-cake-3.png",
    fallbackImages: [
      "/images/hero-cake-1.png",
      "/images/hero-cake.png",
      "https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=900&q=80",
    ],
  },
];

export const HERO_MEDIA = {
  image: "/images/hero-cake.png",
  fallbackImage:
    "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1100&q=85",
};

export const MISSION_MEDIA = {
  image: "/images/taller.jpg",
  fallbackImage:
    "https://images.unsplash.com/photo-1649773289945-93a96051fd18?auto=format&fit=crop&w=1000&q=85",
};

export const BASE_CAKES = [
  {
    id: "trufa-espresso",
    name: "Chocolate Trufa & Ganache",
    category: "Chocolate",
    description:
      "Bizcocho húmedo de cacao peruano al 70%, relleno de fudge artesanal de olla y baño sedoso de ganache oscuro.",
    sizes: ["1/2 Kilo", "1 Kilo", "Eventos / 2+ Kilos"],
    priceFrom: "S/ 75",
    badge: "Más pedida",
    image: "/images/torta-chocolate.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "vainilla-manjar",
    name: "Vainilla & Manjar de Olla",
    category: "Vainilla & Manjar",
    description:
      "Masa esponjosa de vainilla natural con doble capa de manjar blanco casero y buttercream suave de merengue suizo.",
    sizes: ["1/2 Kilo", "1 Kilo", "Eventos / 2+ Kilos"],
    priceFrom: "S/ 68",
    badge: "Clásica del taller",
    image: "/images/torta-manjar.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1727056353548-128931097fc3?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "frutos-rojos",
    name: "Frutos Rojos & Mascarpone",
    category: "Frutales",
    description:
      "Bizcocho ligero de vainilla humedecido en almíbar cítrico, compota artesanal de fresas y arándanos, y crema suave.",
    sizes: ["1/2 Kilo", "1 Kilo", "Eventos / 2+ Kilos"],
    priceFrom: "S/ 78",
    badge: "Fresca & ligera",
    image: "/images/torta-frutos-rojos.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "selva-negra",
    name: "Selva Negra de la Casa",
    category: "Chocolate",
    description:
      "Capas de cacao intenso, chantilly batida al momento, cerezas maceradas y virutas de chocolate bitter.",
    sizes: ["1/2 Kilo", "1 Kilo", "Eventos / 2+ Kilos"],
    priceFrom: "S/ 76",
    badge: "Cacao artesanal",
    image: "/images/torta-selva-negra.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1605807646837-485a3bc9bf1b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "tres-leches-caramelo",
    name: "Tres Leches & Caramelo Dorado",
    category: "Vainilla & Manjar",
    description:
      "Bizcocho aireado bañado en nuestra mezcla secreta de tres leches, coronado con merengue suave y toques de caramelo.",
    sizes: ["1/2 Kilo", "1 Kilo", "Eventos / 2+ Kilos"],
    priceFrom: "S/ 72",
    badge: "Favorita familiar",
    image: "/images/torta-tres-leches.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1741429385407-b5d5b94f433f?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "red-velvet-temporada",
    name: "Red Velvet & Queso Crema",
    category: "Temporada",
    description:
      "Torta aterciopelada con sutil nota de cacao y vainilla, rellena y cubierta con frosting cremoso de queso crema.",
    sizes: ["1/2 Kilo", "1 Kilo", "Eventos / 2+ Kilos"],
    priceFrom: "S/ 82",
    badge: "Edición especial",
    image: "/images/torta-red-velvet.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1750680230074-a2046d59ba02?auto=format&fit=crop&w=900&q=80",
  },
];

export const FEATURED_CREATIONS = [
  {
    id: "creacion-floral",
    name: "Jardín de Buttercream",
    subtitle: "Acabado floral en buttercream en tonos crema y caramelo",
    tag: "Cumpleaños & Aniversarios",
    image: "/images/creacion-floral.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1522230046400-f477ad22e637?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "creacion-drip-oro",
    name: "Drip Caramelo & Cacao",
    subtitle: "Goteo brillante de ganache oscuro con detalles artesanales",
    tag: "Celebraciones Especiales",
    image: "/images/creacion-drip.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "creacion-berries",
    name: "Corona de Frutos del Bosque",
    subtitle: "Torta artesanal decorada con fruta fresca de estación",
    tag: "Eventos Boutique",
    image: "/images/creacion-frutos.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1562440499-64c9a111f713?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "creacion-boda",
    name: "Elegancia en Dos Pisos",
    subtitle: "Diseño minimalista para matrimonios íntimos y bautizos",
    tag: "Eventos & 2+ Kilos",
    image: "/images/creacion-dos-pisos.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "creacion-chocolate",
    name: "Atelier de Cacao Intenso",
    subtitle: "Capas generosas de fudge casero y textura de chocolate bitter",
    tag: "Para amantes del chocolate",
    image: "/images/creacion-cacao.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80",
  },
];
