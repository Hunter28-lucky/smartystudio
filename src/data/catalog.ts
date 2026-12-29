export type CategorySlug = 'new-in' | 'men' | 'women' | 'anime' | 'toys' | 'tech' | 'all';

export interface ProductSwatch {
  label: string;
  cssColor: string;
  image: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  categories: CategorySlug[];
  breadcrumb: string[];
  subType: 'Tees' | 'Sweatshirts' | 'Figures' | 'Accessories' | 'Audio';
  cardImage: string;
  cardObjectPosition?: 'center' | 'top';
  gallery: { src: string; alt: string; objectPosition?: 'center' | 'top' }[];
  swatches?: ProductSwatch[];
  defaultColor?: string;
  sizes?: string[];
  defaultSize?: string;
  isBestSeller?: boolean;
  isNewIn?: boolean;
  description: string;
  detailsHeading: string;
  detailsItems: string[];
  shippingText: string;
}

export interface CategoryTile {
  slug: Exclude<CategorySlug, 'new-in' | 'all'>;
  label: string;
  image: string;
  objectPosition?: 'center' | 'top';
}

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  ctaLabel: string;
  ctaHref: string;
  theme: 'orange' | 'blue' | 'cream';
  image: string;
  hotspots?: {
    productSlug: string;
    label: string;
    price: number;
    image: string;
    xPercent: number;
    yPercent: number;
  }[];
}

export const CATEGORY_TILES: CategoryTile[] = [
  { slug: 'men', label: 'Men', image: '/images/cat-men.webp', objectPosition: 'top' },
  { slug: 'women', label: 'Women', image: '/images/cat-women.webp', objectPosition: 'top' },
  { slug: 'anime', label: 'Anime', image: '/images/cat-anime.webp', objectPosition: 'center' },
  { slug: 'toys', label: 'Toys', image: '/images/cat-toys.webp', objectPosition: 'top' },
  { slug: 'tech', label: 'Tech', image: '/images/cat-tech.webp', objectPosition: 'center' },
];

export const NAV_LINKS: { label: string; to: string; slug: CategorySlug }[] = [
  { label: 'New In', to: '/new-in', slug: 'new-in' },
  { label: 'Men', to: '/men', slug: 'men' },
  { label: 'Women', to: '/women', slug: 'women' },
  { label: 'Anime', to: '/anime', slug: 'anime' },
  { label: 'Toys', to: '/toys', slug: 'toys' },
  { label: 'Tech', to: '/tech', slug: 'tech' },
];

export const CATEGORY_META: Record<
  CategorySlug,
  { title: string; chips: string[]; emptyHint: string }
> = {
  'new-in': {
    title: 'New in',
    chips: ['All', 'Tees', 'Audio', 'Figures', 'Accessories'],
    emptyHint: 'Fresh drops land every Friday.',
  },
  all: {
    title: 'All products',
    chips: ['All', 'Tees', 'Sweatshirts', 'Audio', 'Figures', 'Accessories'],
    emptyHint: 'No items match your filter.',
  },
  men: {
    title: 'Men',
    chips: ['All', 'Tees', 'Accessories'],
    emptyHint: 'No menswear items match your filter.',
  },
  women: {
    title: 'Women',
    chips: ['All', 'Sweatshirts', 'Tees', 'Accessories'],
    emptyHint: 'No womenswear items match your filter.',
  },
  anime: {
    title: 'Anime merch',
    chips: ['All', 'Tees', 'Figures', 'Accessories'],
    emptyHint: 'No anime merch matches your filter.',
  },
  toys: {
    title: 'Toys',
    chips: ['All', 'Figures', 'Accessories'],
    emptyHint: 'No toys match your filter.',
  },
  tech: {
    title: 'Tech',
    chips: ['All', 'Audio'],
    emptyHint: 'No tech gear matches your filter.',
  },
};

