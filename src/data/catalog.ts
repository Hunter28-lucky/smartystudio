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
  subType: 'Tees' | 'Sweatshirts' | 'Figures' | 'Accessories' | 'Audio' | 'Watches' | 'Microphones';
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
  { slug: 'anime', label: 'Anime', image: '/images/fig-tanjiro-leap.webp', objectPosition: 'center' },
  { slug: 'toys', label: 'Toys', image: '/images/fig-goku-ui-aura.webp', objectPosition: 'top' },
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
    chips: ['All', 'Audio', 'Watches', 'Microphones', 'Figures', 'Tees'],
    emptyHint: 'Fresh drops land every Friday.',
  },
  all: {
    title: 'All products',
    chips: ['All', 'Figures', 'Audio', 'Watches', 'Microphones', 'Tees', 'Sweatshirts', 'Accessories'],
    emptyHint: 'No items match your filter.',
  },
  men: {
    title: 'Men',
    chips: ['All', 'Watches', 'Tees', 'Accessories'],
    emptyHint: 'No menswear items match your filter.',
  },
  women: {
    title: 'Women',
    chips: ['All', 'Sweatshirts', 'Tees', 'Watches', 'Accessories'],
    emptyHint: 'No womenswear items match your filter.',
  },
  anime: {
    title: 'Anime merch',
    chips: ['All', 'Figures', 'Tees', 'Accessories'],
    emptyHint: 'No anime merch matches your filter.',
  },
  toys: {
    title: 'Toys & figures',
    chips: ['All', 'Figures'],
    emptyHint: 'No collectible figures match your filter.',
  },
  tech: {
    title: 'Tech',
    chips: ['All', 'Audio', 'Watches', 'Microphones'],
    emptyHint: 'No tech gear matches your filter.',
  },
};

