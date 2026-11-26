/**
 * Product and company branding in one place.
 * Colours live in src/index.css (--color-brand-* scale).
 * Banner photos live in public/brand/. Replace them with official Lodha photography any time;
 * keep `credit` accurate (the current ones are CC BY-SA from Wikimedia Commons and require attribution).
 * To use the official company logo, save it as public/brand/logo.svg.
 */
export interface HeroPhoto { src: string; alt: string; credit: string; creditUrl: string; position?: string }

const base = import.meta.env.BASE_URL // '/' in dev, './' for the shareable build

/**
 * Shareable builds (VITE_BRAND=neutral) carry no company name, logo or company photos;
 * the Lodha-branded build stays local.
 */
const neutral = import.meta.env.VITE_BRAND === 'neutral'

const lodha = {
  product: 'Quality 360',
  company: 'Lodha',
  tagline: 'Site quality, inspections & knowledge',
  logoUrl: `${base}brand/logo.svg`,
  heroPhotos: [
    {
      src: `${base}brand/hero-1.jpg`,
      alt: 'Lodha Altamount tower above the Mumbai skyline and coast',
      credit: 'Lodha Altamount · Lodha Luxury, CC BY-SA 4.0, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Lodha_Altamount_-_An_epitome_of_luxury.jpg',
      position: '50% 35%',
    },
    {
      src: `${base}brand/hero-2.jpg`,
      alt: 'Lodha Belleza high-rise apartments under construction with tower cranes',
      credit: 'Lodha Belleza · Adityamadhav83, CC BY-SA 3.0, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Lodha_Belleza_High-rise_Apartments_02.jpg',
      position: '50% 40%',
    },
    {
      src: `${base}brand/hero-3.jpg`,
      alt: 'Lodha World One and World Towers under construction in Mumbai',
      credit: 'World One · Smokingsingh, CC BY-SA 3.0, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:World_One_4.jpg',
      position: '50% 45%',
    },
  ] as HeroPhoto[],
}

const generic = {
  product: 'Inspection & Knowledge Hub',
  company: 'Quality 360',
  tagline: 'Site quality, inspections & knowledge',
  logoUrl: '',
  // Construction photography without company names or signage visible.
  heroPhotos: [
    {
      src: `${base}brand/hero-2.jpg`,
      alt: 'High-rise apartment towers under construction with tower cranes',
      credit: 'Photo: Adityamadhav83, CC BY-SA 3.0, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Lodha_Belleza_High-rise_Apartments_02.jpg',
      position: '50% 40%',
    },
    {
      src: `${base}brand/hero-3.jpg`,
      alt: 'Residential towers under construction in Mumbai',
      credit: 'Photo: Smokingsingh, CC BY-SA 3.0, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:World_One_4.jpg',
      position: '50% 45%',
    },
  ] as HeroPhoto[],
}

export const brand = neutral ? generic : lodha