export const PRODUCTS: Product[] = [
  {
    id: 'pulse-pro-earbuds',
    slug: 'pulse-pro-earbuds',
    name: 'Pulse Pro Earbuds',
    price: 1499,
    categories: ['tech', 'new-in', 'all'],
    breadcrumb: ['Tech', 'Audio'],
    subType: 'Audio',
    cardImage: '/images/prod-earbuds.webp',
    gallery: [
      { src: '/images/prod-earbuds.webp', alt: 'Pulse Pro Earbuds open metallic silver charging case' },
      { src: '/images/prod-earbuds-black.webp', alt: 'Pulse Pro Earbuds obsidian black edition' },
      { src: '/images/prod-earbuds-desk.webp', alt: 'Pulse Pro Earbuds studio angle' },
      { src: '/images/hero-drop-01.webp', alt: 'Pulse Pro Earbuds in Drop 01 editorial setup' },
    ],
    swatches: [
      {
        label: 'Silver',
        cssColor: 'linear-gradient(135deg, #e5e5e5 0%, #9b9b9b 55%, #cfcfcf 100%)',
        image: '/images/prod-earbuds.webp',
      },
      {
        label: 'Obsidian',
        cssColor: 'linear-gradient(135deg, #3c3c3e 0%, #161618 100%)',
        image: '/images/prod-earbuds-black.webp',
      },
    ],
    defaultColor: 'Silver',
    isBestSeller: true,
    isNewIn: true,
    description:
      'Brushed alloy flip-top charging case housing low-latency Bluetooth 5.4 stem earbuds tuned for crisp vocals and deep punchy bass.',
    detailsHeading: 'Specifications',
    detailsItems: [
      'Driver: 12mm titanium-coated dynamic acoustic drivers',
      'Battery: Up to 32 hours total playback with charging case',
      'Connectivity: Bluetooth 5.4 with dual-device fast pair',
      'Noise Control: Dual-mic environmental noise cancellation (ENC)',
      'Charging: USB-C fast charge (10 min = 2 hours playback)',
      'Water Resistance: IPX4 sweat and splash rated',
    ],
    shippingText:
      'Dispatches within 24–48 hours across India. Free 7-day replacement on manufacturing defects. Prepaid and Cash on Delivery supported for eligible PIN codes.',
  },
  {
    id: 'ronin-oversized-tee',
    slug: 'ronin-oversized-tee',
    name: 'Ronin Oversized Tee',
    price: 899,
    categories: ['anime', 'men', 'new-in', 'all'],
    breadcrumb: ['Anime', 'Tees'],
    subType: 'Tees',
    cardImage: '/images/prod-ronin-tee.webp',
    gallery: [
      { src: '/images/prod-ronin-model.webp', alt: 'Model wearing Ronin Oversized Tee', objectPosition: 'top' },
      { src: '/images/prod-ronin-tee.webp', alt: 'Ronin Oversized Tee flatlay front print' },
      { src: '/images/cat-men.webp', alt: 'Ronin Oversized Tee washed charcoal close-up', objectPosition: 'top' },
      { src: '/images/promo-anime.webp', alt: 'Anime club samurai ink artwork inspiration' },
    ],
    defaultColor: 'Black',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    defaultSize: 'M',
    isBestSeller: true,
    isNewIn: true,
    description:
      'Heavyweight 240 GSM combed cotton oversized drop-shoulder tee featuring high-density screenprinted samurai ink art and crimson sun graphic.',
    detailsHeading: 'Fit & fabric',
    detailsItems: [
      'Fabric: 100% super-combed cotton, 240 GSM heavyweight jersey',
      'Fit: Boxy oversized silhouette with dropped shoulders',
      'Print: Crack-resistant soft-hand screenprint front artwork',
      'Collar: 2.5cm thick ribbed crew neck built to hold shape',
      'Care: Wash cold inside-out; do not iron directly on print',
    ],
    shippingText:
      'Ships within 48 hours from our warehouse. Easy 7-day size exchange if the fit feels too relaxed or snug.',
  },
  {
    id: 'kitsune-bag-charm',
    slug: 'kitsune-bag-charm',
    name: 'Kitsune Bag Charm',
    price: 399,
    categories: ['anime', 'toys', 'new-in', 'all'],
    breadcrumb: ['Anime', 'Accessories'],
    subType: 'Accessories',
    cardImage: '/images/prod-kitsune-charm.webp',
    gallery: [
      { src: '/images/prod-kitsune-charm.webp', alt: 'Kitsune Bag Charm vinyl figure keychain' },
      { src: '/images/hero-drop-01.webp', alt: 'Kitsune Bag Charm clipped onto Utility Sling Bag' },
      { src: '/images/prod-sling-bag.webp', alt: 'Utility Sling Bag styling pair' },
      { src: '/images/prod-kitsune-charm.webp', alt: 'Kitsune Bag Charm front studio detail' },
    ],
    defaultColor: 'White / Red',
    isBestSeller: true,
    isNewIn: true,
    description:
      'Matte-finish collectible vinyl kitsune fox mascot dressed in a miniature black streetwear hoodie with a polished steel carabiner clip.',
    detailsHeading: 'Specifications',
    detailsItems: [
      'Material: Solid matte PVC vinyl with hand-painted accents',
      'Hardware: Brushed steel swivel carabiner clasp',
      'Height: 8.5 cm figure (13 cm including clasp)',
      'Weight: 54 g — sturdy enough for slings, totes, and keys',
    ],
    shippingText:
      'Packed in a crush-resistant collector box. Standard delivery in 3–5 business days across India.',
  },
  {
    id: 'utility-sling-bag',
    slug: 'utility-sling-bag',
    name: 'Utility Sling Bag',
    price: 799,
    categories: ['men', 'women', 'new-in', 'all'],
    breadcrumb: ['Accessories', 'Bags'],
    subType: 'Accessories',
    cardImage: '/images/prod-sling-bag.webp',
    gallery: [
      { src: '/images/prod-sling-bag.webp', alt: 'Black Utility Sling Bag with Smarty Stylo woven patch' },
      { src: '/images/hero-drop-01.webp', alt: 'Utility Sling Bag styled with Kitsune charm and earbuds' },
      { src: '/images/prod-kitsune-charm.webp', alt: 'Recommended add-on Kitsune Bag Charm' },
      { src: '/images/prod-sling-bag.webp', alt: 'Utility Sling Bag front pocket detail' },
    ],
    defaultColor: 'Black',
    isBestSeller: true,
    isNewIn: true,
    description:
      'Weather-resistant black Cordura nylon crossbody sling with dual zip compartments, quick-release buckle strap, and D-ring charm mount.',
    detailsHeading: 'Specifications',
    detailsItems: [
      'Shell: 900D water-repellent textured Cordura nylon',
      'Capacity: 3.5 L — fits phone, wallet, earbuds, power bank, keys',
      'Strap: Adjustable 38mm webbing with quick-release matte buckle',
      'Details: Cord-pull zippers, inner mesh pocket, woven logo patch',
    ],
    shippingText:
      'Dispatches in 24–48 hours. 6-month stitching and zipper warranty included.',
  },
  {
    id: 'mecha-01-figure',
    slug: 'mecha-01-figure',
    name: 'Mecha 01 Figure',
    price: 1299,
    categories: ['anime', 'toys', 'new-in', 'all'],
    breadcrumb: ['Anime', 'Figures'],
    subType: 'Figures',
    cardImage: '/images/prod-mecha.webp',
    gallery: [
      { src: '/images/prod-mecha.webp', alt: 'Mecha 01 collectible orange robot figure' },
      { src: '/images/cat-toys.webp', alt: 'Mecha 01 shoulder armor 01 decal close-up', objectPosition: 'top' },
      { src: '/images/prod-mecha.webp', alt: 'Mecha 01 full silhouette view' },
      { src: '/images/cat-toys.webp', alt: 'Mecha 01 articulated head and torso' },
    ],
    defaultColor: 'Signal Orange',
    isNewIn: true,
    description:
      'Matte signal-orange and gunmetal armored collectible mecha figure featuring articulated joints, panel-line shading, and crisp 01 shoulder markings.',
    detailsHeading: 'Specifications',
    detailsItems: [
      'Scale: 16 cm tall display-ready figure',
      'Material: High-grade ABS & PVC matte finish',
      'Articulation: 18 poseable joints across shoulders, elbows, knees, ankles',
      'Finish: Factory weathered panel lines with crisp stencil decals',
    ],
    shippingText:
      'Double-boxed in protective foam for safe transit across India. 7-day replacement for transit damage.',
  },
  {
    id: 'manga-tote',
    slug: 'manga-tote',
    name: 'Manga Tote',
    price: 499,
    categories: ['anime', 'women', 'new-in', 'all'],
    breadcrumb: ['Anime', 'Accessories'],
    subType: 'Accessories',
    cardImage: '/images/prod-manga-tote.webp',
    gallery: [
      { src: '/images/prod-manga-tote.webp', alt: 'Natural cream canvas Manga Tote bag with ink eyes panel' },
      { src: '/images/cat-women.webp', alt: 'Styled shoulder tote look', objectPosition: 'top' },
      { src: '/images/prod-manga-tote.webp', alt: 'Manga Tote panel print detail' },
      { src: '/images/promo-anime.webp', alt: 'Anime ink collection banner' },
    ],
    defaultColor: 'Natural Cream',
    isNewIn: true,
    description:
      'Heavy-duty 12oz unbleached cotton canvas everyday tote featuring a high-contrast monochrome manga eye-panel print.',
    detailsHeading: 'Fit & fabric',
    detailsItems: [
      'Material: 12oz (340 GSM) heavyweight natural cotton canvas',
      'Dimensions: 40 × 37 × 10 cm gusseted base — fits 15" laptops',
      'Handles: Reinforced cross-stitched shoulder straps (28 cm drop)',
      'Pocket: Interior zip pocket for keys, earbuds, and transit cards',
    ],
    shippingText:
      'Spot clean recommended. Dispatches within 48 hours nationwide.',
  },
  {
    id: 'pulse-studio-headphones',
    slug: 'pulse-studio-headphones',
    name: 'Pulse Studio Headphones',
    price: 2499,
    categories: ['tech', 'new-in', 'all'],
    breadcrumb: ['Tech', 'Audio'],
    subType: 'Audio',
    cardImage: '/images/cat-tech.webp',
    gallery: [
      { src: '/images/cat-tech.webp', alt: 'Pulse Studio Headphones matte graphite over-ear' },
      { src: '/images/prod-silver-headphones.webp', alt: 'Pulse Studio Headphones brushed silver edition' },
      { src: '/images/promo-audio.webp', alt: 'Pulse Studio audio editorial close-up' },
      { src: '/images/cat-tech.webp', alt: 'Pulse Studio Headphones earcup detail' },
    ],
    swatches: [
      {
        label: 'Graphite',
        cssColor: 'linear-gradient(135deg, #4f5054 0%, #1d1e20 100%)',
        image: '/images/cat-tech.webp',
      },
      {
        label: 'Silver',
        cssColor: 'linear-gradient(135deg, #dedede 0%, #8f9296 100%)',
        image: '/images/prod-silver-headphones.webp',
      },
    ],
    defaultColor: 'Graphite',
    isNewIn: true,
    description:
      'Plush over-ear active noise-canceling wireless headphones crafted with anodized hinges, memory-foam cups, and a balanced studio sound signature.',
    detailsHeading: 'Specifications',
    detailsItems: [
      'Drivers: 40mm neodymium studio transducers',
      'ANC: Up to 38dB hybrid active noise cancellation',
      'Battery: 45 hours ANC off / 30 hours ANC on',
      'Modes: Wired 3.5mm aux fallback + USB-C quick charge',
    ],
    shippingText:
      'Includes hard travel sleeve, braided USB-C cable, and 1-year hardware warranty.',
  },
  {
    id: 'tokyo-crewneck',
    slug: 'tokyo-crewneck',
    name: 'Tokyo Oversized Crew',
    price: 1199,
    categories: ['women', 'new-in', 'all'],
    breadcrumb: ['Women', 'Sweatshirts'],
    subType: 'Sweatshirts',
    cardImage: '/images/cat-women.webp',
    cardObjectPosition: 'top',
    gallery: [
      { src: '/images/cat-women.webp', alt: 'Tokyo Oversized Crew sage olive sweatshirt worn on model', objectPosition: 'top' },
      { src: '/images/prod-manga-tote.webp', alt: 'Paired with natural cream Manga Tote' },
      { src: '/images/cat-women.webp', alt: 'Tokyo chest embroidery close-up', objectPosition: 'top' },
      { src: '/images/prod-sling-bag.webp', alt: 'Paired with Utility Sling Bag' },
    ],
    defaultColor: 'Sage Olive',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    defaultSize: 'M',
    description:
      'Soft brushed-back 320 GSM loopback fleece crewneck in muted sage olive finished with clean minimal Japanese chest typography.',
    detailsHeading: 'Fit & fabric',
    detailsItems: [
      'Fabric: 320 GSM cotton-rich French terry fleece',
      'Fit: Relaxed boxy crop-friendly silhouette',
      'Print: Matte plastisol chest type トウキョウ / TOKYO',
      'Care: Cold gentle machine wash; tumble dry low',
    ],
    shippingText:
      'Dispatches within 48 hours. Hassle-free 7-day exchanges and returns.',
  },
  {
    id: 'shonen-cream-tee',
    slug: 'shonen-cream-tee',
    name: 'Shonen Ink Cream Tee',
    price: 949,
    categories: ['anime', 'men', 'women', 'all'],
    breadcrumb: ['Anime', 'Tees'],
    subType: 'Tees',
    cardImage: '/images/cat-anime.webp',
    gallery: [
      { src: '/images/cat-anime.webp', alt: 'Shonen Ink Cream Tee heavyweight folded flatlay' },
      { src: '/images/promo-anime.webp', alt: 'Shonen manga ink artwork direction' },
      { src: '/images/cat-anime.webp', alt: 'Cotton weave and print close-up' },
      { src: '/images/prod-ronin-tee.webp', alt: 'Companion Ronin Oversized Tee' },
    ],
    defaultColor: 'Warm Cream',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    defaultSize: 'M',
    description:
      'Natural unbleached cream 240 GSM oversized graphic tee showcasing bold manga line art framed against a distressed crimson sun disc.',
    detailsHeading: 'Fit & fabric',
    detailsItems: [
      'Fabric: 100% heavy combed cotton, 240 GSM',
      'Fit: Unisex relaxed oversized cut',
      'Print: Water-based breathable front ink graphic',
      'Care: Wash inside-out with similar light colors',
    ],
    shippingText:
      'Ships nationwide in 3–5 business days. 7-day size exchanges supported.',
  },
  {
    id: 'ronin-washed-tee',
    slug: 'ronin-washed-tee',
    name: 'Ronin Washed Charcoal Tee',
    price: 999,
    categories: ['men', 'anime', 'all'],
    breadcrumb: ['Men', 'Tees'],
    subType: 'Tees',
    cardImage: '/images/cat-men.webp',
    cardObjectPosition: 'top',
    gallery: [
      { src: '/images/cat-men.webp', alt: 'Ronin Washed Charcoal Tee worn by model', objectPosition: 'top' },
      { src: '/images/prod-ronin-model.webp', alt: 'Full oversized drape fit view', objectPosition: 'top' },
      { src: '/images/prod-ronin-tee.webp', alt: 'Artwork layout reference' },
      { src: '/images/cat-men.webp', alt: 'Acid-wash charcoal fabric texture', objectPosition: 'top' },
    ],
    defaultColor: 'Washed Charcoal',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    defaultSize: 'L',
    description:
      'Vintage enzyme-washed charcoal heavyweight tee with subtle distressed fade, wide boxy sleeves, and high-impact Ronin artwork.',
    detailsHeading: 'Fit & fabric',
    detailsItems: [
      'Fabric: 260 GSM pigment-dyed heavy cotton jersey',
      'Wash: Individual enzyme stone wash (each piece fades uniquely)',
      'Fit: Extra-relaxed drop shoulder',
    ],
    shippingText:
      'Ships in 24–48 hours with free 7-day size exchange.',
  },
  {
    id: 'samurai-sun-print',
    slug: 'samurai-sun-print',
    name: 'Rising Sun Ink Print',
    price: 599,
    categories: ['anime', 'all'],
    breadcrumb: ['Anime', 'Accessories'],
    subType: 'Accessories',
    cardImage: '/images/prod-samurai-poster.webp',
    gallery: [
      { src: '/images/prod-samurai-poster.webp', alt: 'Rising Sun Ink art poster close-up' },
      { src: '/images/promo-anime.webp', alt: 'Full wide horizontal art print view' },
      { src: '/images/prod-samurai-poster.webp', alt: 'Paper grain ink texture detail' },
      { src: '/images/prod-mecha.webp', alt: 'Display pairing with Mecha 01 Figure' },
    ],
    defaultColor: 'Archival Cream',
    description:
      'Gallery-grade 300 GSM archival matte ink print depicting a dramatic samurai silhouette against a textured vermilion sun.',
    detailsHeading: 'Specifications',
    detailsItems: [
      'Paper: 300 GSM acid-free cotton rag matte stock',
      'Size: A2 (42 × 59.4 cm) unframed',
      'Packaging: Rolled safely in reinforced kraft tube',
    ],
    shippingText:
      'Protected shipping in heavy-walled mailer tube across India.',
  },
  {
    id: 'pulse-air-over-ear',
    slug: 'pulse-air-over-ear',
    name: 'Pulse Air Over-Ear',
    price: 2199,
    categories: ['tech', 'all'],
    breadcrumb: ['Tech', 'Audio'],
    subType: 'Audio',
    cardImage: '/images/prod-silver-headphones.webp',
    gallery: [
      { src: '/images/prod-silver-headphones.webp', alt: 'Pulse Air Over-Ear brushed silver headphones' },
      { src: '/images/promo-audio.webp', alt: 'Pulse Air studio angle' },
      { src: '/images/cat-tech.webp', alt: 'Graphite studio colorway comparison' },
      { src: '/images/prod-silver-headphones.webp', alt: 'Earcup emblem detail' },
    ],
    defaultColor: 'Silver',
    description:
      'Lightweight brushed-silver wireless over-ear headphones engineered for all-day desk and commute comfort with 40-hour battery life.',
    detailsHeading: 'Specifications',
    detailsItems: [
      'Weight: 238 g ultra-light aluminum headband frame',
      'Battery: 40 hours continuous wireless listening',
      'Bluetooth: 5.3 multipoint pairing',
      'Charging: USB-C fast charging',
    ],
    shippingText:
      'Dispatches in 24–48 hours with 1-year Smarty Stylo audio warranty.',
  },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'drop-01',
    eyebrow: 'NEW IN  /  DROP 01',
    title: 'The weekly\ndrop.',
    ctaLabel: 'Shop new in',
    ctaHref: '/new-in',
    theme: 'orange',
    image: '/images/hero-drop-01.webp',
    hotspots: [
      {
        productSlug: 'kitsune-bag-charm',
        label: 'Kitsune Bag Charm',
        price: 399,
        image: '/images/prod-kitsune-charm.webp',
        xPercent: 49.8,
        yPercent: 69.2,
      },
      {
        productSlug: 'pulse-pro-earbuds',
        label: 'Pulse Pro Earbuds',
        price: 1499,
        image: '/images/prod-earbuds.webp',
        xPercent: 86.2,
        yPercent: 82.0,
      },
    ],
  },
  {
    id: 'drop-02',
    eyebrow: 'TECH  /  AUDIO',
    title: 'Audio\ngear.',
    ctaLabel: 'Shop tech',
    ctaHref: '/tech',
    theme: 'blue',
    image: '/images/promo-audio.webp',
  },
  {
    id: 'drop-03',
    eyebrow: 'ANIME  /  CLUB',
    title: 'Anime\nclub.',
    ctaLabel: 'Shop anime',
    ctaHref: '/anime',
    theme: 'cream',
    image: '/images/promo-anime.webp',
  },
];

export const COUPONS: Record<string, { label: string; type: 'percent' | 'flat' | 'shipping'; value: number; minSubtotal?: number }> = {
  STYLO10: { label: '10% off your order', type: 'percent', value: 10 },
  DROP100: { label: '₹100 off orders ₹700+', type: 'flat', value: 100, minSubtotal: 700 },
  FREESHIP: { label: 'Free delivery', type: 'shipping', value: 0 },
};

export const INDIAN_STATES = [
  'Andhra Pradesh',
  'Assam',
  'Bihar',
  'Chandigarh',
  'Chhattisgarh',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jammu and Kashmir',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Tamil Nadu',
  'Telangana',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
];

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(slug: CategorySlug): Product[] {
  if (slug === 'all') return PRODUCTS;
  return PRODUCTS.filter((p) => p.categories.includes(slug));
}