export const PRODUCTS: Product[] = [
  /* =========================================================================
   * REAL TECH, AUDIO, MICROPHONES & WATCHES
   * ========================================================================= */
  {
    id: 'pro-wireless-earbuds',
    slug: 'pro-wireless-earbuds',
    name: 'Pro Wireless Earbuds',
    price: 1499,
    categories: ['tech', 'new-in', 'all'],
    breadcrumb: ['Tech', 'Audio'],
    subType: 'Audio',
    cardImage: '/images/tech-pro-buds.webp',
    gallery: [
      { src: '/images/tech-pro-buds.webp', alt: 'Pro Wireless Earbuds open glossy white charging case' },
      { src: '/images/prod-earbuds-desk.webp', alt: 'Pro Wireless Earbuds studio perspective' },
      { src: '/images/hero-drop-01.webp', alt: 'Pro Wireless Earbuds in Drop 01 lineup' },
    ],
    defaultColor: 'Gloss White',
    isBestSeller: true,
    isNewIn: true,
    description:
      'Clean gloss-white wireless earbuds featuring active noise cancellation, soft silicone ear tips, spatial clarity, and a pocketable Mag-compatible charging case.',
    detailsHeading: 'Specifications',
    detailsItems: [
      'Noise Control: Active Noise Cancellation + Transparency mode',
      'Battery: Up to 30 hours total listening time with charging case',
      'Connectivity: Bluetooth 5.3 instant pop-up pairing',
      'Microphones: Dual beamforming mics for crisp voice calls',
      'Charging: Wireless & cable fast charging',
      'Fit: Soft medical-grade silicone ear tips for all-day seal',
    ],
    shippingText:
      'Dispatches within 24–48 hours across India in sealed retail packaging. Free 7-day replacement on manufacturing defects. COD supported for eligible PIN codes.',
  },
  {
    id: 'watch-x-dual-band',
    slug: 'watch-x-dual-band',
    name: 'Watch X Dual-Band',
    price: 1699,
    categories: ['tech', 'men', 'women', 'new-in', 'all'],
    breadcrumb: ['Tech', 'Watches'],
    subType: 'Watches',
    cardImage: '/images/tech-watch-x.webp',
    gallery: [
      { src: '/images/tech-watch-x.webp', alt: 'Watch X AMOLED smartwatch with black silicone and rose-gold link bands' },
      { src: '/images/hero-drop-01.webp', alt: 'Watch X featured in Drop 01 collection' },
    ],
    defaultColor: 'Black + Rose Gold',
    isBestSeller: true,
    isNewIn: true,
    description:
      '10th Anniversary rounded-square AMOLED smartwatch packed with two interchangeable straps in one box — a matte black sport silicone band and a brushed rose-gold link bracelet.',
    detailsHeading: 'Specifications',
    detailsItems: [
      'Display: High-contrast curved edge-to-edge AMOLED screen',
      'Included Straps: 2 interchangeable bands (black silicone + rose-gold metal)',
      'Features: Bluetooth calling, smart notifications, heart-rate & step tracking',
      'Controls: Tactile rotating crown & side action button',
      'Battery: Multi-day standby with magnetic snap charger',
    ],
    shippingText:
      'Ships in 24–48 hours in presentation box with both bands and magnetic charging cable included.',
  },
  {
    id: 'series-11-smartwatch',
    slug: 'series-11-smartwatch',
    name: 'Series 11 Smartwatch',
    price: 1999,
    categories: ['tech', 'men', 'women', 'new-in', 'all'],
    breadcrumb: ['Tech', 'Watches'],
    subType: 'Watches',
    cardImage: '/images/tech-series-11.webp',
    gallery: [
      { src: '/images/tech-series-11.webp', alt: 'Series 11 brushed silver aluminum smartwatch with stone grey band' },
    ],
    defaultColor: 'Silver Titanium',
    isNewIn: true,
    description:
      'Ultra-thin brushed aluminum smartwatch with a flush curved OLED glass face, precision digital crown, and smooth stone-grey fluoroelastomer strap.',
    detailsHeading: 'Specifications',
    detailsItems: [
      'Frame: Brushed anodized metallic rectangular chassis',
      'Display: Edge-to-edge curved OLED always-on style dial',
      'Band: Soft sweat-resistant stone-grey pin-and-tuck strap',
      'Smart Features: Bluetooth calls, music control, fitness & sleep monitor',
      'Charging: Magnetic wireless puck included',
    ],
    shippingText:
      'Dispatches within 24–48 hours nationwide with protective packaging and 7-day defect replacement.',
  },
  {
    id: 'apex-chrono-watch',
    slug: 'apex-chrono-watch',
    name: 'Apex Chrono Watch',
    price: 1899,
    categories: ['tech', 'men', 'new-in', 'all'],
    breadcrumb: ['Watches', 'Chronograph'],
    subType: 'Watches',
    cardImage: '/images/watch-chronograph-black.webp',
    gallery: [
      { src: '/images/watch-chronograph-black.webp', alt: 'Apex Chrono matte obsidian-black stainless steel wristwatch' },
    ],
    defaultColor: 'Obsidian Black',
    isNewIn: true,
    description:
      'Stealth matte-black stainless steel chronograph timepiece featuring three minimalist subdials, brushed bezel, luminous markers, and a solid link bracelet. Ships in our signature maroon collector gift box.',
    detailsHeading: 'Specifications',
    detailsItems: [
      'Case: Matte obsidian-black alloy/steel case with brushed finish',
      'Dial: Textured matte black dial with triple subdial layout',
      'Strap: Solid matte-black metal link bracelet with fold clasp',
      'Packaging: Delivered in Smarty Stylo maroon textured watch gift box',
      'Movement: Precision Japanese-style quartz movement',
    ],
    shippingText:
      'Ships in 24–48 hours inside our signature maroon watch gift box. Ready for gifting or daily rotation.',
  },
  {
    id: 'bullets-z2-enc-neckband',
    slug: 'bullets-z2-enc-neckband',
    name: 'Bullets Z2 ENC Neckband',
    price: 1299,
    categories: ['tech', 'new-in', 'all'],
    breadcrumb: ['Tech', 'Audio'],
    subType: 'Audio',
    cardImage: '/images/tech-neckband-red.webp',
    gallery: [
      { src: '/images/tech-neckband-red.webp', alt: 'Bullets Z2 ENC black wireless neckband with crimson red cables' },
    ],
    defaultColor: 'Black / Red',
    isNewIn: true,
    description:
      'Punchy bass Bluetooth neckband finished in matte black with signature crimson-red cables, magnetic Smart ON/OFF buds, and dual-mic environmental noise cancellation.',
    detailsHeading: 'Specifications',
    detailsItems: [
      'Design: Ergonomic matte black collar with bold red braided-look cables',
      'Controls: Smart magnetic snap-to-pause/play buds',
      'Calls: ENC (Environmental Noise Cancellation) for clearer outdoor calls',
      'Charging: Fast USB-C charging support',
      'Battery: All-day playback for commutes, gym, and gaming',
    ],
    shippingText:
      'Dispatches in 24–48 hours across India in sealed retail packaging. Prepaid and COD supported.',
  },
  {
    id: 'nirvana-x-tws',
    slug: 'nirvana-x-tws',
    name: 'Nirvana X TWS',
    price: 1599,
    categories: ['tech', 'new-in', 'all'],
    breadcrumb: ['Tech', 'Audio'],
    subType: 'Audio',
    cardImage: '/images/tech-nirvana-blue.webp',
    gallery: [
      { src: '/images/tech-nirvana-blue.webp', alt: 'Nirvana X TWS Frost Blue charging case and earbuds' },
      { src: '/images/prod-earbuds-black.webp', alt: 'Nirvana X TWS Matte Black edition' },
    ],
    swatches: [
      {
        label: 'Frost Blue',
        cssColor: 'linear-gradient(135deg, #c7def0 0%, #8eb8d8 100%)',
        image: '/images/tech-nirvana-blue.webp',
      },
      {
        label: 'Obsidian Black',
        cssColor: 'linear-gradient(135deg, #3c3c3e 0%, #161618 100%)',
        image: '/images/prod-earbuds-black.webp',
      },
    ],
    defaultColor: 'Frost Blue',
    isNewIn: true,
    description:
      'Dual-driver Hi-Res wireless earbuds with LDAC crispness, low-latency gaming audio, and multipoint pairing in a compact soft-touch flip case.',
    detailsHeading: 'Specifications',
    detailsItems: [
      'Audio: Hi-Res Wireless / dual-driver tuned acoustic stage',
      'Connectivity: Multipoint Bluetooth switching across phone & laptop',
      'Colorways: Frost Blue and Obsidian Black',
      'Charging: USB-C fast charging case',
    ],
    shippingText:
      'Dispatches in 24–48 hours nationwide. Free 7-day replacement on manufacturing defects.',
  },
  {
    id: 'q8-wireless-lavalier-mic',
    slug: 'q8-wireless-lavalier-mic',
    name: 'Q8 Wireless Lavalier Mic',
    price: 999,
    categories: ['tech', 'new-in', 'all'],
    breadcrumb: ['Tech', 'Microphones'],
    subType: 'Microphones',
    cardImage: '/images/tech-q8-mic.webp',
    gallery: [
      { src: '/images/tech-q8-mic.webp', alt: 'Q8 wireless lavalier mic charging case with glowing 100 LED display and dual mics' },
    ],
    defaultColor: 'Navy / Gold',
    isNewIn: true,
    description:
      'Creator-ready dual button-style wireless lavalier microphones housed in a compact navy-black charging case with champagne-gold interior and live 100% digital battery readout.',
    detailsHeading: 'Specifications',
    detailsItems: [
      'Kit: 2 clip-on wireless mic pods + plug-in receiver + LED charging case',
      'Display: Digital percentage LED battery readout on front of case',
      'Use Cases: Reels, YouTube vlogs, interviews, live streaming',
      'Setup: Plug-and-play automatic pairing — zero app required',
    ],
    shippingText:
      'Ships safely packed within 24–48 hours across India. COD available on eligible PIN codes.',
  },
  {
    id: 'f15-2-dual-wireless-mic',
    slug: 'f15-2-dual-wireless-mic',
    name: 'F15-2 Dual Wireless Mic',
    price: 899,
    categories: ['tech', 'new-in', 'all'],
    breadcrumb: ['Tech', 'Microphones'],
    subType: 'Microphones',
    cardImage: '/images/tech-f15-mic.webp',
    gallery: [
      { src: '/images/tech-f15-mic.webp', alt: 'F15-2 dual wireless clip-on microphones with grey furry windscreens and dual receiver' },
    ],
    defaultColor: 'Matte Black',
    isNewIn: true,
    description:
      'Dual TX wireless clip-on microphone set complete with plush dark-grey deadcat wind muffs and an all-in-one dual-connector receiver (USB-C + Lightning).',
    detailsHeading: 'Specifications',
    detailsItems: [
      'Transmitters: 2 compact black TX clip-on wireless mics',
      'Wind Protection: Dual high-density furry windscreens for outdoor shoots',
      'Receiver: Universal dual-plug receiver (USB-C + Lightning)',
      'Best For: Outdoor vlogs, street interviews, dual-host reels',
    ],
    shippingText:
      'Dispatches in 24–48 hours across India with retail box and charging cable included.',
  },
  {
    id: 'over-ear-studio-max',
    slug: 'over-ear-studio-max',
    name: 'Over-Ear Studio Max',
    price: 2299,
    categories: ['tech', 'all'],
    breadcrumb: ['Tech', 'Audio'],
    subType: 'Audio',
    cardImage: '/images/prod-silver-headphones.webp',
    gallery: [
      { src: '/images/prod-silver-headphones.webp', alt: 'Over-Ear Studio Max brushed silver headphones' },
      { src: '/images/cat-tech.webp', alt: 'Over-Ear Studio Max matte graphite edition' },
      { src: '/images/promo-audio.webp', alt: 'Over-Ear Studio Max editorial studio detail' },
    ],
    swatches: [
      {
        label: 'Silver',
        cssColor: 'linear-gradient(135deg, #dedede 0%, #8f9296 100%)',
        image: '/images/prod-silver-headphones.webp',
      },
      {
        label: 'Graphite',
        cssColor: 'linear-gradient(135deg, #4f5054 0%, #1d1e20 100%)',
        image: '/images/cat-tech.webp',
      },
    ],
    defaultColor: 'Silver',
    description:
      'Architectural over-ear wireless headphones sculpted with brushed metal earcups, breathable mesh headband canopy, and plush acoustic memory-foam cushions.',
    detailsHeading: 'Specifications',
    detailsItems: [
      'Drivers: 40mm high-efficiency dynamic acoustic drivers',
      'Design: Curved anodized earcups with breathable woven cushions',
      'Battery: Long wireless playback + low-latency Bluetooth',
      'Colorways: Silver and Graphite',
    ],
    shippingText:
      'Dispatches in 24–48 hours double-boxed for transit protection.',
  },

  /* =========================================================================
   * REAL ANIME & COLLECTIBLE FIGURES (Demon Slayer & Dragon Ball)
   * ========================================================================= */
  {
    id: 'tanjiro-leap-figure',
    slug: 'tanjiro-leap-figure',
    name: 'Tanjiro Kamado — Leap',
    price: 1199,
    categories: ['anime', 'toys', 'new-in', 'all'],
    breadcrumb: ['Anime', 'Figures'],
    subType: 'Figures',
    cardImage: '/images/fig-tanjiro-leap.webp',
    gallery: [
      { src: '/images/fig-tanjiro-leap.webp', alt: 'Tanjiro Kamado leaping action pose PVC figure on black stand' },
      { src: '/images/fig-tanjiro-stand.webp', alt: 'Companion Tanjiro standing pose edition' },
      { src: '/images/hero-drop-01.webp', alt: 'Tanjiro featured in Drop 01 showcase' },
    ],
    defaultColor: 'Green / Black',
    isBestSeller: true,
    isNewIn: true,
    description:
      'Dynamic mid-air leaping collectible figure of Tanjiro Kamado in his billowing green-and-black checkered haori, mid-draw with a black Nichirin katana on an elevated display rod.',
    detailsHeading: 'Specifications',
    detailsItems: [
      'Character: Tanjiro Kamado (Action Leaping Pose)',
      'Material: High-detail painted PVC & ABS matte finish',
      'Stand: Includes elevated matte black support rod & round base',
      'Display Ready: Sharp sculpted folds on haori and crisp forehead scar detail',
    ],
    shippingText:
      'Bubble-wrapped and double-boxed for damage-free delivery across India. 7-day replacement for transit damage.',
  },
  {
    id: 'goku-ui-aura-figure',
    slug: 'goku-ui-aura-figure',
    name: 'Ultra Instinct Goku — Aura',
    price: 1499,
    categories: ['anime', 'toys', 'new-in', 'all'],
    breadcrumb: ['Anime', 'Figures'],
    subType: 'Figures',
    cardImage: '/images/fig-goku-ui-aura.webp',
    gallery: [
      { src: '/images/fig-goku-ui-aura.webp', alt: 'Ultra Instinct Goku battle-damaged figure floating with crimson aura' },
      { src: '/images/fig-gogeta-blue.webp', alt: 'Pair with SSJ Blue Gogeta collector figure' },
    ],
    defaultColor: 'Battle Damaged',
    isBestSeller: true,
    isNewIn: true,
    description:
      'Tall battle-damaged Goku figurine suspended mid-float on a crystal-clear round acrylic base, sculpted with torn orange gi trousers, fierce shading, and translucent crimson aura flames.',
    detailsHeading: 'Specifications',
    detailsItems: [
      'Character: Goku (Ultra Instinct / Kaioken Aura Edition)',
      'Material: Painted solid PVC with translucent red aura effect parts',
      'Stand: Clear circular acrylic floating display base',
      'Finish: Crisp muscular battle-damage shading and matte paint',
    ],
    shippingText:
      'Double-boxed in protective cushioning. Dispatches within 24–48 hours nationwide.',
  },
  {
    id: 'tanjiro-stand-figure',
    slug: 'tanjiro-stand-figure',
    name: 'Tanjiro Kamado — Standing',
    price: 999,
    categories: ['anime', 'toys', 'new-in', 'all'],
    breadcrumb: ['Anime', 'Figures'],
    subType: 'Figures',
    cardImage: '/images/fig-tanjiro-stand.webp',
    gallery: [
      { src: '/images/fig-tanjiro-stand.webp', alt: 'Tanjiro Kamado standing upright with katana over shoulder' },
      { src: '/images/hero-drop-01.webp', alt: 'Tanjiro featured on Drop 01 banner' },
    ],
    defaultColor: 'Teal / Black',
    isNewIn: true,
    description:
      'Classic standing collectible Tanjiro Kamado figure resting his katana confidently across his right shoulder, finished in his signature teal-and-black checkered haori.',
    detailsHeading: 'Specifications',
    detailsItems: [
      'Character: Tanjiro Kamado (Standing Katana Pose)',
      'Material: High-grade painted PVC vinyl',
      'Base: Weighted matte black circular display stand',
      'Scale: Ideal shelf & desk centerpiece size',
    ],
    shippingText:
      'Carefully cushioned and boxed for safe delivery in 3–5 business days.',
  },
  {
    id: 'inosuke-hashibira-figure',
    slug: 'inosuke-hashibira-figure',
    name: 'Inosuke Hashibira Figure',
    price: 999,
    categories: ['anime', 'toys', 'new-in', 'all'],
    breadcrumb: ['Anime', 'Figures'],
    subType: 'Figures',
    cardImage: '/images/fig-inosuke.webp',
    gallery: [
      { src: '/images/fig-inosuke.webp', alt: 'Inosuke Hashibira shirtless boar mask PVC figure on black stand' },
    ],
    defaultColor: 'Boar Mask',
    isNewIn: true,
    description:
      'Sculpted collector figure of Inosuke Hashibira featuring his iconic wild boar mask, muscular battle physique, textured brown fur waist wrap, and yellow sash accents.',
    detailsHeading: 'Specifications',
    detailsItems: [
      'Character: Inosuke Hashibira',
      'Material: Matte painted PVC collectible',
      'Details: Textured fur belt, curved tusks, and matte black round base',
    ],
    shippingText:
      'Packed safely in protective foam and box. Dispatches in 24–48 hours.',
  },
  {
    id: 'zenitsu-agatsuma-figure',
    slug: 'zenitsu-agatsuma-figure',
    name: 'Zenitsu Agatsuma Figure',
    price: 1099,
    categories: ['anime', 'toys', 'new-in', 'all'],
    breadcrumb: ['Anime', 'Figures'],
    subType: 'Figures',
    cardImage: '/images/fig-zenitsu.webp',
    gallery: [
      { src: '/images/fig-zenitsu.webp', alt: 'Zenitsu Agatsuma yellow triangle haori PVC figure holding katana' },
    ],
    defaultColor: 'Thunder Yellow',
    isNewIn: true,
    description:
      'Real-stock studio cutout of our Zenitsu Agatsuma collectible figure in his vivid yellow-to-orange triangle haori, gripping his white-hilted katana ready to draw.',
    detailsHeading: 'Specifications',
    detailsItems: [
      'Character: Zenitsu Agatsuma',
      'Material: Painted PVC display figurine',
      'Base: Includes black round collector stand',
    ],
    shippingText:
      'Packed in protective wrap & sturdy outer box across India.',
  },
  {
    id: 'nezuko-kamado-figure',
    slug: 'nezuko-kamado-figure',
    name: 'Nezuko Kamado Figure',
    price: 999,
    categories: ['anime', 'toys', 'new-in', 'all'],
    breadcrumb: ['Anime', 'Figures'],
    subType: 'Figures',
    cardImage: '/images/fig-nezuko.webp',
    gallery: [
      { src: '/images/fig-nezuko.webp', alt: 'Nezuko Kamado pink kimono and black haori collectible figure' },
    ],
    defaultColor: 'Pink / Black',
    isNewIn: true,
    description:
      'Actual shelf photo cutout of our Nezuko Kamado collectible figure dressed in her pink geometric kimono, checkered sash, billowing black haori, and green bamboo muzzle.',
    detailsHeading: 'Specifications',
    detailsItems: [
      'Character: Nezuko Kamado',
      'Material: Painted PVC vinyl figurine',
      'Style: Dynamic flowing pose with detailed hair tips',
    ],
    shippingText:
      'Double-protected shipping nationwide in 3–5 business days.',
  },
  {
    id: 'ssj-blue-gogeta-figure',
    slug: 'ssj-blue-gogeta-figure',
    name: 'SSJ Blue Gogeta Figure',
    price: 1299,
    categories: ['anime', 'toys', 'new-in', 'all'],
    breadcrumb: ['Anime', 'Figures'],
    subType: 'Figures',
    cardImage: '/images/fig-gogeta-blue.webp',
    gallery: [
      { src: '/images/fig-gogeta-blue.webp', alt: 'Super Saiyan Blue Gogeta collector figurine in fusion vest' },
      { src: '/images/fig-goku-ui-aura.webp', alt: 'Display alongside Ultra Instinct Goku' },
    ],
    defaultColor: 'Cyan / White',
    isNewIn: true,
    description:
      'Commanding Super Saiyan Blue Gogeta collectible standing fists-clenched in the black-and-yellow Metamoran fusion vest, electric cyan hair, blue sash, and sculpted white pants.',
    detailsHeading: 'Specifications',
    detailsItems: [
      'Character: Super Saiyan Blue Gogeta',
      'Material: Solid painted matte PVC collectible',
      'Height: Desk & shelf centerpiece display scale',
    ],
    shippingText:
      'Double-boxed safely with protective padding across India.',
  },

  /* =========================================================================
   * TEMPORARY CLOTHING & BAGS (KEPT AS REQUESTED)
   * ========================================================================= */
  {
    id: 'ronin-oversized-tee',
    slug: 'ronin-oversized-tee',
    name: 'Ronin Oversized Tee',
    price: 899,
    categories: ['anime', 'men', 'all'],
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
    id: 'tokyo-crewneck',
    slug: 'tokyo-crewneck',
    name: 'Tokyo Oversized Crew',
    price: 1199,
    categories: ['women', 'all'],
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
    id: 'utility-sling-bag',
    slug: 'utility-sling-bag',
    name: 'Utility Sling Bag',
    price: 799,
    categories: ['men', 'women', 'all'],
    breadcrumb: ['Accessories', 'Bags'],
    subType: 'Accessories',
    cardImage: '/images/prod-sling-bag.webp',
    gallery: [
      { src: '/images/prod-sling-bag.webp', alt: 'Black Utility Sling Bag with Smarty Stylo woven patch' },
      { src: '/images/prod-sling-bag.webp', alt: 'Utility Sling Bag front pocket detail' },
    ],
    defaultColor: 'Black',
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
    id: 'manga-tote',
    slug: 'manga-tote',
    name: 'Manga Tote',
    price: 499,
    categories: ['anime', 'women', 'all'],
    breadcrumb: ['Anime', 'Accessories'],
    subType: 'Accessories',
    cardImage: '/images/prod-manga-tote.webp',
    gallery: [
      { src: '/images/prod-manga-tote.webp', alt: 'Natural cream canvas Manga Tote bag with ink eyes panel' },
      { src: '/images/cat-women.webp', alt: 'Styled shoulder tote look', objectPosition: 'top' },
    ],
    defaultColor: 'Natural Cream',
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
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'drop-01',
    eyebrow: 'NEW IN  /  REAL STOCK DROP',
    title: 'The weekly\ndrop.',
    ctaLabel: 'Shop new in',
    ctaHref: '/new-in',
    theme: 'orange',
    image: '/images/hero-drop-01.webp',
    hotspots: [
      {
        productSlug: 'pro-wireless-earbuds',
        label: 'Pro Wireless Earbuds',
        price: 1499,
        image: '/images/tech-pro-buds.webp',
        xPercent: 68.0,
        yPercent: 67.5,
      },
      {
        productSlug: 'watch-x-dual-band',
        label: 'Watch X Dual-Band',
        price: 1699,
        image: '/images/tech-watch-x.webp',
        xPercent: 77.5,
        yPercent: 66.0,
      },
      {
        productSlug: 'tanjiro-stand-figure',
        label: 'Tanjiro Kamado',
        price: 999,
        image: '/images/fig-tanjiro-stand.webp',
        xPercent: 90.0,
        yPercent: 52.0,
      },
    ],
  },
  {
    id: 'drop-02',
    eyebrow: 'TECH  /  AUDIO & WATCHES',
    title: 'Audio\ngear.',
    ctaLabel: 'Shop tech',
    ctaHref: '/tech',
    theme: 'blue',
    image: '/images/promo-audio.webp',
  },
  {
    id: 'drop-03',
    eyebrow: 'ANIME  /  COLLECTIBLES',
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
