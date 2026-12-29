export interface MediaEntry {
  w: number;
  h: number;
  smallW: number;
  fullW: number;
}

const MEDIA_META: Record<string, MediaEntry> = {
  // Category & editorial banners
  'cat-anime': { w: 640, h: 716, smallW: 360, fullW: 640 },
  'cat-men': { w: 640, h: 685, smallW: 360, fullW: 640 },
  'cat-tech': { w: 640, h: 712, smallW: 360, fullW: 640 },
  'cat-toys': { w: 640, h: 705, smallW: 360, fullW: 640 },
  'cat-women': { w: 640, h: 709, smallW: 360, fullW: 640 },
  'hero-drop-01': { w: 1596, h: 543, smallW: 960, fullW: 1596 },
  'hero-drop-01-mobile': { w: 820, h: 506, smallW: 480, fullW: 820 },
  'promo-anime': { w: 1040, h: 339, smallW: 560, fullW: 1040 },
  'promo-audio': { w: 1040, h: 348, smallW: 560, fullW: 1040 },

  // Kept clothing & bags
  'prod-earbuds': { w: 840, h: 611, smallW: 420, fullW: 840 },
  'prod-earbuds-black': { w: 840, h: 611, smallW: 420, fullW: 840 },
  'prod-earbuds-desk': { w: 720, h: 720, smallW: 420, fullW: 720 },
  'prod-manga-tote': { w: 760, h: 799, smallW: 420, fullW: 760 },
  'prod-ronin-model': { w: 840, h: 778, smallW: 420, fullW: 840 },
  'prod-ronin-tee': { w: 760, h: 764, smallW: 420, fullW: 760 },
  'prod-silver-headphones': { w: 760, h: 420, smallW: 420, fullW: 760 },
  'prod-sling-bag': { w: 760, h: 633, smallW: 420, fullW: 760 },

  // New real tech, audio, mics & watches
  'tech-pro-buds': { w: 840, h: 840, smallW: 420, fullW: 840 },
  'tech-neckband-red': { w: 840, h: 840, smallW: 420, fullW: 840 },
  'tech-nirvana-blue': { w: 840, h: 840, smallW: 420, fullW: 840 },
  'tech-watch-x': { w: 840, h: 840, smallW: 420, fullW: 840 },
  'tech-series-11': { w: 840, h: 840, smallW: 420, fullW: 840 },
  'tech-q8-mic': { w: 840, h: 840, smallW: 420, fullW: 840 },
  'tech-f15-mic': { w: 840, h: 840, smallW: 420, fullW: 840 },
  'watch-chronograph-black': { w: 840, h: 840, smallW: 420, fullW: 840 },

  // New real anime figures
  'fig-tanjiro-leap': { w: 840, h: 840, smallW: 420, fullW: 840 },
  'fig-tanjiro-stand': { w: 840, h: 840, smallW: 420, fullW: 840 },
  'fig-inosuke': { w: 840, h: 840, smallW: 420, fullW: 840 },
  'fig-zenitsu': { w: 840, h: 840, smallW: 420, fullW: 840 },
  'fig-nezuko': { w: 840, h: 840, smallW: 420, fullW: 840 },
  'fig-goku-ui-aura': { w: 840, h: 840, smallW: 420, fullW: 840 },
  'fig-gogeta-blue': { w: 840, h: 840, smallW: 420, fullW: 840 },
};

export interface ResolvedMedia {
  avifSrcSet: string;
  webpSrcSet: string;
  fallbackSrc: string;
  smallWebp: string;
  smallAvif: string;
  width?: number;
  height?: number;
}

export function normalizeImagePath(src: string): string {
  return src.replace(/\.png$/i, '.webp');
}

function getStem(src: string): string | null {
  const match = src.match(/\/images\/([a-z0-9-]+)\.(?:png|webp|avif)$/i);
  return match ? match[1] : null;
}

export function resolveMedia(src: string): ResolvedMedia {
  const stem = getStem(src);
  const meta = stem ? MEDIA_META[stem] : undefined;
  if (!stem || !meta) {
    const clean = normalizeImagePath(src);
    return {
      avifSrcSet: '',
      webpSrcSet: '',
      fallbackSrc: clean,
      smallWebp: clean,
      smallAvif: clean,
    };
  }

  return {
    avifSrcSet: `/images/${stem}-${meta.smallW}w.avif ${meta.smallW}w, /images/${stem}.avif ${meta.fullW}w`,
    webpSrcSet: `/images/${stem}-${meta.smallW}w.webp ${meta.smallW}w, /images/${stem}.webp ${meta.fullW}w`,
    fallbackSrc: `/images/${stem}.webp`,
    smallWebp: `/images/${stem}-${meta.smallW}w.webp`,
    smallAvif: `/images/${stem}-${meta.smallW}w.avif`,
    width: meta.w,
    height: meta.h,
  };
}

export function getThumbSrc(src: string): string {
  return resolveMedia(src).smallWebp;
}
