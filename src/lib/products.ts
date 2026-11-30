import auraOriginal from "@/assets/uploads/aura-original.jpg.asset.json";
import ishalOriginal from "@/assets/uploads/ishal-original.jpg.asset.json";
import auraWater from "@/assets/uploads/aura-water.jpg.asset.json";
import auraPresentation from "@/assets/uploads/aura-presentation.jpg.asset.json";
import auraCloseup from "@/assets/uploads/aura-closeup.jpg.asset.json";
import auraWatch from "@/assets/uploads/aura-watch.jpg.asset.json";
import ishalWater from "@/assets/uploads/ishal-water.jpg.asset.json";
import ishalPresentation from "@/assets/uploads/ishal-presentation.jpg.asset.json";
import ishalHeroPoster from "@/assets/uploads/ishal-hero-poster.jpg.asset.json";
import auraSplashGallery from "@/assets/uploads/aura-splash-gallery.jpg.asset.json";
import ishalUnderwaterGallery from "@/assets/uploads/ishal-underwater-gallery.jpg.asset.json";
import brandFilm from "@/assets/uploads/brand-film.mp4.asset.json";
import brandFilmWebm from "@/assets/uploads/brand-film.webm.asset.json";
import heroPoster from "@/assets/hero-poster.jpg";
import amberWave from "@/assets/amber-wave.jpg";

const auraImg = auraOriginal.url;
const ishalImg = ishalOriginal.url;

export type GalleryImage = { src: string; alt: string; caption: string; pendingOriginal?: boolean };
export type ProductSize = "30ml" | "50ml";
export type ProductVariant = { size: ProductSize; mrp: number; price: number };

export type Product = {
  slug: "aura" | "ishal";
  name: string;
  shortName: string;
  size: ProductSize;
  mrp: number;
  price: number;
  variants: ProductVariant[];
  image: string;
  tagline: string;
  description: string;
  highlights: string[];
  gallery: GalleryImage[];
  inStock: boolean;
};

/** Uploaded brand photos are used unchanged across all shopping views. */
export const PRODUCTS: Record<Product["slug"], Product> = {
  aura: {
    slug: "aura",
    name: "VIP PERFUME AURA",
    shortName: "Aura",
    size: "50ml",
    mrp: 900,
    price: 450,
    variants: [
      { size: "30ml", mrp: 700, price: 350 },
      { size: "50ml", mrp: 900, price: 450 },
    ],
    image: auraImg,
    tagline: "Bold opening. Warm, memorable character.",
    description:
      "Aura is a distinctive premium fragrance with a bold opening that settles into a warm, memorable character — crafted for those who want to leave a lasting impression.",
    highlights: [
      "Bold, confident opening",
      "Warm, memorable dry-down",
      "Elegant black-and-gold presentation",
      "50ml Eau de Parfum format",
    ],
    gallery: [
      { src: auraImg, alt: "VIP Perfume Aura bottle and box", caption: "Bottle & box" },
      { src: auraWater.url, alt: "VIP Perfume Aura bottle on dark water", caption: "On water" },
      { src: auraPresentation.url, alt: "VIP Perfume Aura in its presentation box", caption: "Presentation box" },
      { src: auraCloseup.url, alt: "VIP Perfume Aura bottle micro close-up", caption: "Micro close-up" },
      { src: auraWatch.url, alt: "VIP Perfume Aura bottle and box with a watch", caption: "Bottle, box & watch" },
    ],
    inStock: true,
  },
  ishal: {
    slug: "ishal",
    name: "VIP PERFUME ISHAL",
    shortName: "Ishal",
    size: "50ml",
    mrp: 900,
    price: 450,
    variants: [
      { size: "30ml", mrp: 700, price: 350 },
      { size: "50ml", mrp: 900, price: 450 },
    ],
    image: ishalImg,
    tagline: "Distinctive character in black and gold.",
    description:
      "Ishal is a distinctive fragrance presented in elegant black-and-gold packaging — a refined companion for everyday sophistication and special evenings alike.",
    highlights: [
      "Distinctive signature character",
      "Elegant black-and-gold packaging",
      "Ideal for gifting",
      "50ml Eau de Parfum format",
    ],
    gallery: [
      { src: ishalImg, alt: "VIP Perfume Ishal bottle and box", caption: "Bottle & box" },
      { src: ishalWater.url, alt: "VIP Perfume Ishal bottle on golden water", caption: "On water" },
      { src: ishalPresentation.url, alt: "VIP Perfume Ishal in its presentation box", caption: "Presentation box" },
      { src: auraSplashGallery.url, alt: "VIP Perfume Aura bottle and box with a water splash on a white background", caption: "Water splash" },
      { src: ishalUnderwaterGallery.url, alt: "VIP Perfume bottle underwater among bubbles and coral", caption: "Underwater" },
    ],
    inStock: true,
  },
};

export const PRODUCT_LIST = Object.values(PRODUCTS);

export function getProductVariant(product: Product, size: ProductSize): ProductVariant {
  return product.variants.find((variant) => variant.size === size) ?? {
    size: product.size,
    mrp: product.mrp,
    price: product.price,
  };
}

export const displaySize = (size: ProductSize) => size === "30ml" ? "30 ml" : "50 ml";

export const discountPct = (p: Pick<ProductVariant, "mrp" | "price">) => Math.round(((p.mrp - p.price) / p.mrp) * 100);

export const formatINR = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

/** Pricing rules. Prices are GST-inclusive; shipping is free (confirm with brand). */
export const SHIPPING_FEE = 0;
export const GST_RATE = 0.18;

export function cartTotals(items: { mrp: number; price: number; qty: number }[]) {
  const mrpTotal = items.reduce((s, i) => s + i.mrp * i.qty, 0);
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = items.length ? SHIPPING_FEE : 0;
  const total = subtotal + shipping;
  const gstIncluded = Math.round(total - total / (1 + GST_RATE));
  return { mrpTotal, subtotal, savings: mrpTotal - subtotal, shipping, gstIncluded, total };
}

export const CONTACT = {
  phone: "7893393679",
  phoneIntl: "+917893393679",
  whatsapp: "https://wa.me/917893393679",
  instagram: "https://www.instagram.com/vipperfume.india?xtok=MXVneHMzajk0MHY3OQ==",
  amazon: "https://amzn.in/d/0cLmjadw",
};

export const FLIPKART_PRODUCT_URL = "https://dl.flipkart.com/s/2n1G!gNNNN";

export const ASSETS = { heroPoster, amberWave, brandFilm: brandFilm.url, brandFilmWebm: brandFilmWebm.url, filmPoster: ishalHeroPoster.url };
