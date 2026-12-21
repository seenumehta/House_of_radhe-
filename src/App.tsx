import heroImg from './assets/hero.jpg';
import faceWashImg from './assets/face-wash.jpg';
import cleansingMilkImg from './assets/cleansing-milk.jpg';
import moisturiserImg from './assets/moisturiser.jpg';
import brighteningSoapImg from './assets/brightening-soap.jpg';
import deTanSoapImg from './assets/de-tan-soap.jpg';
import deTanScrubImg from './assets/de-tan-scrub.jpg';
import shampooImg from './assets/shampoo.jpg';
import philosophyImg from './assets/philosophy.jpg';

import React, { useState, useEffect, useMemo } from 'react';
import {
  Search,
  User,
  Heart,
  ShoppingBag,
  Menu,
  X,
  ChevronRight,
  ChevronDown,
  ChevronLeft,
  Plus,
  Minus,
  Trash2,
  Eye,
  Sparkles,
  Leaf,
  ShieldCheck,
  Clock,
  Check,
  ArrowRight,
  MessageCircle,
  Mail,
  MapPin,
  Phone,
  Instagram,
  SlidersHorizontal,
  Tag,
  Package,
  Truck,
  Info,
  Code2,
  ExternalLink,
  AlertCircle,
} from 'lucide-react';

// ============================================================================
// EDITABLE STOREFRONT CONFIGURATION (House of Radhe — Vellora Beaut)
// Update pricing, MRP, discounts, contact details, and gateway keys here.
// ============================================================================
const STORE_CONFIG = {
  companyName: 'House of Radhe',
  brandName: 'Vellora Beaut',
  tagline: 'Your Skin. Your Glow. Your Vellora.',
  currency: 'INR',
  currencySymbol: '₹',
  freeShippingThreshold: 999,
  standardShippingFee: 79,
  showOriginalPriceAndDiscount: false, // Set true once final MRP & offers are configured
  limitedOfferConfigured: false, // Only renders limited-time banner when configured
  whatsappBusinessNumber: '910000000000', // Replace with official WhatsApp Business number
  whatsappDisplayNumber: '+91 [To be updated]',
  supportEmail: 'care@vellorabeaut.in', // Configurable business email
  officeLocation: 'India (Registered address to be updated)',
  instagramHandle: '@vellorabeaut',
  // Configurable promo codes for cart preview
  coupons: {
    VELLORA10: { percent: 10, label: '10% off (Configurable Preview Code)' },
    WELCOME15: { percent: 15, label: '15% off (Configurable Preview Code)' },
  } as Record<string, { percent: number; label: string }>,
  // Integration readiness hooks (no live charges simulated)
  integrations: {
    razorpay: { status: 'Architecture Ready', keyId: 'rzp_live_TO_BE_CONFIGURED' },
    ecommerceBackend: { status: 'Headless / Shopify Storefront API Ready', domain: 'vellorabeaut.myshopify.com' },
    whatsappBusiness: { status: 'Configurable Click-to-Chat Ready' },
    shippingTracking: { status: 'Shiprocket / Delhivery Webhook Ready' },
  },
};

// ============================================================================
// TYPES
// ============================================================================
type CategoryId = 'all' | 'face-care' | 'bath-body' | 'hair-care' | 'essentials' | 'combos';

type ConcernId =
  | 'dull-skin'
  | 'uneven-tone'
  | 'tanning'
  | 'dryness'
  | 'excess-oil'
  | 'hair-fall';

type PageView =
  | { type: 'home' }
  | { type: 'shop'; category: CategoryId; concern?: ConcernId }
  | { type: 'product'; slug: string }
  | { type: 'combos' }
  | { type: 'about' }
  | { type: 'contact' }
  | { type: 'policy'; policyId: 'shipping' | 'returns' | 'privacy' | 'terms' | 'faqs' };

interface Product {
  id: string;
  slug: string;
  name: string;
  category: 'face-care' | 'bath-body' | 'hair-care';
  categoryLabel: string;
  isEssential: boolean;
  isBestseller: boolean;
  isNewArrival?: boolean;
  productType: string;
  shortDescription: string;
  focus: string;
  // Editable INR price for interactive storefront & cart calculations
  price: number;
  mrp: number | null; // Null until finalized; displays "MRP: To be updated"
  image: string;
  gallery: string[];
  altText: string;
  concerns: ConcernId[];
  highlights: string[];
  // Honest editable placeholders (no invented formulation data)
  ingredients: string;
  netQuantity: string;
  howToUse: string;
  suitableFor: string;
  suitableLabel: 'Suitable Skin Type' | 'Suitable Hair & Scalp Type';
  benefits: string;
  mrpStatus: string;
  faqs: { q: string; a: string }[];
  relatedIds: string[];
  seoTitle: string;
  seoDescription: string;
}

interface ComboBundle {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  productIds: string[];
  price: number;
  image: string;
  routineSteps: string[];
}

interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  subtitle: string;
  slug?: string;
  isCombo?: boolean;
}

// ============================================================================
// MEDIA ASSETS (Embedded locally from curated Vellora Beaut studio shoots)
// ============================================================================
const IMAGES = {
  hero: heroImg,
  faceWash: faceWashImg,
  cleansingMilk: cleansingMilkImg,
  moisturiser: moisturiserImg,
  brighteningSoap: brighteningSoapImg,
  deTanSoap: deTanSoapImg,
  deTanScrub: deTanScrubImg,
  shampoo: shampooImg,
  philosophy: philosophyImg,
};

// ============================================================================
// INITIAL PRODUCT CATALOGUE (7 Core Products — Strict Grounded Placeholders)
// ============================================================================
const PRODUCTS: Product[] = [
  {
    id: 'vb-vc-facewash',
    slug: 'vitamin-c-niacinamide-face-wash',
    name: 'Vitamin C & Niacinamide Face Wash',
    category: 'face-care',
    categoryLabel: 'Face Care',
    isEssential: true,
    isBestseller: true,
    isNewArrival: true,
    productType: 'Daily face cleanser',
    shortDescription: 'Cleansing and brightening-focused daily face wash for refreshed skin.',
    focus: 'Cleansing and brightening-focused skincare.',
    price: 399,
    mrp: null,
    image: IMAGES.faceWash,
    gallery: [IMAGES.faceWash, IMAGES.philosophy, IMAGES.hero],
    altText: 'Vellora Beaut Vitamin C and Niacinamide Face Wash frosted pump bottle on travertine stone',
    concerns: ['dull-skin', 'uneven-tone', 'excess-oil'],
    highlights: [
      'Product Type: Daily face cleanser',
      'Core Focus: Cleansing and brightening-focused skincare',
      'Designed for everyday morning and evening facial cleansing rituals',
    ],
    ingredients: 'To be updated.',
    netQuantity: 'To be updated.',
    howToUse: 'To be updated.',
    suitableFor: 'To be confirmed.',
    suitableLabel: 'Suitable Skin Type',
    benefits: 'Pending formulation confirmation.',
    mrpStatus: 'To be updated.',
    faqs: [
      {
        q: 'Can this face wash be used daily?',
        a: 'It is positioned as a daily face cleanser. Exact usage frequency and directions will be updated upon final formulation confirmation.',
      },
      {
        q: 'Where can I view the full ingredient list?',
        a: 'Full INCI ingredient disclosures and net quantity details are marked as "To be updated" and will be published prior to live launch.',
      },
      {
        q: 'Which skincare concerns does it align with?',
        a: 'It is curated for cleansing and brightening-focused routines, including dull-looking skin, uneven skin tone, and everyday excess oil cleansing.',
      },
    ],
    relatedIds: ['vb-cleansing-milk', 'vb-moisturiser', 'vb-brightening-soap'],
    seoTitle: 'Vitamin C & Niacinamide Face Wash | Vellora Beaut by House of Radhe',
    seoDescription: 'Discover Vellora Beaut Vitamin C & Niacinamide Face Wash — a daily face cleanser crafted for cleansing and brightening-focused skincare routines in India.',
  },
  {
    id: 'vb-cleansing-milk',
    slug: 'cleansing-milk',
    name: 'Cleansing Milk',
    category: 'face-care',
    categoryLabel: 'Face Care',
    isEssential: true,
    isBestseller: false,
    isNewArrival: true,
    productType: 'Gentle cleansing product',
    shortDescription: 'Gentle cleansing milk for removing everyday impurities and makeup.',
    focus: 'Removing everyday impurities and makeup.',
    price: 349,
    mrp: null,
    image: IMAGES.cleansingMilk,
    gallery: [IMAGES.cleansingMilk, IMAGES.philosophy, IMAGES.hero],
    altText: 'Vellora Beaut gentle Cleansing Milk matte ivory bottle with creamy texture dish',
    concerns: ['dryness'],
    highlights: [
      'Product Type: Gentle cleansing product',
      'Core Focus: Removing everyday impurities and makeup',
      'Thoughtfully designed as a gentle first-step cleanse in your daily ritual',
    ],
    ingredients: 'To be updated.',
    netQuantity: 'To be updated.',
    howToUse: 'To be updated.',
    suitableFor: 'To be confirmed.',
    suitableLabel: 'Suitable Skin Type',
    benefits: 'Pending formulation confirmation.',
    mrpStatus: 'To be updated.',
    faqs: [
      {
        q: 'What is the primary role of Vellora Beaut Cleansing Milk?',
        a: 'It is a gentle cleansing product focused on removing everyday impurities and makeup as part of a calm skincare routine.',
      },
      {
        q: 'Should I follow it with a moisturiser?',
        a: 'Pairing a gentle cleanse with our Daily Face Moisturiser helps round out a simple everyday routine. Detailed step-by-step directions are to be updated.',
      },
    ],
    relatedIds: ['vb-vc-facewash', 'vb-moisturiser', 'vb-brightening-soap'],
    seoTitle: 'Gentle Cleansing Milk for Makeup & Impurities | Vellora Beaut',
    seoDescription: 'Explore Vellora Beaut Cleansing Milk — a gentle facial cleansing product designed for removing everyday impurities and makeup.',
  },
  {
    id: 'vb-moisturiser',
    slug: 'daily-face-moisturiser',
    name: 'Moisturiser',
    category: 'face-care',
    categoryLabel: 'Face Care',
    isEssential: true,
    isBestseller: true,
    productType: 'Daily face moisturiser',
    shortDescription: 'Daily face moisturiser focused on hydration and skin nourishment.',
    focus: 'Hydration and skin nourishment.',
    price: 449,
    mrp: null,
    image: IMAGES.moisturiser,
    gallery: [IMAGES.moisturiser, IMAGES.philosophy, IMAGES.hero],
    altText: 'Vellora Beaut Daily Face Moisturiser in frosted sage green glass jar with champagne gold lid',
    concerns: ['dryness'],
    highlights: [
      'Product Type: Daily face moisturiser',
      'Core Focus: Hydration and skin nourishment',
      'An everyday essential designed to fit seamlessly into morning and night routines',
    ],
    ingredients: 'To be updated.',
    netQuantity: 'To be updated.',
    howToUse: 'To be updated.',
    suitableFor: 'To be confirmed.',
    suitableLabel: 'Suitable Skin Type',
    benefits: 'Pending formulation confirmation.',
    mrpStatus: 'To be updated.',
    faqs: [
      {
        q: 'What is this moisturiser designed for?',
        a: 'It is a daily face moisturiser focused on hydration and skin nourishment.',
      },
      {
        q: 'Is the full ingredient list available?',
        a: 'Complete ingredient disclosures, skin type confirmation, and net quantity details are currently marked as "To be updated" ahead of final launch.',
      },
    ],
    relatedIds: ['vb-vc-facewash', 'vb-cleansing-milk', 'vb-brightening-soap'],
    seoTitle: 'Daily Face Moisturiser for Hydration & Nourishment | Vellora Beaut',
    seoDescription: 'Shop Vellora Beaut Daily Face Moisturiser — thoughtfully curated for everyday hydration and skin nourishment.',
  },
  {
    id: 'vb-brightening-soap',
    slug: 'skin-brightening-soap',
    name: 'Skin Brightening Soap',
    category: 'bath-body',
    categoryLabel: 'Bath & Body',
    isEssential: true,
    isBestseller: true,
    productType: 'Bathing soap',
    shortDescription: 'Everyday bathing soap crafted for cleansing and brighter-looking skin.',
    focus: 'Cleansing and brighter-looking skin.',
    price: 249,
    mrp: null,
    image: IMAGES.brighteningSoap,
    gallery: [IMAGES.brighteningSoap, IMAGES.hero, IMAGES.philosophy],
    altText: 'Vellora Beaut Skin Brightening Soap bars stacked on fluted travertine stone dish',
    concerns: ['dull-skin', 'uneven-tone'],
    highlights: [
      'Product Type: Bathing soap',
      'Core Focus: Cleansing and brighter-looking skin',
      'Elevates daily bathing into a mindful, accessible self-care ritual',
    ],
    ingredients: 'To be updated.',
    netQuantity: 'To be updated.',
    howToUse: 'To be updated.',
    suitableFor: 'To be confirmed.',
    suitableLabel: 'Suitable Skin Type',
    benefits: 'Pending formulation confirmation.',
    mrpStatus: 'To be updated.',
    faqs: [
      {
        q: 'What is the focus of the Skin Brightening Soap?',
        a: 'It is a bathing soap focused on everyday cleansing and brighter-looking skin.',
      },
      {
        q: 'Can it be paired with other Vellora Beaut body care products?',
        a: 'Yes, it fits naturally into a bath and body routine alongside our De-Tan Scrub or De-Tan Soap depending on your personal care needs.',
      },
    ],
    relatedIds: ['vb-detan-soap', 'vb-detan-scrub', 'vb-vc-facewash'],
    seoTitle: 'Skin Brightening Soap | Luxury Bath & Body Care | Vellora Beaut',
    seoDescription: 'Experience Vellora Beaut Skin Brightening Soap — a daily bathing soap focused on cleansing and brighter-looking skin.',
  },
  {
    id: 'vb-detan-soap',
    slug: 'de-tan-soap',
    name: 'De-Tan Soap',
    category: 'bath-body',
    categoryLabel: 'Bath & Body',
    isEssential: false,
    isBestseller: true,
    productType: 'Bathing soap',
    shortDescription: 'Bathing soap focused on cleansing and reducing the appearance of tanning.',
    focus: 'Cleansing and reducing the appearance of tanning.',
    price: 269,
    mrp: null,
    image: IMAGES.deTanSoap,
    gallery: [IMAGES.deTanSoap, IMAGES.hero, IMAGES.philosophy],
    altText: 'Vellora Beaut De-Tan Soap bar in warm clay beige resting on travertine plinth',
    concerns: ['tanning'],
    highlights: [
      'Product Type: Bathing soap',
      'Core Focus: Cleansing and reducing the appearance of tanning',
      'Designed for regular bath routines after everyday sun exposure',
    ],
    ingredients: 'To be updated.',
    netQuantity: 'To be updated.',
    howToUse: 'To be updated.',
    suitableFor: 'To be confirmed.',
    suitableLabel: 'Suitable Skin Type',
    benefits: 'Pending formulation confirmation.',
    mrpStatus: 'To be updated.',
    faqs: [
      {
        q: 'Who is the De-Tan Soap intended for?',
        a: 'It is a bathing soap created for everyday cleansing with a focus on reducing the appearance of tanning.',
      },
      {
        q: 'How does it pair with the De-Tan Scrub?',
        a: 'Use the De-Tan Soap as part of your regular bathing routine and pair with the De-Tan Scrub when exfoliating dead skin cells. Exact usage instructions are to be updated.',
      },
    ],
    relatedIds: ['vb-detan-scrub', 'vb-brightening-soap', 'vb-moisturiser'],
    seoTitle: 'De-Tan Soap for Daily Cleansing | Vellora Beaut India',
    seoDescription: 'Discover Vellora Beaut De-Tan Soap — a thoughtfully crafted bathing soap focused on cleansing and reducing the appearance of tanning.',
  },
  {
    id: 'vb-detan-scrub',
    slug: 'de-tan-scrub',
    name: 'De-Tan Scrub',
    category: 'bath-body',
    categoryLabel: 'Bath & Body',
    isEssential: false,
    isBestseller: false,
    isNewArrival: true,
    productType: 'Exfoliating body scrub',
    shortDescription: 'Exfoliating body scrub for removing dead skin cells and improving skin texture.',
    focus: 'Removing dead skin cells and improving skin texture.',
    price: 499,
    mrp: null,
    image: IMAGES.deTanScrub,
    gallery: [IMAGES.deTanScrub, IMAGES.philosophy, IMAGES.hero],
    altText: 'Vellora Beaut De-Tan Scrub in deep forest green glass jar with wooden scoop on stone',
    concerns: ['tanning', 'dull-skin'],
    highlights: [
      'Product Type: Exfoliating body scrub',
      'Core Focus: Removing dead skin cells and improving skin texture',
      'Complements daily bathing soaps as part of a body-polishing ritual',
    ],
    ingredients: 'To be updated.',
    netQuantity: 'To be updated.',
    howToUse: 'To be updated.',
    suitableFor: 'To be confirmed.',
    suitableLabel: 'Suitable Skin Type',
    benefits: 'Pending formulation confirmation.',
    mrpStatus: 'To be updated.',
    faqs: [
      {
        q: 'What does the De-Tan Scrub focus on?',
        a: 'It is an exfoliating body scrub focused on removing dead skin cells and improving skin texture.',
      },
      {
        q: 'Where can I check net quantity and exfoliant details?',
        a: 'Exact formulation details, net quantity, and directions for use are marked as "To be updated" and will be published once finalized.',
      },
    ],
    relatedIds: ['vb-detan-soap', 'vb-brightening-soap', 'vb-moisturiser'],
    seoTitle: 'De-Tan Body Scrub for Smoother Texture | Vellora Beaut',
    seoDescription: 'Explore Vellora Beaut De-Tan Scrub — an exfoliating body scrub focused on removing dead skin cells and improving skin texture.',
  },
  {
    id: 'vb-antihairfall-shampoo',
    slug: 'anti-hair-fall-shampoo',
    name: 'Anti-Hair Fall Shampoo',
    category: 'hair-care',
    categoryLabel: 'Hair Care',
    isEssential: true,
    isBestseller: true,
    productType: 'Hair cleansing shampoo',
    shortDescription: 'Hair and scalp cleansing shampoo with a hair-fall-care positioning.',
    focus: 'Hair and scalp cleansing with a hair-fall-care positioning.',
    price: 499,
    mrp: null,
    image: IMAGES.shampoo,
    gallery: [IMAGES.shampoo, IMAGES.philosophy, IMAGES.hero],
    altText: 'Vellora Beaut Anti-Hair Fall Shampoo in tall frosted forest green bottle with gold pump',
    concerns: ['hair-fall'],
    highlights: [
      'Product Type: Hair cleansing shampoo',
      'Core Focus: Hair and scalp cleansing with a hair-fall-care positioning',
      'Formulated for modern everyday haircare rituals',
    ],
    ingredients: 'To be updated.',
    netQuantity: 'To be updated.',
    howToUse: 'To be updated.',
    suitableFor: 'To be confirmed.',
    suitableLabel: 'Suitable Hair & Scalp Type',
    benefits: 'Pending formulation confirmation.',
    mrpStatus: 'To be updated.',
    faqs: [
      {
        q: 'What is the positioning of the Anti-Hair Fall Shampoo?',
        a: 'It is a hair cleansing shampoo designed for hair and scalp cleansing with a hair-fall-care positioning.',
      },
      {
        q: 'Are clinical or dermatological claims made for this product?',
        a: 'No. Vellora Beaut maintains transparent communication and does not display unverified clinical or certification claims.',
      },
    ],
    relatedIds: ['vb-vc-facewash', 'vb-moisturiser', 'vb-brightening-soap'],
    seoTitle: 'Anti-Hair Fall Shampoo | Hair & Scalp Care | Vellora Beaut',
    seoDescription: 'Discover Vellora Beaut Anti-Hair Fall Shampoo — crafted for gentle hair and scalp cleansing with a hair-fall-care positioning.',
  },
];

// ============================================================================
// CURATED ROUTINES & COMBOS (Built strictly from the 7 core products)
// ============================================================================
const COMBO_BUNDLES: ComboBundle[] = [
  {
    id: 'combo-face-ritual',
    slug: 'everyday-face-care-ritual',
    name: 'The Everyday Face Care Ritual',
    subtitle: '3-Step Cleanse & Nourish Kit',
    description:
      'A balanced face care routine pairing gentle impurity removal, brightening-focused daily cleansing, and everyday hydration.',
    productIds: ['vb-cleansing-milk', 'vb-vc-facewash', 'vb-moisturiser'],
    price: 1149,
    image: IMAGES.philosophy,
    routineSteps: [
      'Step 1: Cleansing Milk — gentle impurity & makeup removal',
      'Step 2: Vitamin C & Niacinamide Face Wash — daily cleansing',
      'Step 3: Moisturiser — daily hydration & skin nourishment',
    ],
  },
  {
    id: 'combo-detan-duo',
    slug: 'complete-detan-bath-duo',
    name: 'Complete De-Tan Bath & Body Duo',
    subtitle: 'Cleanse & Exfoliate Pair',
    description:
      'Combines our De-Tan Soap and exfoliating De-Tan Scrub to support daily bathing and smoother-feeling skin texture.',
    productIds: ['vb-detan-soap', 'vb-detan-scrub'],
    price: 729,
    image: IMAGES.deTanScrub,
    routineSteps: [
      'Step 1: De-Tan Soap — daily cleansing for tan-care routines',
      'Step 2: De-Tan Scrub — exfoliation for removing dead skin cells',
    ],
  },
  {
    id: 'combo-head-to-toe',
    slug: 'head-to-toe-vellora-essentials',
    name: 'Head-to-Toe Vellora Essentials',
    subtitle: 'Face, Body & Hair Care Edit',
    description:
      'Four everyday essentials covering facial cleansing, daily hydration, bathing care, and scalp cleansing in one curated set.',
    productIds: ['vb-vc-facewash', 'vb-moisturiser', 'vb-brightening-soap', 'vb-antihairfall-shampoo'],
    price: 1499,
    image: IMAGES.hero,
    routineSteps: [
      'Face: Vitamin C & Niacinamide Face Wash + Moisturiser',
      'Body: Skin Brightening Soap',
      'Hair: Anti-Hair Fall Shampoo',
    ],
  },
];

// ============================================================================
// CONCERNS & CATEGORIES
// ============================================================================
const CONCERNS: { id: ConcernId; label: string; description: string }[] = [
  {
    id: 'dull-skin',
    label: 'Dull-Looking Skin',
    description: 'Cleansing and brightening-focused essentials to refresh everyday skin.',
  },
  {
    id: 'uneven-tone',
    label: 'Uneven Skin Tone',
    description: 'Brightening-focused face and bath cleansers for your daily ritual.',
  },
  {
    id: 'tanning',
    label: 'Tanning',
    description: 'De-tan bathing and exfoliating body care for sun-exposed skin.',
  },
  {
    id: 'dryness',
    label: 'Dryness',
    description: 'Gentle cleansing milk and daily hydration-focused face moisturiser.',
  },
  {
    id: 'excess-oil',
    label: 'Excess Oil',
    description: 'Daily facial cleansing tailored for fresh, balanced-feeling skin.',
  },
  {
    id: 'hair-fall',
    label: 'Hair Fall Concerns',
    description: 'Hair and scalp cleansing shampoo with a hair-fall-care positioning.',
  },
];

const CATEGORIES: {
  id: CategoryId;
  title: string;
  subtitle: string;
  image: string;
}[] = [
  {
    id: 'face-care',
    title: 'Face Care',
    subtitle: 'Cleansers & daily hydration',
    image: IMAGES.faceWash,
  },
  {
    id: 'bath-body',
    title: 'Bath & Body',
    subtitle: 'Soaps & exfoliating care',
    image: IMAGES.brighteningSoap,
  },
  {
    id: 'hair-care',
    title: 'Hair Care',
    subtitle: 'Scalp & hair-fall care',
    image: IMAGES.shampoo,
  },
  {
    id: 'essentials',
    title: 'Skincare Essentials',
    subtitle: 'Core everyday rituals',
    image: IMAGES.moisturiser,
  },
  {
    id: 'combos',
    title: 'Combos & Kits',
    subtitle: 'Curated routine sets',
    image: IMAGES.philosophy,
  },
];

// ============================================================================
// CLEARLY MARKED SAMPLE REVIEW PLACEHOLDERS (Never presented as genuine)
// ============================================================================
const SAMPLE_REVIEW_PLACEHOLDERS = [
  {
    id: 'sample-1',
    slotLabel: 'Sample Placeholder 01',
    productName: 'Vitamin C & Niacinamide Face Wash',
    text: 'Verified customer feedback will be published here once initial orders are fulfilled and reviewed.',
    author: 'Customer Name (To be updated)',
    location: 'India',
  },
  {
    id: 'sample-2',
    slotLabel: 'Sample Placeholder 02',
    productName: 'De-Tan Soap & De-Tan Scrub',
    text: 'Authentic buyer reviews and verified ratings will appear in this section upon live launch.',
    author: 'Customer Name (To be updated)',
    location: 'India',
  },
  {
    id: 'sample-3',
    slotLabel: 'Sample Placeholder 03',
    productName: 'Daily Face Moisturiser',
    text: 'This card is a layout placeholder reserved exclusively for genuine Vellora Beaut customer testimonials.',
    author: 'Customer Name (To be updated)',
    location: 'India',
  },
];

// ============================================================================
// SOCIAL GALLERY TILES
// ============================================================================
const SOCIAL_GALLERY = [
  { id: 'sg-1', image: IMAGES.philosophy, caption: 'Morning ritual tray — placeholder lifestyle tile', tag: 'Daily Ritual' },
  { id: 'sg-2', image: IMAGES.faceWash, caption: 'Vitamin C & Niacinamide Face Wash', tag: 'Face Care' },
  { id: 'sg-3', image: IMAGES.brighteningSoap, caption: 'Skin Brightening Soap on travertine', tag: 'Bath & Body' },
  { id: 'sg-4', image: IMAGES.moisturiser, caption: 'Everyday hydration in frosted glass', tag: 'Essentials' },
  { id: 'sg-5', image: IMAGES.deTanScrub, caption: 'Weekend body-polishing edit', tag: 'De-Tan Care' },
  { id: 'sg-6', image: IMAGES.shampoo, caption: 'Calm scalp cleansing ritual', tag: 'Hair Care' },
];

// ============================================================================
// HELPERS
// ============================================================================
function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

function getSafeStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function setSafeStorage(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore sandboxed storage restrictions
  }
}

// ============================================================================
// MAIN APPLICATION
// ============================================================================
export default function App() {
  const [view, setView] = useState<PageView>({ type: 'home' });
  const [cart, setCart] = useState<CartItem[]>(() =>
    getSafeStorage<CartItem[]>('vellora_cart_v1', [])
  );
  const [wishlist, setWishlist] = useState<string[]>(() =>
    getSafeStorage<string[]>('vellora_wishlist_v1', [])
  );

  // Interactive UI drawers & modals
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const [seoModalOpen, setSeoModalOpen] = useState(false);
  const [whatsappOpen, setWhatsappOpen] = useState(false);

  // Announcement bar rotation
  const announcements = [
    'Welcome to Vellora Beaut — A brand by House of Radhe.',
    'Discover your everyday beauty ritual.',
    `Free shipping on qualifying orders above ${formatINR(STORE_CONFIG.freeShippingThreshold)}.`,
  ];
  const [announcementIdx, setAnnouncementIdx] = useState(0);

  // Cart coupon state
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponError, setCouponError] = useState('');

  // Home concern filter state
  const [homeConcern, setHomeConcern] = useState<ConcernId>('dull-skin');

  // Shop page filters
  const [shopSearch, setShopSearch] = useState('');
  const [shopSort, setShopSort] = useState<'featured' | 'price-asc' | 'price-desc' | 'name-asc'>('featured');

  // Search overlay query
  const [globalSearchQuery, setGlobalSearchQuery] = useState('');

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  // Contact form state
  const [contactForm, setContactForm] = useState({ name: '', email: '', phone: '', topic: 'Product Inquiry', message: '' });
  const [contactSubmitted, setContactSubmitted] = useState(false);

  // Toast notification
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
  };

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(t);
  }, [toast]);

  // Persist cart & wishlist
  useEffect(() => {
    setSafeStorage('vellora_cart_v1', cart);
  }, [cart]);

  useEffect(() => {
    setSafeStorage('vellora_wishlist_v1', wishlist);
  }, [wishlist]);

  // Rotate announcement bar
  useEffect(() => {
    const interval = setInterval(() => {
      setAnnouncementIdx((prev) => (prev + 1) % announcements.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  // Load Editorial Google Fonts (Cormorant Garamond + Inter)
  useEffect(() => {
    if (!document.getElementById('vellora-fonts')) {
      const link = document.createElement('link');
      link.id = 'vellora-fonts';
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter:wght@300;400;500;600&display=swap';
      document.head.appendChild(link);
    }
  }, []);

  // Dynamic SEO Metadata & JSON-LD Structured Data per Route
  const activeProduct = useMemo(() => {
    if (view.type === 'product') {
      return PRODUCTS.find((p) => p.slug === view.slug) || PRODUCTS[0];
    }
    return null;
  }, [view]);

  const seoSnapshot = useMemo(() => {
    let title = 'Vellora Beaut | Modern Indian Skincare, Bath & Hair Care by House of Radhe';
    let description =
      'Discover Vellora Beaut by House of Radhe — thoughtfully curated skincare, bathing soaps, de-tan body care, and haircare essentials crafted for everyday Indian routines.';
    let canonicalPath = '/';

    if (view.type === 'shop') {
      const cat = CATEGORIES.find((c) => c.id === view.category);
      title = `${cat ? cat.title : 'Shop All'} | Vellora Beaut India`;
      description = `Explore ${cat ? cat.title.toLowerCase() : 'all'} skincare, bath & body, and haircare essentials from Vellora Beaut by House of Radhe.`;
      canonicalPath = view.category === 'all' ? '/shop' : `/collections/${view.category}`;
    } else if (view.type === 'product' && activeProduct) {
      title = activeProduct.seoTitle;
      description = activeProduct.seoDescription;
      canonicalPath = `/products/${activeProduct.slug}`;
    } else if (view.type === 'combos') {
      title = 'Skincare & Body Care Combos & Kits | Vellora Beaut';
      description = 'Curated skincare, de-tan bath, and everyday care routine kits from Vellora Beaut by House of Radhe.';
      canonicalPath = '/collections/combos';
    } else if (view.type === 'about') {
      title = 'About Us | Vellora Beaut by House of Radhe';
      description = 'Learn about Vellora Beaut and House of Radhe — our philosophy of accessible premium skincare, transparency, and mindful everyday rituals.';
      canonicalPath = '/about';
    } else if (view.type === 'contact') {
      title = 'Contact Us | Vellora Beaut Customer Care';
      description = 'Reach out to Vellora Beaut by House of Radhe for product inquiries, order support, and brand partnerships.';
      canonicalPath = '/contact';
    } else if (view.type === 'policy') {
      const map: Record<string, string> = {
        shipping: 'Shipping Policy',
        returns: 'Return & Refund Policy',
        privacy: 'Privacy Policy',
        terms: 'Terms & Conditions',
        faqs: 'Frequently Asked Questions',
      };
      title = `${map[view.policyId]} | Vellora Beaut`;
      description = `Read the official ${map[view.policyId]} for Vellora Beaut, a brand by House of Radhe.`;
      canonicalPath = `/policies/${view.policyId}`;
    }

    const organizationSchema = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: STORE_CONFIG.brandName,
      parentOrganization: { '@type': 'Organization', name: STORE_CONFIG.companyName },
      url: 'https://vellorabeaut.in',
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: STORE_CONFIG.supportEmail,
        areaServed: 'IN',
      },
    };

    const productSchema =
      activeProduct
        ? {
            '@context': 'https://schema.org',
            '@type': 'Product',
            name: activeProduct.name,
            description: activeProduct.shortDescription,
            brand: { '@type': 'Brand', name: STORE_CONFIG.brandName },
            category: activeProduct.categoryLabel,
            offers: {
              '@type': 'Offer',
              priceCurrency: 'INR',
              price: activeProduct.price,
              availability: 'https://schema.org/PreOrder',
            },
          }
        : null;

    const faqSchema =
      activeProduct && activeProduct.faqs.length > 0
        ? {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: activeProduct.faqs.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          }
        : null;

    return { title, description, canonicalPath, organizationSchema, productSchema, faqSchema };
  }, [view, activeProduct]);

  useEffect(() => {
    document.title = seoSnapshot.title;
    const setMeta = (selector: string, attrName: string, attrVal: string, content: string) => {
      let el = document.querySelector(selector) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attrName, attrVal);
        document.head.appendChild(el);
      }
      el.content = content;
    };
    setMeta('meta[name="description"]', 'name', 'description', seoSnapshot.description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', seoSnapshot.title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', seoSnapshot.description);
    setMeta('meta[property="og:type"]', 'property', 'og:type', activeProduct ? 'product' : 'website');
    setMeta('meta[property="og:site_name"]', 'property', 'og:site_name', 'Vellora Beaut');

    const jsonLdId = 'vellora-jsonld';
    let script = document.getElementById(jsonLdId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = jsonLdId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    const graph = [seoSnapshot.organizationSchema, seoSnapshot.productSchema, seoSnapshot.faqSchema].filter(Boolean);
    script.textContent = JSON.stringify(graph.length === 1 ? graph[0] : { '@graph': graph });
  }, [seoSnapshot, activeProduct]);

  // Navigation helper (scrolls smoothly to top)
  const navigate = (next: PageView) => {
    setView(next);
    setMobileMenuOpen(false);
    setSearchOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Cart operations
  const addToCart = (item: Omit<CartItem, 'quantity'>, qty = 1, openDrawer = true) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + qty } : i));
      }
      return [...prev, { ...item, quantity: qty }];
    });
    showToast(`Added ${item.name} to bag`);
    if (openDrawer) setCartOpen(true);
  };

  const addProductToCart = (product: Product, qty = 1, openDrawer = true) => {
    addToCart(
      {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        subtitle: product.productType,
        slug: product.slug,
      },
      qty,
      openDrawer
    );
  };

  const addComboToCart = (combo: ComboBundle) => {
    addToCart(
      {
        id: combo.id,
        name: combo.name,
        price: combo.price,
        image: combo.image,
        subtitle: combo.subtitle,
        isCombo: true,
      },
      1,
      true
    );
  };

  const updateCartQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0)
    );
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  const toggleWishlist = (productId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      showToast(
        exists
          ? `Removed ${product?.name || 'item'} from wishlist`
          : `Saved ${product?.name || 'item'} to wishlist`
      );
      return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
    });
  };

  // Cart totals
  const cartCount = useMemo(() => cart.reduce((sum, i) => sum + i.quantity, 0), [cart]);
  const cartSubtotal = useMemo(() => cart.reduce((sum, i) => sum + i.price * i.quantity, 0), [cart]);
  const couponPercent = appliedCoupon ? STORE_CONFIG.coupons[appliedCoupon]?.percent || 0 : 0;
  const discountAmount = Math.round((cartSubtotal * couponPercent) / 100);
  const discountedSubtotal = Math.max(0, cartSubtotal - discountAmount);
  const qualifiesFreeShipping = discountedSubtotal >= STORE_CONFIG.freeShippingThreshold || discountedSubtotal === 0;
  const shippingFee = qualifiesFreeShipping ? 0 : STORE_CONFIG.standardShippingFee;
  const estimatedTotal = discountedSubtotal + shippingFee;
  const amountToFreeShipping = Math.max(0, STORE_CONFIG.freeShippingThreshold - discountedSubtotal);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const code = couponInput.trim().toUpperCase();
    if (!code) return;
    if (STORE_CONFIG.coupons[code]) {
      setAppliedCoupon(code);
      setCouponError('');
      showToast(`Applied ${code} (${STORE_CONFIG.coupons[code].percent}% off)`);
    } else {
      setCouponError('Invalid code. Try VELLORA10 for storefront preview.');
    }
  };

  const handleBuyNow = (product: Product, qty = 1) => {
    addProductToCart(product, qty, false);
    setCheckoutModalOpen(true);
  };

  // Global search results
  const searchResults = useMemo(() => {
    const q = globalSearchQuery.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.productType.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.concerns.some((c) => c.includes(q))
    );
  }, [globalSearchQuery]);

  // ============================================================================
  // REUSABLE PRODUCT CARD
  // ============================================================================
  const renderProductCard = (product: Product) => {
    const isWished = wishlist.includes(product.id);
    return (
      <article
        key={product.id}
        className="group bg-white rounded-2xl border border-[#E9DFD2] overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col"
      >
        <div className="relative aspect-square bg-[#F8F5EF] overflow-hidden">
          <button
            type="button"
            onClick={() => navigate({ type: 'product', slug: product.slug })}
            className="w-full h-full block text-left focus:outline-none"
            aria-label={`View ${product.name}`}
          >
            <img
              src={product.image}
              alt={product.altText}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </button>

          {/* Subtle editorial badge */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            <span className="px-2.5 py-1 text-[10px] tracking-widest uppercase font-medium bg-[#F8F5EF]/95 text-[#344638] rounded-full border border-[#E9DFD2]">
              {product.categoryLabel}
            </span>
            {product.isNewArrival && (
              <span className="px-2.5 py-1 text-[10px] tracking-widest uppercase font-medium bg-[#344638] text-[#F8F5EF] rounded-full w-fit">
                New
              </span>
            )}
          </div>

          {/* Wishlist & Quick View */}
          <div className="absolute top-3 right-3 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-label={isWished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
              className={`w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-sm border transition-colors ${
                isWished
                  ? 'bg-[#344638] text-[#F8F5EF] border-[#344638]'
                  : 'bg-white/90 text-[#292929] border-[#E9DFD2] hover:border-[#344638]'
              }`}
            >
              <Heart className={`w-4 h-4 ${isWished ? 'fill-current' : ''}`} />
            </button>
            <button
              type="button"
              onClick={() => setQuickViewProduct(product)}
              aria-label={`Quick view ${product.name}`}
              className="w-9 h-9 rounded-full bg-white/90 text-[#292929] border border-[#E9DFD2] hover:border-[#344638] flex items-center justify-center backdrop-blur-sm transition-colors"
            >
              <Eye className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-5 flex-1 flex flex-col">
          <p className="text-[11px] uppercase tracking-wider text-[#A5AD91] font-medium mb-1">
            {product.productType}
          </p>
          <button
            type="button"
            onClick={() => navigate({ type: 'product', slug: product.slug })}
            className="text-left"
          >
            <h3 className="font-serif text-lg sm:text-xl text-[#292929] group-hover:text-[#344638] transition-colors leading-snug">
              {product.name}
            </h3>
          </button>
          <p className="text-xs sm:text-sm text-[#292929]/70 mt-1.5 line-clamp-2 flex-1">
            {product.shortDescription}
          </p>

          {/* Transparent review status (no invented ratings) */}
          <p className="text-[11px] text-[#292929]/55 mt-3 flex items-center gap-1.5">
            <Sparkles className="w-3 h-3 text-[#C4A574]" />
            New Launch • Reviews pending
          </p>

          <div className="mt-3 pt-3 border-t border-[#F8F5EF] flex items-center justify-between gap-2">
            <div>
              <span className="text-base sm:text-lg font-medium text-[#292929]">
                {formatINR(product.price)}
              </span>
              {STORE_CONFIG.showOriginalPriceAndDiscount && product.mrp && product.mrp > product.price ? (
                <span className="ml-2 text-xs text-[#292929]/45 line-through">
                  {formatINR(product.mrp)}
                </span>
              ) : (
                <span className="block text-[10px] text-[#292929]/45">MRP: {product.mrpStatus}</span>
              )}
            </div>

            <button
              type="button"
              onClick={() => addProductToCart(product, 1, true)}
              className="px-3.5 py-2 rounded-full bg-[#344638] text-[#F8F5EF] text-xs font-medium tracking-wide hover:bg-[#29382c] transition-colors flex items-center gap-1.5"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              Add to Bag
            </button>
          </div>
        </div>
      </article>
    );
  };

  // ============================================================================
  // PAGE: HOMEPAGE
  // ============================================================================
  const renderHomePage = () => {
    const bestsellers = PRODUCTS.filter((p) => p.isBestseller);
    const concernProducts = PRODUCTS.filter((p) => p.concerns.includes(homeConcern));
    const activeConcernMeta = CONCERNS.find((c) => c.id === homeConcern);

    return (
      <div>
        {/* 1. HERO SECTION */}
        <section className="relative bg-[#E9DFD2]/50 overflow-hidden">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-center min-h-[540px] lg:min-h-[620px]">
            <div className="lg:col-span-6 px-5 sm:px-8 lg:px-12 py-12 lg:py-20 z-10 order-2 lg:order-1">
              <p className="text-xs uppercase tracking-[0.22em] text-[#344638] font-medium mb-4">
                House of Radhe Presents
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[58px] text-[#292929] leading-[1.08] tracking-tight">
                Your Skin. Your Glow. <span className="italic text-[#344638]">Your Vellora.</span>
              </h1>
              <p className="mt-5 text-sm sm:text-base text-[#292929]/75 max-w-lg leading-relaxed">
                Thoughtfully curated beauty essentials for your everyday skincare and haircare rituals.
                Modern, accessible-premium self-care designed for Indian skin and routines.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => navigate({ type: 'shop', category: 'all' })}
                  className="px-7 py-3.5 rounded-full bg-[#344638] text-[#F8F5EF] text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#263529] transition-colors flex items-center gap-2"
                >
                  Shop Now
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate({ type: 'combos' })}
                  className="px-7 py-3.5 rounded-full bg-transparent text-[#344638] border border-[#344638] text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#344638]/5 transition-colors"
                >
                  Explore Collection
                </button>
              </div>
              <div className="mt-9 pt-6 border-t border-[#292929]/10 grid grid-cols-3 gap-4 max-w-md text-xs text-[#292929]/70">
                <div>
                  <span className="block font-serif text-lg text-[#344638]">7 Core</span>
                  Everyday Essentials
                </div>
                <div>
                  <span className="block font-serif text-lg text-[#344638]">Transparent</span>
                  Honest Disclosures
                </div>
                <div>
                  <span className="block font-serif text-lg text-[#344638]">Free Shipping</span>
                  Above {formatINR(STORE_CONFIG.freeShippingThreshold)}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 h-full order-1 lg:order-2">
              <div className="relative h-72 sm:h-96 lg:h-[620px] w-full overflow-hidden">
                <img
                  src={IMAGES.hero}
                  alt="Vellora Beaut luxury skincare bottles and artisanal botanical soaps on travertine plinths"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#F8F5EF]/30 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#F8F5EF]/25 lg:via-transparent" />
              </div>
            </div>
          </div>
        </section>

        {/* 2. SHOP BY CATEGORY */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#C4A574] font-medium mb-2">
                Curated Departments
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#292929]">Shop by Category</h2>
            </div>
            <button
              type="button"
              onClick={() => navigate({ type: 'shop', category: 'all' })}
              className="text-xs uppercase tracking-[0.16em] text-[#344638] font-medium inline-flex items-center gap-1.5 hover:text-[#C4A574] transition-colors"
            >
              View Full Catalogue <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() =>
                  cat.id === 'combos'
                    ? navigate({ type: 'combos' })
                    : navigate({ type: 'shop', category: cat.id })
                }
                className="group text-left bg-white rounded-2xl overflow-hidden border border-[#E9DFD2] hover:border-[#C4A574] transition-all shadow-sm hover:shadow-md"
              >
                <div className="aspect-[4/4] overflow-hidden bg-[#F8F5EF]">
                  <img
                    src={cat.image}
                    alt={`${cat.title} — Vellora Beaut`}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-3.5 sm:p-4">
                  <h3 className="font-serif text-lg text-[#292929] group-hover:text-[#344638]">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-[#292929]/60 mt-0.5">{cat.subtitle}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* 3. BESTSELLERS */}
        <section className="bg-[#E9DFD2]/35 py-16 lg:py-20 border-y border-[#E9DFD2]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#344638] font-medium mb-2">
                  Signature Selection
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#292929]">Bestsellers</h2>
              </div>
              <button
                type="button"
                onClick={() => navigate({ type: 'shop', category: 'all' })}
                className="text-xs uppercase tracking-[0.16em] text-[#344638] font-medium inline-flex items-center gap-1.5 hover:text-[#C4A574] transition-colors"
              >
                Shop All 7 Essentials <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {bestsellers.slice(0, 4).map(renderProductCard)}
            </div>
          </div>
        </section>

        {/* 4. SHOP BY CONCERN */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs uppercase tracking-[0.2em] text-[#C4A574] font-medium mb-2">
              Targeted Discovery
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#292929]">Shop by Concern</h2>
            <p className="text-sm text-[#292929]/70 mt-2.5">
              Select a personal care focus to discover essentials aligned with your everyday routine.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2.5 mb-8">
            {CONCERNS.map((c) => {
              const active = homeConcern === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setHomeConcern(c.id)}
                  className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all border ${
                    active
                      ? 'bg-[#344638] text-[#F8F5EF] border-[#344638] shadow-sm'
                      : 'bg-white text-[#292929] border-[#E9DFD2] hover:border-[#344638]'
                  }`}
                >
                  {c.label}
                </button>
              );
            })}
          </div>

          {activeConcernMeta && (
            <div className="bg-white rounded-2xl border border-[#E9DFD2] p-5 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 mb-6 border-b border-[#F8F5EF]">
                <div>
                  <h3 className="font-serif text-2xl text-[#292929]">{activeConcernMeta.label}</h3>
                  <p className="text-sm text-[#292929]/65 mt-1">{activeConcernMeta.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate({ type: 'shop', category: 'all', concern: homeConcern })}
                  className="text-xs uppercase tracking-wider text-[#344638] font-medium inline-flex items-center gap-1 hover:text-[#C4A574]"
                >
                  Explore in Shop <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {concernProducts.map(renderProductCard)}
              </div>
            </div>
          )}
        </section>

        {/* 5. OUR BEAUTY PHILOSOPHY */}
        <section className="bg-[#344638] text-[#F8F5EF] py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden shadow-xl border border-[#F8F5EF]/10">
                <img
                  src={IMAGES.philosophy}
                  alt="Vellora Beaut skincare ritual flat-lay with glass bottles and linen towel"
                  loading="lazy"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6">
              <p className="text-xs uppercase tracking-[0.22em] text-[#C4A574] font-medium mb-3">
                Our Beauty Philosophy
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl leading-tight">
                Beauty Begins With How You Care.
              </h2>
              <p className="mt-5 text-sm sm:text-base text-[#F8F5EF]/80 leading-relaxed">
                Born under House of Radhe, Vellora Beaut is built on a simple belief: everyday self-care
                should feel calm, intentional, and honestly communicated. We focus on thoughtful,
                science-inspired essentials crafted to fit effortlessly into modern Indian lifestyles —
                without exaggerated claims or inflated luxury markups.
              </p>
              <p className="mt-4 text-sm sm:text-base text-[#F8F5EF]/75 leading-relaxed">
                From your first morning cleanse to your evening bath and haircare ritual, every bottle
                and bar is created to bring quiet confidence to your daily routine.
              </p>
              <button
                type="button"
                onClick={() => navigate({ type: 'about' })}
                className="mt-8 px-6 py-3 rounded-full bg-[#C4A574] text-[#292929] text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#d3b687] transition-colors inline-flex items-center gap-2"
              >
                Read Our Story <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        {/* 6. FEATURED COLLECTION / ROUTINE BUNDLES */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#C4A574] font-medium mb-2">
                Curated Routines
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#292929]">
                Featured Collections & Combos
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate({ type: 'combos' })}
              className="text-xs uppercase tracking-[0.16em] text-[#344638] font-medium inline-flex items-center gap-1.5 hover:text-[#C4A574]"
            >
              View All Routines <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {COMBO_BUNDLES.map((combo) => (
              <div
                key={combo.id}
                className="bg-white rounded-2xl border border-[#E9DFD2] overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col"
              >
                <div className="aspect-[16/10] bg-[#F8F5EF] overflow-hidden">
                  <img
                    src={combo.image}
                    alt={combo.name}
                    loading="lazy"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 sm:p-6 flex-1 flex flex-col">
                  <p className="text-[11px] uppercase tracking-widest text-[#A5AD91] font-medium">
                    {combo.subtitle}
                  </p>
                  <h3 className="font-serif text-2xl text-[#292929] mt-1">{combo.name}</h3>
                  <p className="text-sm text-[#292929]/70 mt-2">{combo.description}</p>
                  <ul className="mt-4 space-y-1.5 text-xs text-[#292929]/75 flex-1">
                    {combo.routineSteps.map((step, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#344638] shrink-0 mt-0.5" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 pt-4 border-t border-[#F8F5EF] flex items-center justify-between">
                    <div>
                      <span className="text-lg font-medium text-[#292929]">
                        {formatINR(combo.price)}
                      </span>
                      <span className="block text-[10px] text-[#292929]/50">
                        {combo.productIds.length} products included
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => addComboToCart(combo)}
                      className="px-4 py-2.5 rounded-full bg-[#344638] text-[#F8F5EF] text-xs font-medium hover:bg-[#263529] transition-colors"
                    >
                      Add Ritual to Bag
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 7. WHY CHOOSE VELLORA BEAUT? */}
        <section className="bg-[#E9DFD2]/40 py-16 lg:py-20 border-y border-[#E9DFD2]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="text-xs uppercase tracking-[0.2em] text-[#344638] font-medium mb-2">
                Our Commitment
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#292929]">
                Why Choose Vellora Beaut?
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                {
                  icon: Leaf,
                  title: 'Thoughtfully Selected Formulations',
                  desc: 'Curated around clear cosmetic purposes with transparent product information and honest communication.',
                },
                {
                  icon: Sparkles,
                  title: 'Everyday Beauty Essentials',
                  desc: 'Focused staples for face, bath, body, and hair — designed to be reached for morning and night.',
                },
                {
                  icon: ShieldCheck,
                  title: 'Quality-Focused Approach',
                  desc: 'Crafted under House of Radhe with attention to packaging, consistency, and accessible-premium value.',
                },
                {
                  icon: Clock,
                  title: 'Care That Fits Your Routine',
                  desc: 'Simple, intuitive steps that adapt effortlessly to busy Indian schedules without unnecessary complexity.',
                },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="bg-[#F8F5EF] rounded-2xl p-6 border border-[#E9DFD2] shadow-sm"
                  >
                    <div className="w-11 h-11 rounded-full bg-[#344638] text-[#C4A574] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-serif text-xl text-[#292929] mb-2">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-[#292929]/70 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 8. CUSTOMER REVIEWS (CLEARLY MARKED SAMPLE PLACEHOLDERS) */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs uppercase tracking-[0.2em] text-[#C4A574] font-medium mb-2">
              Community Voices
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#292929]">Customer Reviews</h2>
            <p className="text-xs sm:text-sm text-[#292929]/65 mt-2">
              Vellora Beaut publishes only verified customer reviews. The cards below are sample
              layout placeholders awaiting genuine post-launch feedback.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {SAMPLE_REVIEW_PLACEHOLDERS.map((rev) => (
              <div
                key={rev.id}
                className="bg-white rounded-2xl p-6 border border-dashed border-[#C4A574]/60 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block px-2.5 py-1 rounded-full bg-[#F8F5EF] text-[#344638] text-[10px] uppercase tracking-widest font-medium mb-4 border border-[#E9DFD2]">
                    {rev.slotLabel}
                  </span>
                  <p className="text-sm text-[#292929]/75 italic leading-relaxed">“{rev.text}”</p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#F8F5EF]">
                  <p className="text-xs font-medium text-[#292929]">{rev.author}</p>
                  <p className="text-[11px] text-[#292929]/55 mt-0.5">
                    {rev.productName} • {rev.location}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 9. INSTAGRAM / SOCIAL MEDIA GALLERY */}
        <section className="bg-[#E9DFD2]/30 py-16 lg:py-20 border-t border-[#E9DFD2]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#344638] font-medium mb-2">
                  {STORE_CONFIG.instagramHandle}
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#292929]">
                  Your Daily Dose of Vellora.
                </h2>
              </div>
              <a
                href="#social"
                onClick={(e) => {
                  e.preventDefault();
                  showToast(`Instagram profile link configurable for ${STORE_CONFIG.instagramHandle}`);
                }}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#344638] font-medium hover:text-[#C4A574]"
              >
                <Instagram className="w-4 h-4" /> Follow on Instagram
              </a>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
              {SOCIAL_GALLERY.map((tile) => (
                <div
                  key={tile.id}
                  className="group relative aspect-square rounded-xl overflow-hidden bg-[#F8F5EF] border border-[#E9DFD2]"
                >
                  <img
                    src={tile.image}
                    alt={tile.caption}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-[#292929]/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-3 text-center">
                    <Instagram className="w-5 h-5 text-[#F8F5EF] mb-1.5" />
                    <span className="text-[11px] text-[#F8F5EF] font-medium">{tile.tag}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 10. NEWSLETTER SUBSCRIPTION */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="bg-[#344638] text-[#F8F5EF] rounded-3xl p-8 sm:p-12 text-center shadow-lg">
            <p className="text-xs uppercase tracking-[0.22em] text-[#C4A574] font-medium mb-2">
              The Vellora Journal
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl">Stay Beautiful. Stay Connected.</h2>
            <p className="text-sm text-[#F8F5EF]/80 max-w-md mx-auto mt-3">
              Receive launch updates, ritual guides, and early access to new House of Radhe
              formulations.
            </p>
            {newsletterSubscribed ? (
              <div className="mt-7 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#F8F5EF]/15 text-[#F8F5EF] text-sm">
                <Check className="w-4 h-4 text-[#C4A574]" />
                Thank you for joining the Vellora Beaut list.
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newsletterEmail.trim() || !newsletterEmail.includes('@')) {
                    showToast('Please enter a valid email address');
                    return;
                  }
                  setNewsletterSubscribed(true);
                  setNewsletterEmail('');
                  showToast('Subscribed to Vellora Beaut updates');
                }}
                className="mt-7 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              >
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email address"
                  aria-label="Email address for newsletter"
                  className="flex-1 px-5 py-3 rounded-full bg-[#F8F5EF] text-[#292929] text-sm placeholder:text-[#292929]/50 focus:outline-none focus:ring-2 focus:ring-[#C4A574]"
                />
                <button
                  type="submit"
                  className="px-7 py-3 rounded-full bg-[#C4A574] text-[#292929] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#d3b687] transition-colors"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </section>
      </div>
    );
  };

  // ============================================================================
  // PAGE: SHOP ALL & CATEGORY LISTING
  // ============================================================================
  const renderShopPage = (activeCategory: CategoryId, activeConcern?: ConcernId) => {
    const filtered = PRODUCTS.filter((p) => {
      if (activeCategory === 'face-care' && p.category !== 'face-care') return false;
      if (activeCategory === 'bath-body' && p.category !== 'bath-body') return false;
      if (activeCategory === 'hair-care' && p.category !== 'hair-care') return false;
      if (activeCategory === 'essentials' && !p.isEssential) return false;
      if (activeConcern && !p.concerns.includes(activeConcern)) return false;
      if (shopSearch.trim()) {
        const q = shopSearch.trim().toLowerCase();
        const hit =
          p.name.toLowerCase().includes(q) ||
          p.productType.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q);
        if (!hit) return false;
      }
      return true;
    }).sort((a, b) => {
      if (shopSort === 'price-asc') return a.price - b.price;
      if (shopSort === 'price-desc') return b.price - a.price;
      if (shopSort === 'name-asc') return a.name.localeCompare(b.name);
      return Number(b.isBestseller) - Number(a.isBestseller);
    });

    const catTitleMap: Record<CategoryId, string> = {
      all: 'Shop All Essentials',
      'face-care': 'Face Care',
      'bath-body': 'Bath & Body Care',
      'hair-care': 'Hair Care',
      essentials: 'Skincare Essentials',
      combos: 'Combos & Kits',
    };

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="mb-8">
          <p className="text-xs uppercase tracking-[0.2em] text-[#C4A574] font-medium mb-2">
            Vellora Beaut Catalogue
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl text-[#292929]">
            {catTitleMap[activeCategory]}
          </h1>
          <p className="text-sm text-[#292929]/65 mt-2 max-w-2xl">
            Thoughtfully curated face, bath, body, and haircare essentials. Prices shown in INR
            (editable launch configuration; MRP & formulation details marked where pending).
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 pb-5 border-b border-[#E9DFD2]">
          {(['all', 'face-care', 'bath-body', 'hair-care', 'essentials'] as CategoryId[]).map(
            (catId) => (
              <button
                key={catId}
                type="button"
                onClick={() => navigate({ type: 'shop', category: catId, concern: activeConcern })}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-colors border ${
                  activeCategory === catId
                    ? 'bg-[#344638] text-[#F8F5EF] border-[#344638]'
                    : 'bg-white text-[#292929] border-[#E9DFD2] hover:border-[#344638]'
                }`}
              >
                {catTitleMap[catId]}
              </button>
            )
          )}
          <button
            type="button"
            onClick={() => navigate({ type: 'combos' })}
            className="px-4 py-2 rounded-full text-xs font-medium bg-[#E9DFD2]/60 text-[#344638] border border-[#E9DFD2] hover:border-[#344638] transition-colors"
          >
            Combos & Kits →
          </button>
        </div>

        {/* Concern Pills + Search & Sort */}
        <div className="py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-[#292929]/55 flex items-center gap-1 mr-1">
              <SlidersHorizontal className="w-3.5 h-3.5" /> Concern:
            </span>
            <button
              type="button"
              onClick={() => navigate({ type: 'shop', category: activeCategory })}
              className={`px-3 py-1.5 rounded-full text-xs border transition-colors ${
                !activeConcern
                  ? 'bg-[#292929] text-[#F8F5EF] border-[#292929]'
                  : 'bg-white text-[#292929]/75 border-[#E9DFD2] hover:border-[#292929]'
              }`}
            >
              All Concerns
            </button>
            {CONCERNS.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() =>
                  navigate({
                    type: 'shop',
                    category: activeCategory,
                    concern: activeConcern === c.id ? undefined : c.id,
                  })
                }
                className={`px-3 py-1.5 rounded-full text-xs border transition-colors ${
                  activeConcern === c.id
                    ? 'bg-[#344638] text-[#F8F5EF] border-[#344638]'
                    : 'bg-white text-[#292929]/75 border-[#E9DFD2] hover:border-[#344638]'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3">
            <div className="relative flex-1 sm:w-56">
              <Search className="w-4 h-4 text-[#292929]/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={shopSearch}
                onChange={(e) => setShopSearch(e.target.value)}
                placeholder="Filter products..."
                aria-label="Filter products"
                className="w-full pl-9 pr-3 py-2 rounded-full bg-white border border-[#E9DFD2] text-xs focus:outline-none focus:border-[#344638]"
              />
            </div>
            <select
              value={shopSort}
              onChange={(e) => setShopSort(e.target.value as typeof shopSort)}
              aria-label="Sort products"
              className="px-4 py-2 rounded-full bg-white border border-[#E9DFD2] text-xs text-[#292929] focus:outline-none focus:border-[#344638]"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A to Z</option>
            </select>
          </div>
        </div>

        {/* Results */}
        <p className="text-xs text-[#292929]/55 mb-5">
          Showing {filtered.length} of {PRODUCTS.length} products
        </p>

        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#E9DFD2] p-12 text-center">
            <p className="font-serif text-2xl text-[#292929]">No matching essentials found</p>
            <p className="text-sm text-[#292929]/65 mt-2">
              Try clearing your active category, concern, or search filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setShopSearch('');
                navigate({ type: 'shop', category: 'all' });
              }}
              className="mt-5 px-5 py-2.5 rounded-full bg-[#344638] text-[#F8F5EF] text-xs font-medium"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
            {filtered.map(renderProductCard)}
          </div>
        )}
      </div>
    );
  };

  // ============================================================================
  // PAGE: PRODUCT DETAIL PAGE (PDP)
  // ============================================================================
  const [pdpImageIdx, setPdpImageIdx] = useState(0);
  const [pdpQty, setPdpQty] = useState(1);
  const [pdpOpenFaq, setPdpOpenFaq] = useState<number | null>(0);
  const [pdpActiveTab, setPdpActiveTab] = useState<'ingredients' | 'usage' | 'specs'>('ingredients');
  const [fbtSelected, setFbtSelected] = useState<string[]>([]);

  useEffect(() => {
    if (activeProduct) {
      setPdpImageIdx(0);
      setPdpQty(1);
      setPdpOpenFaq(0);
      setPdpActiveTab('ingredients');
      setFbtSelected([activeProduct.id, ...activeProduct.relatedIds.slice(0, 1)]);
    }
  }, [activeProduct?.id]);

  const renderProductDetailPage = (product: Product) => {
    const isWished = wishlist.includes(product.id);
    const relatedProducts = product.relatedIds
      .map((id) => PRODUCTS.find((p) => p.id === id))
      .filter(Boolean) as Product[];
    const recommendedCombos = COMBO_BUNDLES.filter((c) => c.productIds.includes(product.id));
    const fbtPool = [product, ...relatedProducts.slice(0, 2)];
    const fbtItems = fbtPool.filter((p) => fbtSelected.includes(p.id));
    const fbtTotal = fbtItems.reduce((sum, p) => sum + p.price, 0);

    return (
      <div className="pb-24 lg:pb-16">
        {/* Breadcrumbs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-4">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-[#292929]/60">
            <button type="button" onClick={() => navigate({ type: 'home' })} className="hover:text-[#344638]">
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5" />
            <button
              type="button"
              onClick={() => navigate({ type: 'shop', category: product.category })}
              className="hover:text-[#344638]"
            >
              {product.categoryLabel}
            </button>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#292929] font-medium">{product.name}</span>
          </nav>
        </div>

        {/* Main PDP Hero Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left: Gallery */}
          <div className="lg:col-span-6">
            <div className="aspect-square rounded-2xl overflow-hidden bg-white border border-[#E9DFD2] shadow-sm">
              <img
                src={product.gallery[pdpImageIdx] || product.image}
                alt={product.altText}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="mt-3.5 grid grid-cols-3 gap-3">
              {product.gallery.map((img, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setPdpImageIdx(i)}
                  className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                    pdpImageIdx === i ? 'border-[#344638]' : 'border-transparent opacity-75 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`${product.name} view ${i + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Product Info & Actions */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs uppercase tracking-[0.2em] text-[#A5AD91] font-medium">
                {product.categoryLabel} • {product.productType}
              </span>
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className="inline-flex items-center gap-1.5 text-xs text-[#292929]/70 hover:text-[#344638]"
              >
                <Heart className={`w-4 h-4 ${isWished ? 'fill-[#344638] text-[#344638]' : ''}`} />
                {isWished ? 'Saved' : 'Wishlist'}
              </button>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[42px] text-[#292929] mt-2 leading-tight">
              {product.name}
            </h1>
            <p className="text-sm sm:text-base text-[#292929]/75 mt-3 leading-relaxed">
              {product.shortDescription}
            </p>

            {/* Price & MRP */}
            <div className="mt-5 pb-5 border-b border-[#E9DFD2]">
              <div className="flex items-baseline gap-3">
                <span className="text-2xl sm:text-3xl font-medium text-[#292929]">
                  {formatINR(product.price)}
                </span>
                <span className="text-xs text-[#292929]/55">
                  MRP: {product.mrpStatus} (Inclusive of applicable taxes once finalized)
                </span>
              </div>
              <p className="text-xs text-[#344638] mt-2 flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5" />
                Free shipping on qualifying orders above {formatINR(STORE_CONFIG.freeShippingThreshold)}
              </p>
            </div>

            {/* Product Highlights */}
            <div className="mt-5">
              <h2 className="text-xs uppercase tracking-widest text-[#292929]/60 font-semibold mb-2.5">
                Product Highlights
              </h2>
              <ul className="space-y-2">
                {product.highlights.map((h, i) => (
                  <li key={i} className="text-sm text-[#292929]/80 flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#344638] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quantity + Add to Cart + Buy Now */}
            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <div className="inline-flex items-center justify-between border border-[#E9DFD2] bg-white rounded-full px-3 py-2 sm:w-32">
                <button
                  type="button"
                  onClick={() => setPdpQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="p-1 text-[#292929] hover:text-[#344638]"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="text-sm font-medium text-[#292929]">{pdpQty}</span>
                <button
                  type="button"
                  onClick={() => setPdpQty((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="p-1 text-[#292929] hover:text-[#344638]"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => addProductToCart(product, pdpQty, true)}
                className="flex-1 py-3.5 px-6 rounded-full bg-[#344638] text-[#F8F5EF] text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#263529] transition-colors flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                Add to Cart — {formatINR(product.price * pdpQty)}
              </button>

              <button
                type="button"
                onClick={() => handleBuyNow(product, pdpQty)}
                className="py-3.5 px-6 rounded-full bg-[#C4A574] text-[#292929] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#d3b687] transition-colors"
              >
                Buy Now
              </button>
            </div>

            {/* Structured Product Details Tabs (Editable Placeholders) */}
            <div className="mt-8 bg-white rounded-2xl border border-[#E9DFD2] overflow-hidden">
              <div className="grid grid-cols-3 border-b border-[#E9DFD2] bg-[#F8F5EF]/60">
                {[
                  { id: 'ingredients', label: 'Key Ingredients' },
                  { id: 'usage', label: 'How to Use' },
                  { id: 'specs', label: 'Specifications' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setPdpActiveTab(tab.id as typeof pdpActiveTab)}
                    className={`py-3 px-2 text-xs font-medium transition-colors border-b-2 ${
                      pdpActiveTab === tab.id
                        ? 'border-[#344638] text-[#344638] bg-white'
                        : 'border-transparent text-[#292929]/60 hover:text-[#292929]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="p-5 text-sm text-[#292929]/80 space-y-3">
                {pdpActiveTab === 'ingredients' && (
                  <>
                    <p>
                      <strong className="text-[#292929]">Ingredients:</strong> {product.ingredients}
                    </p>
                    <p>
                      <strong className="text-[#292929]">Product Benefits:</strong> {product.benefits}
                    </p>
                    <p className="text-xs text-[#292929]/55">
                      Vellora Beaut publishes verified INCI lists and formulation details only after
                      final confirmation.
                    </p>
                  </>
                )}
                {pdpActiveTab === 'usage' && (
                  <>
                    <p>
                      <strong className="text-[#292929]">How to Use:</strong> {product.howToUse}
                    </p>
                    <p>
                      <strong className="text-[#292929]">{product.suitableLabel}:</strong>{' '}
                      {product.suitableFor}
                    </p>
                  </>
                )}
                {pdpActiveTab === 'specs' && (
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                    <div className="p-3 rounded-xl bg-[#F8F5EF]">
                      <dt className="text-[#292929]/55 text-xs">Net Quantity</dt>
                      <dd className="font-medium text-[#292929] mt-0.5">{product.netQuantity}</dd>
                    </div>
                    <div className="p-3 rounded-xl bg-[#F8F5EF]">
                      <dt className="text-[#292929]/55 text-xs">MRP</dt>
                      <dd className="font-medium text-[#292929] mt-0.5">{product.mrpStatus}</dd>
                    </div>
                    <div className="p-3 rounded-xl bg-[#F8F5EF]">
                      <dt className="text-[#292929]/55 text-xs">{product.suitableLabel}</dt>
                      <dd className="font-medium text-[#292929] mt-0.5">{product.suitableFor}</dd>
                    </div>
                    <div className="p-3 rounded-xl bg-[#F8F5EF]">
                      <dt className="text-[#292929]/55 text-xs">Brand / Marketed By</dt>
                      <dd className="font-medium text-[#292929] mt-0.5">
                        Vellora Beaut (House of Radhe)
                      </dd>
                    </div>
                  </dl>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Frequently Bought Together */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14">
          <div className="bg-white rounded-2xl border border-[#E9DFD2] p-6 sm:p-8">
            <h2 className="font-serif text-2xl sm:text-3xl text-[#292929] mb-5">
              Frequently Bought Together
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {fbtPool.map((item) => {
                  const checked = fbtSelected.includes(item.id);
                  return (
                    <label
                      key={item.id}
                      className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${
                        checked ? 'border-[#344638] bg-[#F8F5EF]/70' : 'border-[#E9DFD2]'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() =>
                          setFbtSelected((prev) =>
                            prev.includes(item.id)
                              ? prev.filter((id) => id !== item.id)
                              : [...prev, item.id]
                          )
                        }
                        className="accent-[#344638] w-4 h-4 shrink-0"
                      />
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-14 h-14 rounded-lg object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-[#292929] truncate">{item.name}</p>
                        <p className="text-xs text-[#344638] font-medium mt-0.5">
                          {formatINR(item.price)}
                        </p>
                      </div>
                    </label>
                  );
                })}
              </div>
              <div className="lg:col-span-4 lg:border-l lg:border-[#E9DFD2] lg:pl-6 flex flex-col justify-center">
                <p className="text-xs text-[#292929]/60">
                  Selected {fbtItems.length} item{fbtItems.length === 1 ? '' : 's'}
                </p>
                <p className="font-serif text-2xl text-[#292929] mt-1">{formatINR(fbtTotal)}</p>
                <button
                  type="button"
                  disabled={fbtItems.length === 0}
                  onClick={() => {
                    fbtItems.forEach((p) => addProductToCart(p, 1, false));
                    setCartOpen(true);
                  }}
                  className="mt-3 py-3 px-5 rounded-full bg-[#344638] text-[#F8F5EF] text-xs uppercase tracking-wider font-medium hover:bg-[#263529] disabled:opacity-40 transition-colors"
                >
                  Add Selected to Bag
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Product FAQs & Customer Reviews Placeholder */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7">
            <h2 className="font-serif text-2xl sm:text-3xl text-[#292929] mb-5">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {product.faqs.map((faq, idx) => {
                const open = pdpOpenFaq === idx;
                return (
                  <div
                    key={idx}
                    className="bg-white rounded-xl border border-[#E9DFD2] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setPdpOpenFaq(open ? null : idx)}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-3 text-sm font-medium text-[#292929]"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 text-[#344638] transition-transform ${
                          open ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {open && (
                      <div className="px-5 pb-4 text-sm text-[#292929]/75 leading-relaxed">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <h2 className="font-serif text-2xl sm:text-3xl text-[#292929] mb-5">
              Customer Reviews
            </h2>
            <div className="bg-white rounded-2xl border border-dashed border-[#C4A574]/70 p-6">
              <span className="inline-block px-2.5 py-1 rounded-full bg-[#F8F5EF] text-[#344638] text-[10px] uppercase tracking-widest font-medium mb-3 border border-[#E9DFD2]">
                Awaiting Verified Reviews
              </span>
              <p className="text-sm text-[#292929]/75 leading-relaxed">
                No verified customer reviews have been submitted for {product.name} yet. Vellora
                Beaut only displays genuine ratings and testimonials from verified purchasers.
              </p>
            </div>
          </div>
        </section>

        {/* Recommended Combos */}
        {recommendedCombos.length > 0 && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14">
            <h2 className="font-serif text-2xl sm:text-3xl text-[#292929] mb-6">
              Recommended Combos Featuring This Essential
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {recommendedCombos.map((combo) => (
                <div
                  key={combo.id}
                  className="bg-white rounded-2xl border border-[#E9DFD2] p-5 flex flex-col sm:flex-row gap-5 items-center"
                >
                  <img
                    src={combo.image}
                    alt={combo.name}
                    className="w-full sm:w-36 h-36 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1">
                    <p className="text-[11px] uppercase tracking-wider text-[#A5AD91] font-medium">
                      {combo.subtitle}
                    </p>
                    <h3 className="font-serif text-xl text-[#292929] mt-0.5">{combo.name}</h3>
                    <p className="text-xs text-[#292929]/70 mt-1.5">{combo.description}</p>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="font-medium text-[#292929]">{formatINR(combo.price)}</span>
                      <button
                        type="button"
                        onClick={() => addComboToCart(combo)}
                        className="px-4 py-2 rounded-full bg-[#344638] text-[#F8F5EF] text-xs font-medium"
                      >
                        Add Combo
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Related Products */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14">
          <h2 className="font-serif text-2xl sm:text-3xl text-[#292929] mb-6">
            Pair With These Essentials
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.map(renderProductCard)}
          </div>
        </section>

        {/* Sticky Add to Cart Bar on Mobile */}
        <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-[#F8F5EF]/95 backdrop-blur-md border-t border-[#E9DFD2] px-4 py-3 flex items-center justify-between gap-3 shadow-lg">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#292929] truncate">{product.name}</p>
            <p className="text-sm font-semibold text-[#344638]">{formatINR(product.price * pdpQty)}</p>
          </div>
          <button
            type="button"
            onClick={() => addProductToCart(product, pdpQty, true)}
            className="px-5 py-2.5 rounded-full bg-[#344638] text-[#F8F5EF] text-xs uppercase tracking-wider font-medium shrink-0"
          >
            Add to Bag
          </button>
        </div>
      </div>
    );
  };

  // ============================================================================
  // PAGE: COMBOS & ROUTINES
  // ============================================================================
  const renderCombosPage = () => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div className="max-w-2xl mb-10">
        <p className="text-xs uppercase tracking-[0.2em] text-[#C4A574] font-medium mb-2">
          Curated Routines
        </p>
        <h1 className="font-serif text-3xl sm:text-5xl text-[#292929]">Combos & Ritual Kits</h1>
        <p className="text-sm text-[#292929]/70 mt-3">
          Thoughtfully paired combinations built from our core Vellora Beaut collection to simplify
          your daily face, bath, and haircare routine.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {COMBO_BUNDLES.map((combo) => (
          <div
            key={combo.id}
            className="bg-white rounded-2xl border border-[#E9DFD2] overflow-hidden shadow-sm flex flex-col"
          >
            <div className="aspect-[16/10] overflow-hidden bg-[#F8F5EF]">
              <img src={combo.image} alt={combo.name} className="w-full h-full object-cover" />
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <p className="text-[11px] uppercase tracking-widest text-[#A5AD91] font-medium">
                {combo.subtitle}
              </p>
              <h2 className="font-serif text-2xl text-[#292929] mt-1">{combo.name}</h2>
              <p className="text-sm text-[#292929]/70 mt-2">{combo.description}</p>
              <ul className="mt-4 space-y-2 text-xs text-[#292929]/80 flex-1">
                {combo.routineSteps.map((s, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-[#344638] shrink-0 mt-0.5" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 pt-4 border-t border-[#F8F5EF] flex items-center justify-between">
                <span className="text-xl font-medium text-[#292929]">{formatINR(combo.price)}</span>
                <button
                  type="button"
                  onClick={() => addComboToCart(combo)}
                  className="px-5 py-2.5 rounded-full bg-[#344638] text-[#F8F5EF] text-xs font-medium hover:bg-[#263529]"
                >
                  Add Combo to Bag
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // ============================================================================
  // PAGE: ABOUT US
  // ============================================================================
  const renderAboutPage = () => (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6">
          <p className="text-xs uppercase tracking-[0.2em] text-[#C4A574] font-medium mb-2">
            House of Radhe
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#292929] leading-tight">
            Modern Indian Beauty, Rooted in Everyday Care.
          </h1>
          <p className="text-sm sm:text-base text-[#292929]/75 mt-5 leading-relaxed">
            Vellora Beaut is the consumer skincare and personal-care brand by House of Radhe. Created
            for men and women across India aged 18–40, our mission is to make thoughtful,
            science-inspired skincare, bath, and haircare feel refined yet genuinely accessible.
          </p>
          <p className="text-sm sm:text-base text-[#292929]/75 mt-4 leading-relaxed">
            We believe trust is built through clarity. Every product detail on our storefront is
            communicated honestly — never relying on exaggerated promises, unverified certifications,
            or fabricated customer reviews.
          </p>
        </div>
        <div className="lg:col-span-6">
          <img
            src={IMAGES.philosophy}
            alt="Vellora Beaut brand aesthetic"
            className="rounded-2xl border border-[#E9DFD2] shadow-md w-full h-auto"
          />
        </div>
      </div>

      <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            title: 'Accessible Premium',
            body: 'Elevated tactile packaging, minimalist design, and everyday pricing crafted for modern Indian shoppers.',
          },
          {
            title: 'Transparent Communication',
            body: 'Clear cosmetic positioning with zero invented clinical claims. Full INCI & net quantity disclosures are published upon confirmation.',
          },
          {
            title: 'Designed for Real Routines',
            body: 'Seven focused essentials across Face Care, Bath & Body, and Hair Care that fit effortlessly into daily life.',
          },
        ].map((card, i) => (
          <div key={i} className="bg-white rounded-2xl border border-[#E9DFD2] p-6">
            <h2 className="font-serif text-2xl text-[#344638] mb-2">{card.title}</h2>
            <p className="text-sm text-[#292929]/75 leading-relaxed">{card.body}</p>
          </div>
        ))}
      </div>
    </div>
  );

  // ============================================================================
  // PAGE: CONTACT US
  // ============================================================================
  const renderContactPage = () => (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div className="max-w-2xl mb-10">
        <p className="text-xs uppercase tracking-[0.2em] text-[#C4A574] font-medium mb-2">
          Customer Care
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#292929]">Contact Vellora Beaut</h1>
        <p className="text-sm text-[#292929]/70 mt-3">
          Questions about our upcoming formulations, bulk inquiries, or House of Radhe partnerships?
          Write to us below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E9DFD2] p-6 sm:p-8">
          {contactSubmitted ? (
            <div className="py-10 text-center">
              <div className="w-12 h-12 rounded-full bg-[#344638] text-[#F8F5EF] flex items-center justify-center mx-auto mb-4">
                <Check className="w-6 h-6" />
              </div>
              <h2 className="font-serif text-2xl text-[#292929]">Message Recorded</h2>
              <p className="text-sm text-[#292929]/70 mt-2 max-w-md mx-auto">
                Thank you for reaching out to Vellora Beaut. Connect your backend email or CRM
                webhook to route live customer messages directly to your team.
              </p>
              <button
                type="button"
                onClick={() => {
                  setContactSubmitted(false);
                  setContactForm({ name: '', email: '', phone: '', topic: 'Product Inquiry', message: '' });
                }}
                className="mt-6 px-5 py-2.5 rounded-full border border-[#344638] text-xs font-medium text-[#344638]"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setContactSubmitted(true);
                showToast('Inquiry submitted');
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#292929]/75 mb-1.5">Full Name</label>
                  <input
                    type="text"
                    required
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#E9DFD2] text-sm focus:outline-none focus:border-[#344638]"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#292929]/75 mb-1.5">Email Address</label>
                  <input
                    type="email"
                    required
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#E9DFD2] text-sm focus:outline-none focus:border-[#344638]"
                    placeholder="you@example.com"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#292929]/75 mb-1.5">Phone (Optional)</label>
                  <input
                    type="tel"
                    value={contactForm.phone}
                    onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#E9DFD2] text-sm focus:outline-none focus:border-[#344638]"
                    placeholder="+91"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#292929]/75 mb-1.5">Topic</label>
                  <select
                    value={contactForm.topic}
                    onChange={(e) => setContactForm({ ...contactForm, topic: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#E9DFD2] text-sm focus:outline-none focus:border-[#344638]"
                  >
                    <option>Product Inquiry</option>
                    <option>Order & Shipping Support</option>
                    <option>Retail & Distribution</option>
                    <option>General Feedback</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#292929]/75 mb-1.5">Message</label>
                <textarea
                  rows={4}
                  required
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#E9DFD2] text-sm focus:outline-none focus:border-[#344638]"
                  placeholder="How can we help you?"
                />
              </div>
              <button
                type="submit"
                className="px-7 py-3 rounded-full bg-[#344638] text-[#F8F5EF] text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#263529] transition-colors"
              >
                Send Message
              </button>
            </form>
          )}
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-2xl border border-[#E9DFD2] p-6 space-y-4">
            <h2 className="font-serif text-2xl text-[#292929]">House of Radhe — Support Desk</h2>
            <div className="flex items-start gap-3 text-sm text-[#292929]/75">
              <Mail className="w-4 h-4 text-[#344638] shrink-0 mt-1" />
              <div>
                <p className="font-medium text-[#292929]">Email</p>
                <p>{STORE_CONFIG.supportEmail}</p>
              </div>
            </div>
            <div className="flex items-start gap-3 text-sm text-[#292929]/75">
              <Phone className="w-4 h-4 text-[#344638] shrink-0 mt-1" />
              <div>
                <p className="font-medium text-[#292929]">WhatsApp Business / Support</p>
                <p>{STORE_CONFIG.whatsappDisplayNumber}</p>
              </div>
            </div>
            <div className="flex items-start gap-3 text-sm text-[#292929]/75">
              <MapPin className="w-4 h-4 text-[#344638] shrink-0 mt-1" />
              <div>
                <p className="font-medium text-[#292929]">Office Location</p>
                <p>{STORE_CONFIG.officeLocation}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // ============================================================================
  // PAGE: POLICIES & FAQS
  // ============================================================================
  const renderPolicyPage = (policyId: 'shipping' | 'returns' | 'privacy' | 'terms' | 'faqs') => {
    const content: Record<typeof policyId, { title: string; sections: { h: string; p: string }[] }> = {
      shipping: {
        title: 'Shipping Policy',
        sections: [
          {
            h: 'Free Shipping Threshold',
            p: `Orders above ${formatINR(STORE_CONFIG.freeShippingThreshold)} qualify for complimentary standard shipping across India. Orders below this threshold carry a configurable standard shipping fee of ${formatINR(STORE_CONFIG.standardShippingFee)}.`,
          },
          {
            h: 'Dispatch & Tracking Readiness',
            p: 'Dispatch timelines and courier partner details (such as Shiprocket or Delhivery tracking links) will be finalized and activated upon live e-commerce backend integration.',
          },
        ],
      },
      returns: {
        title: 'Return & Refund Policy',
        sections: [
          {
            h: 'Personal Care Hygiene Standards',
            p: 'Due to the hygienic nature of skincare and personal-care products, unopened or damaged-in-transit return windows will be published clearly here prior to live order acceptance.',
          },
          {
            h: 'Refund Processing',
            p: 'Once live Razorpay or payment gateway integration is enabled, approved refunds will be processed back to the original payment method within standard banking timelines.',
          },
        ],
      },
      privacy: {
        title: 'Privacy Policy',
        sections: [
          {
            h: 'Data Minimization',
            p: 'House of Radhe (Vellora Beaut) respects your privacy. Personal details collected during newsletter sign-up, support inquiries, or future checkout will be used strictly for order fulfillment and requested communications.',
          },
          {
            h: 'Policy Finalization',
            p: 'Full Indian DPDP Act compliance disclosures and grievance officer contact details are editable placeholders ready to be populated before commercial launch.',
          },
        ],
      },
      terms: {
        title: 'Terms & Conditions',
        sections: [
          {
            h: 'Brand Ownership',
            p: 'Vellora Beaut is a consumer beauty and personal-care brand owned and operated by House of Radhe.',
          },
          {
            h: 'Product Information & Pricing',
            p: 'All prices are displayed in Indian Rupees (INR). Product MRPs, net quantities, and full ingredient lists currently marked as "To be updated" will be finalized prior to live checkout activation.',
          },
        ],
      },
      faqs: {
        title: 'Frequently Asked Questions',
        sections: [
          {
            h: 'Who is behind Vellora Beaut?',
            p: 'Vellora Beaut is an emerging Indian skincare, bath, and haircare brand by House of Radhe.',
          },
          {
            h: 'Why do some product specifications say "To be updated"?',
            p: 'We maintain strict transparency and never publish unverified ingredient lists, concentrations, MRPs, or clinical claims before final formulation sign-off.',
          },
          {
            h: 'Can I place a live paid order right now?',
            p: 'This storefront is architected for Razorpay, Shopify/headless commerce, WhatsApp Business, and courier tracking, and intentionally does not simulate live payments until your payment gateway is connected.',
          },
        ],
      },
    };

    const doc = content[policyId];
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <p className="text-xs uppercase tracking-[0.2em] text-[#C4A574] font-medium mb-2">
          House of Radhe • Policies
        </p>
        <h1 className="font-serif text-3xl sm:text-5xl text-[#292929] mb-8">{doc.title}</h1>
        <div className="bg-white rounded-2xl border border-[#E9DFD2] p-6 sm:p-8 space-y-6">
          {doc.sections.map((s, i) => (
            <div key={i}>
              <h2 className="font-serif text-xl text-[#344638] mb-2">{s.h}</h2>
              <p className="text-sm text-[#292929]/75 leading-relaxed">{s.p}</p>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // ============================================================================
  // RENDER ROOT LAYOUT
  // ============================================================================
  return (
    <div
      className="min-h-screen bg-[#F8F5EF] text-[#292929] flex flex-col"
      style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif" }}
    >
      {/* Editorial Serif Utility */}
      <style>{`
        .font-serif { font-family: 'Cormorant Garamond', Georgia, serif; }
      `}</style>

      {/* ANNOUNCEMENT BAR */}
      <div className="bg-[#344638] text-[#F8F5EF] text-[11px] sm:text-xs py-2.5 px-4 text-center tracking-wide">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() =>
              setAnnouncementIdx((prev) => (prev - 1 + announcements.length) % announcements.length)
            }
            aria-label="Previous announcement"
            className="text-[#F8F5EF]/70 hover:text-[#C4A574] p-0.5"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <p className="truncate">{announcements[announcementIdx]}</p>
          <button
            type="button"
            onClick={() => setAnnouncementIdx((prev) => (prev + 1) % announcements.length)}
            aria-label="Next announcement"
            className="text-[#F8F5EF]/70 hover:text-[#C4A574] p-0.5"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* STICKY HEADER / NAVIGATION */}
      <header className="sticky top-0 z-40 bg-[#F8F5EF]/95 backdrop-blur-md border-b border-[#E9DFD2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
            className="lg:hidden p-2 -ml-2 text-[#292929] hover:text-[#344638]"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => navigate({ type: 'home' })}
            className="text-left focus:outline-none group"
          >
            <span className="block font-serif text-xl sm:text-2xl tracking-[0.14em] text-[#292929] group-hover:text-[#344638] transition-colors font-semibold">
              VELLORA BEAUT
            </span>
            <span className="block text-[9px] uppercase tracking-[0.26em] text-[#C4A574] -mt-0.5">
              By House of Radhe
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-6 text-xs uppercase tracking-[0.12em] font-medium">
            {[
              { label: 'Home', action: () => navigate({ type: 'home' }), active: view.type === 'home' },
              {
                label: 'Shop All',
                action: () => navigate({ type: 'shop', category: 'all' }),
                active: view.type === 'shop' && view.category === 'all',
              },
              {
                label: 'Skin Care',
                action: () => navigate({ type: 'shop', category: 'face-care' }),
                active: view.type === 'shop' && view.category === 'face-care',
              },
              {
                label: 'Hair Care',
                action: () => navigate({ type: 'shop', category: 'hair-care' }),
                active: view.type === 'shop' && view.category === 'hair-care',
              },
              {
                label: 'Body Care',
                action: () => navigate({ type: 'shop', category: 'bath-body' }),
                active: view.type === 'shop' && view.category === 'bath-body',
              },
              { label: 'Combos', action: () => navigate({ type: 'combos' }), active: view.type === 'combos' },
              { label: 'About Us', action: () => navigate({ type: 'about' }), active: view.type === 'about' },
              { label: 'Contact Us', action: () => navigate({ type: 'contact' }), active: view.type === 'contact' },
            ].map((navItem) => (
              <button
                key={navItem.label}
                type="button"
                onClick={navItem.action}
                className={`py-1 border-b-2 transition-colors whitespace-nowrap ${
                  navItem.active
                    ? 'border-[#344638] text-[#344638]'
                    : 'border-transparent text-[#292929]/80 hover:text-[#344638]'
                }`}
              >
                {navItem.label}
              </button>
            ))}
          </nav>

          {/* Utility Icons */}
          <div className="flex items-center gap-1.5 sm:gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search products"
              className="p-2 text-[#292929] hover:text-[#344638] transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setAccountOpen(true)}
              aria-label="Account"
              className="hidden sm:inline-flex p-2 text-[#292929] hover:text-[#344638] transition-colors"
            >
              <User className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setWishlistOpen(true)}
              aria-label="Wishlist"
              className="relative p-2 text-[#292929] hover:text-[#344638] transition-colors"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-0.5 w-4 h-4 rounded-full bg-[#C4A574] text-[#292929] text-[10px] font-semibold flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label="Shopping Bag"
              className="relative p-2 text-[#292929] hover:text-[#344638] transition-colors"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-0.5 w-4 h-4 rounded-full bg-[#344638] text-[#F8F5EF] text-[10px] font-semibold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-1">
        {view.type === 'home' && renderHomePage()}
        {view.type === 'shop' && renderShopPage(view.category, view.concern)}
        {view.type === 'product' && activeProduct && renderProductDetailPage(activeProduct)}
        {view.type === 'combos' && renderCombosPage()}
        {view.type === 'about' && renderAboutPage()}
        {view.type === 'contact' && renderContactPage()}
        {view.type === 'policy' && renderPolicyPage(view.policyId)}
      </main>

      {/* FOOTER */}
      <footer className="bg-[#292929] text-[#F8F5EF]/85 pt-14 pb-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#F8F5EF]/10">
          <div>
            <p className="font-serif text-2xl tracking-[0.14em] text-[#F8F5EF]">VELLORA BEAUT</p>
            <p className="text-xs text-[#C4A574] mt-1 tracking-wide">
              Vellora Beaut is a brand by House of Radhe.
            </p>
            <p className="text-xs text-[#F8F5EF]/65 mt-4 leading-relaxed">
              Modern, accessible-premium skincare, bath & body, and haircare essentials crafted for
              everyday Indian rituals.
            </p>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.18em] text-[#C4A574] font-semibold mb-4">
              Shop Categories
            </h3>
            <ul className="space-y-2.5 text-xs">
              {[
                { label: 'Shop All', fn: () => navigate({ type: 'shop', category: 'all' }) },
                { label: 'Face Care', fn: () => navigate({ type: 'shop', category: 'face-care' }) },
                { label: 'Bath & Body', fn: () => navigate({ type: 'shop', category: 'bath-body' }) },
                { label: 'Hair Care', fn: () => navigate({ type: 'shop', category: 'hair-care' }) },
                { label: 'Combos & Kits', fn: () => navigate({ type: 'combos' }) },
              ].map((l) => (
                <li key={l.label}>
                  <button type="button" onClick={l.fn} className="hover:text-[#C4A574] transition-colors">
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.18em] text-[#C4A574] font-semibold mb-4">
              Policies & Support
            </h3>
            <ul className="space-y-2.5 text-xs">
              {[
                { label: 'About Vellora Beaut', fn: () => navigate({ type: 'about' }) },
                { label: 'Contact Us', fn: () => navigate({ type: 'contact' }) },
                { label: 'Shipping Policy', fn: () => navigate({ type: 'policy', policyId: 'shipping' }) },
                { label: 'Return & Refund Policy', fn: () => navigate({ type: 'policy', policyId: 'returns' }) },
                { label: 'Privacy Policy', fn: () => navigate({ type: 'policy', policyId: 'privacy' }) },
                { label: 'Terms & Conditions', fn: () => navigate({ type: 'policy', policyId: 'terms' }) },
                { label: 'FAQs', fn: () => navigate({ type: 'policy', policyId: 'faqs' }) },
              ].map((l) => (
                <li key={l.label}>
                  <button type="button" onClick={l.fn} className="hover:text-[#C4A574] transition-colors">
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.18em] text-[#C4A574] font-semibold mb-4">
              Connect & Architecture
            </h3>
            <ul className="space-y-2.5 text-xs text-[#F8F5EF]/75">
              <li>Email: {STORE_CONFIG.supportEmail}</li>
              <li>WhatsApp: {STORE_CONFIG.whatsappDisplayNumber}</li>
              <li>Instagram: {STORE_CONFIG.instagramHandle}</li>
            </ul>
            <button
              type="button"
              onClick={() => setSeoModalOpen(true)}
              className="mt-5 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#F8F5EF]/10 hover:bg-[#F8F5EF]/15 text-[11px] text-[#F8F5EF] transition-colors"
            >
              <Code2 className="w-3.5 h-3.5 text-[#C4A574]" />
              SEO, Sitemap & Integration Spec
            </button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#F8F5EF]/55">
          <p>© {new Date().getFullYear()} Vellora Beaut — A brand by House of Radhe. All rights reserved.</p>
          <p>Prepared for Razorpay • Shopify/Headless • WhatsApp Business • Shipping Tracking</p>
        </div>
      </footer>

      {/* ========================================================================
          MOBILE NAVIGATION DRAWER
      ======================================================================== */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="fixed inset-0 bg-black/40" onClick={() => setMobileMenuOpen(false)} />
          <div className="relative w-72 max-w-[85vw] bg-[#F8F5EF] h-full p-6 flex flex-col shadow-xl">
            <div className="flex items-center justify-between pb-4 border-b border-[#E9DFD2]">
              <span className="font-serif text-xl tracking-widest text-[#292929]">VELLORA BEAUT</span>
              <button type="button" onClick={() => setMobileMenuOpen(false)} aria-label="Close menu">
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="mt-6 flex flex-col gap-3 text-sm font-medium">
              {[
                { label: 'Home', fn: () => navigate({ type: 'home' }) },
                { label: 'Shop All', fn: () => navigate({ type: 'shop', category: 'all' }) },
                { label: 'Skin Care', fn: () => navigate({ type: 'shop', category: 'face-care' }) },
                { label: 'Hair Care', fn: () => navigate({ type: 'shop', category: 'hair-care' }) },
                { label: 'Body Care', fn: () => navigate({ type: 'shop', category: 'bath-body' }) },
                { label: 'Combos & Kits', fn: () => navigate({ type: 'combos' }) },
                { label: 'About Us', fn: () => navigate({ type: 'about' }) },
                { label: 'Contact Us', fn: () => navigate({ type: 'contact' }) },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={item.fn}
                  className="text-left py-2 border-b border-[#E9DFD2]/60 text-[#292929] hover:text-[#344638]"
                >
                  {item.label}
                </button>
              ))}
            </nav>
            <div className="mt-auto pt-6 text-xs text-[#292929]/60">
              Vellora Beaut is a brand by House of Radhe.
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================
          CART DRAWER
      ======================================================================== */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="fixed inset-0 bg-black/40" onClick={() => setCartOpen(false)} />
          <div className="relative w-full max-w-md bg-[#F8F5EF] h-full flex flex-col shadow-2xl">
            <div className="px-6 py-4 bg-white border-b border-[#E9DFD2] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[#344638]" />
                <h2 className="font-serif text-2xl text-[#292929]">Your Bag ({cartCount})</h2>
              </div>
              <button type="button" onClick={() => setCartOpen(false)} aria-label="Close bag">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free shipping progress */}
            <div className="px-6 py-3 bg-[#E9DFD2]/50 border-b border-[#E9DFD2] text-xs">
              {qualifiesFreeShipping && cart.length > 0 ? (
                <p className="text-[#344638] font-medium flex items-center gap-1.5">
                  <Check className="w-4 h-4" /> You’ve unlocked complimentary shipping!
                </p>
              ) : (
                <p className="text-[#292929]/80">
                  Add <strong>{formatINR(amountToFreeShipping)}</strong> more for complimentary
                  shipping (above {formatINR(STORE_CONFIG.freeShippingThreshold)}).
                </p>
              )}
              <div className="w-full h-1.5 bg-[#E9DFD2] rounded-full mt-2 overflow-hidden">
                <div
                  className="h-full bg-[#344638] transition-all duration-300"
                  style={{
                    width: `${Math.min(
                      100,
                      (discountedSubtotal / STORE_CONFIG.freeShippingThreshold) * 100
                    )}%`,
                  }}
                />
              </div>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {cart.length === 0 ? (
                <div className="py-16 text-center">
                  <ShoppingBag className="w-10 h-10 text-[#A5AD91] mx-auto mb-3" />
                  <p className="font-serif text-2xl text-[#292929]">Your bag is empty</p>
                  <p className="text-xs text-[#292929]/60 mt-1.5">
                    Explore our 7 everyday skincare, bath, and haircare essentials.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setCartOpen(false);
                      navigate({ type: 'shop', category: 'all' });
                    }}
                    className="mt-5 px-6 py-2.5 rounded-full bg-[#344638] text-[#F8F5EF] text-xs uppercase tracking-wider font-medium"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                <>
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-3.5 bg-white p-3.5 rounded-xl border border-[#E9DFD2]"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-20 rounded-lg object-cover shrink-0 bg-[#F8F5EF]"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-medium text-[#292929] leading-snug">
                            {item.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.id)}
                            aria-label={`Remove ${item.name}`}
                            className="text-[#292929]/40 hover:text-red-700"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-[11px] text-[#292929]/55 mt-0.5">{item.subtitle}</p>
                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center border border-[#E9DFD2] rounded-full px-2 py-0.5 gap-2.5">
                            <button
                              type="button"
                              onClick={() => updateCartQty(item.id, -1)}
                              aria-label="Decrease quantity"
                              className="p-0.5 text-[#292929]"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-medium">{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() => updateCartQty(item.id, 1)}
                              aria-label="Increase quantity"
                              className="p-0.5 text-[#292929]"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="text-sm font-medium text-[#292929]">
                            {formatINR(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Coupon Code */}
                  <div className="bg-white p-4 rounded-xl border border-[#E9DFD2]">
                    <form onSubmit={handleApplyCoupon} className="flex gap-2">
                      <div className="relative flex-1">
                        <Tag className="w-3.5 h-3.5 text-[#292929]/45 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={couponInput}
                          onChange={(e) => setCouponInput(e.target.value)}
                          placeholder="Coupon code (try VELLORA10)"
                          className="w-full pl-8 pr-3 py-2 rounded-lg bg-[#F8F5EF] border border-[#E9DFD2] text-xs focus:outline-none focus:border-[#344638]"
                        />
                      </div>
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-lg bg-[#292929] text-[#F8F5EF] text-xs font-medium hover:bg-[#344638]"
                      >
                        Apply
                      </button>
                    </form>
                    {couponError && <p className="text-[11px] text-red-700 mt-1.5">{couponError}</p>}
                    {appliedCoupon && (
                      <div className="mt-2 flex items-center justify-between text-xs text-[#344638]">
                        <span>
                          Applied <strong>{appliedCoupon}</strong> ({couponPercent}% off)
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setAppliedCoupon(null);
                            setCouponInput('');
                          }}
                          className="underline text-[#292929]/60"
                        >
                          Remove
                        </button>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>

            {/* Cart Summary Footer */}
            {cart.length > 0 && (
              <div className="p-6 bg-white border-t border-[#E9DFD2] space-y-2.5">
                <div className="flex justify-between text-xs text-[#292929]/75">
                  <span>Subtotal</span>
                  <span>{formatINR(cartSubtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-xs text-[#344638]">
                    <span>Promo Discount ({appliedCoupon})</span>
                    <span>-{formatINR(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-xs text-[#292929]/75">
                  <span>Estimated Shipping</span>
                  <span>{shippingFee === 0 ? 'Free' : formatINR(shippingFee)}</span>
                </div>
                <div className="flex justify-between text-base font-semibold text-[#292929] pt-2 border-t border-[#F8F5EF]">
                  <span>Estimated Total</span>
                  <span>{formatINR(estimatedTotal)}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setCartOpen(false);
                    setCheckoutModalOpen(true);
                  }}
                  className="w-full mt-2 py-3.5 rounded-full bg-[#344638] text-[#F8F5EF] text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#263529] transition-colors"
                >
                  Review Checkout Readiness
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ========================================================================
          WISHLIST DRAWER
      ======================================================================== */}
      {wishlistOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="fixed inset-0 bg-black/40" onClick={() => setWishlistOpen(false)} />
          <div className="relative w-full max-w-md bg-[#F8F5EF] h-full flex flex-col shadow-2xl">
            <div className="px-6 py-4 bg-white border-b border-[#E9DFD2] flex items-center justify-between">
              <h2 className="font-serif text-2xl text-[#292929]">Saved Wishlist ({wishlist.length})</h2>
              <button type="button" onClick={() => setWishlistOpen(false)} aria-label="Close wishlist">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {wishlist.length === 0 ? (
                <div className="py-16 text-center">
                  <Heart className="w-10 h-10 text-[#A5AD91] mx-auto mb-3" />
                  <p className="font-serif text-2xl text-[#292929]">No saved items yet</p>
                  <p className="text-xs text-[#292929]/60 mt-1">
                    Tap the heart icon on any product to build your personal ritual list.
                  </p>
                </div>
              ) : (
                wishlist
                  .map((id) => PRODUCTS.find((p) => p.id === id))
                  .filter(Boolean)
                  .map((product) => {
                    const p = product as Product;
                    return (
                      <div
                        key={p.id}
                        className="flex gap-3.5 bg-white p-3.5 rounded-xl border border-[#E9DFD2]"
                      >
                        <img
                          src={p.image}
                          alt={p.name}
                          className="w-16 h-16 rounded-lg object-cover shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <h3 className="text-sm font-medium text-[#292929] truncate">{p.name}</h3>
                          <p className="text-xs text-[#344638] font-medium mt-0.5">
                            {formatINR(p.price)}
                          </p>
                          <div className="mt-2.5 flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                addProductToCart(p, 1, false);
                                setWishlistOpen(false);
                                setCartOpen(true);
                              }}
                              className="px-3 py-1 rounded-full bg-[#344638] text-[#F8F5EF] text-[11px] font-medium"
                            >
                              Move to Bag
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleWishlist(p.id)}
                              className="text-[11px] text-[#292929]/55 hover:text-red-700"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================
          SEARCH OVERLAY MODAL
      ======================================================================== */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4">
          <div className="fixed inset-0 bg-black/45" onClick={() => setSearchOpen(false)} />
          <div className="relative w-full max-w-2xl bg-[#F8F5EF] rounded-2xl shadow-2xl border border-[#E9DFD2] overflow-hidden">
            <div className="p-4 bg-white border-b border-[#E9DFD2] flex items-center gap-3">
              <Search className="w-5 h-5 text-[#344638]" />
              <input
                type="text"
                autoFocus
                value={globalSearchQuery}
                onChange={(e) => setGlobalSearchQuery(e.target.value)}
                placeholder="Search Vitamin C face wash, de-tan soap, shampoo..."
                className="flex-1 text-sm bg-transparent focus:outline-none text-[#292929]"
              />
              <button type="button" onClick={() => setSearchOpen(false)} aria-label="Close search">
                <X className="w-5 h-5 text-[#292929]/60" />
              </button>
            </div>
            <div className="p-4 max-h-96 overflow-y-auto space-y-2.5">
              {searchResults.length === 0 ? (
                <p className="text-sm text-center py-8 text-[#292929]/60">
                  No products matched “{globalSearchQuery}”.
                </p>
              ) : (
                searchResults.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => navigate({ type: 'product', slug: p.slug })}
                    className="w-full flex items-center gap-3.5 p-2.5 rounded-xl bg-white border border-[#E9DFD2] hover:border-[#344638] text-left transition-colors"
                  >
                    <img src={p.image} alt={p.name} className="w-12 h-12 rounded-lg object-cover" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-[#292929] truncate">{p.name}</p>
                      <p className="text-xs text-[#292929]/60 truncate">{p.productType}</p>
                    </div>
                    <span className="text-sm font-medium text-[#344638]">{formatINR(p.price)}</span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================
          PRODUCT QUICK VIEW MODAL
      ======================================================================== */}
      {quickViewProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/50" onClick={() => setQuickViewProduct(null)} />
          <div className="relative w-full max-w-2xl bg-[#F8F5EF] rounded-2xl overflow-hidden shadow-2xl border border-[#E9DFD2] grid grid-cols-1 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setQuickViewProduct(null)}
              aria-label="Close quick view"
              className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center border border-[#E9DFD2]"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="aspect-square bg-white">
              <img
                src={quickViewProduct.image}
                alt={quickViewProduct.altText}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 flex flex-col justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-widest text-[#A5AD91] font-medium">
                  {quickViewProduct.categoryLabel}
                </p>
                <h2 className="font-serif text-2xl text-[#292929] mt-1">{quickViewProduct.name}</h2>
                <p className="text-lg font-medium text-[#344638] mt-2">
                  {formatINR(quickViewProduct.price)}
                </p>
                <p className="text-xs text-[#292929]/75 mt-3 leading-relaxed">
                  {quickViewProduct.shortDescription}
                </p>
                <div className="mt-4 pt-3 border-t border-[#E9DFD2] text-xs text-[#292929]/65 space-y-1">
                  <p>
                    <strong>Net Quantity:</strong> {quickViewProduct.netQuantity}
                  </p>
                  <p>
                    <strong>{quickViewProduct.suitableLabel}:</strong> {quickViewProduct.suitableFor}
                  </p>
                </div>
              </div>
              <div className="mt-6 space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    addProductToCart(quickViewProduct, 1, true);
                    setQuickViewProduct(null);
                  }}
                  className="w-full py-3 rounded-full bg-[#344638] text-[#F8F5EF] text-xs uppercase tracking-wider font-medium"
                >
                  Add to Bag
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const slug = quickViewProduct.slug;
                    setQuickViewProduct(null);
                    navigate({ type: 'product', slug });
                  }}
                  className="w-full py-2.5 rounded-full border border-[#344638] text-[#344638] text-xs uppercase tracking-wider font-medium"
                >
                  View Full Details
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================
          CHECKOUT & PAYMENT GATEWAY READINESS MODAL (NO FAKE PAYMENT SIMULATION)
      ======================================================================== */}
      {checkoutModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/50" onClick={() => setCheckoutModalOpen(false)} />
          <div className="relative w-full max-w-lg bg-[#F8F5EF] rounded-2xl border border-[#E9DFD2] shadow-2xl p-6 sm:p-7 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-[#E9DFD2]">
              <h2 className="font-serif text-2xl text-[#292929]">Checkout Preview</h2>
              <button
                type="button"
                onClick={() => setCheckoutModalOpen(false)}
                aria-label="Close checkout preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 p-4 rounded-xl bg-amber-50 border border-amber-200 flex gap-3">
              <AlertCircle className="w-5 h-5 text-amber-800 shrink-0 mt-0.5" />
              <div className="text-xs text-amber-950 leading-relaxed">
                <strong>Payment Gateway Not Connected Yet:</strong> Live checkout and order
                placement are intentionally disabled until Razorpay and your e-commerce backend
                (Shopify or headless store) are connected. No payment is charged or simulated.
              </div>
            </div>

            <div className="mt-5 bg-white rounded-xl border border-[#E9DFD2] p-4 space-y-2 text-xs">
              <h3 className="font-semibold text-[#292929] uppercase tracking-wider mb-2">
                Order Estimate ({cartCount} item{cartCount === 1 ? '' : 's'})
              </h3>
              {cart.map((i) => (
                <div key={i.id} className="flex justify-between text-[#292929]/80">
                  <span>
                    {i.name} × {i.quantity}
                  </span>
                  <span>{formatINR(i.price * i.quantity)}</span>
                </div>
              ))}
              <div className="border-t border-[#F8F5EF] pt-2 mt-2 flex justify-between font-semibold text-sm text-[#292929]">
                <span>Estimated Total (INR)</span>
                <span>{formatINR(estimatedTotal)}</span>
              </div>
            </div>

            <div className="mt-5 space-y-2 text-xs text-[#292929]/75">
              <p className="font-medium text-[#292929]">Integration Readiness:</p>
              <div className="grid grid-cols-2 gap-2">
                <div className="p-2.5 rounded-lg bg-white border border-[#E9DFD2]">
                  <span className="block font-medium text-[#344638]">Razorpay</span>
                  <span className="text-[11px]">{STORE_CONFIG.integrations.razorpay.status}</span>
                </div>
                <div className="p-2.5 rounded-lg bg-white border border-[#E9DFD2]">
                  <span className="block font-medium text-[#344638]">Store Backend</span>
                  <span className="text-[11px]">Shopify / Headless API</span>
                </div>
                <div className="p-2.5 rounded-lg bg-white border border-[#E9DFD2]">
                  <span className="block font-medium text-[#344638]">WhatsApp Business</span>
                  <span className="text-[11px]">Order Assist Ready</span>
                </div>
                <div className="p-2.5 rounded-lg bg-white border border-[#E9DFD2]">
                  <span className="block font-medium text-[#344638]">Courier Tracking</span>
                  <span className="text-[11px]">Webhook Ready</span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setCheckoutModalOpen(false)}
                className="px-5 py-2.5 rounded-full bg-[#344638] text-[#F8F5EF] text-xs uppercase tracking-wider font-medium"
              >
                Continue Browsing
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================
          ACCOUNT / ORDER TRACKING READINESS MODAL
      ======================================================================== */}
      {accountOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/45" onClick={() => setAccountOpen(false)} />
          <div className="relative w-full max-w-md bg-[#F8F5EF] rounded-2xl border border-[#E9DFD2] p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-[#E9DFD2]">
              <h2 className="font-serif text-2xl text-[#292929]">Account & Order Tracking</h2>
              <button type="button" onClick={() => setAccountOpen(false)} aria-label="Close account">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm text-[#292929]/75">
              <p>
                Customer sign-in, saved addresses, and live order tracking will activate once
                connected to your Shopify or headless e-commerce backend.
              </p>
              <div className="p-3.5 rounded-xl bg-white border border-[#E9DFD2] text-xs space-y-1.5">
                <p className="font-medium text-[#344638] flex items-center gap-1.5">
                  <Package className="w-4 h-4" /> Saved in This Browser
                </p>
                <p>Items in Bag: {cartCount}</p>
                <p>Saved in Wishlist: {wishlist.length}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================
          SEO, SITEMAP & INTEGRATION SPEC MODAL
      ======================================================================== */}
      {seoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/50" onClick={() => setSeoModalOpen(false)} />
          <div className="relative w-full max-w-2xl bg-[#F8F5EF] rounded-2xl border border-[#E9DFD2] shadow-2xl p-6 max-h-[88vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-[#E9DFD2]">
              <h2 className="font-serif text-2xl text-[#292929]">
                SEO Architecture & Readiness Inspector
              </h2>
              <button type="button" onClick={() => setSeoModalOpen(false)} aria-label="Close SEO modal">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="mt-4 space-y-4 text-xs">
              <div className="bg-white p-4 rounded-xl border border-[#E9DFD2]">
                <p className="font-semibold text-[#344638] uppercase tracking-wider mb-1">
                  Active Page Metadata (Live in &lt;head&gt;)
                </p>
                <p>
                  <strong>Title:</strong> {seoSnapshot.title}
                </p>
                <p className="mt-1">
                  <strong>Meta Description:</strong> {seoSnapshot.description}
                </p>
                <p className="mt-1">
                  <strong>SEO-Friendly Path:</strong> {seoSnapshot.canonicalPath}
                </p>
              </div>

              <div className="bg-white p-4 rounded-xl border border-[#E9DFD2]">
                <p className="font-semibold text-[#344638] uppercase tracking-wider mb-1.5">
                  JSON-LD Structured Data (Organization / Product / FAQPage)
                </p>
                <pre className="bg-[#292929] text-[#F8F5EF] p-3 rounded-lg overflow-x-auto text-[11px]">
                  {JSON.stringify(
                    [seoSnapshot.organizationSchema, seoSnapshot.productSchema, seoSnapshot.faqSchema].filter(Boolean),
                    null,
                    2
                  )}
                </pre>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-white p-4 rounded-xl border border-[#E9DFD2]">
                  <p className="font-semibold text-[#344638] uppercase tracking-wider mb-1.5">
                    robots.txt Ready
                  </p>
                  <pre className="bg-[#F8F5EF] p-2.5 rounded text-[11px] text-[#292929]">
{`User-agent: *
Allow: /
Sitemap: https://vellorabeaut.in/sitemap.xml`}
                  </pre>
                </div>
                <div className="bg-white p-4 rounded-xl border border-[#E9DFD2]">
                  <p className="font-semibold text-[#344638] uppercase tracking-wider mb-1.5">
                    XML Sitemap URLs ({PRODUCTS.length + 5} routes)
                  </p>
                  <ul className="space-y-1 text-[11px] text-[#292929]/75 max-h-28 overflow-y-auto">
                    <li>/</li>
                    <li>/shop</li>
                    <li>/collections/combos</li>
                    <li>/about</li>
                    <li>/contact</li>
                    {PRODUCTS.map((p) => (
                      <li key={p.id}>/products/{p.slug}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================
          FLOATING WHATSAPP BUSINESS BUTTON
      ======================================================================== */}
      <div className="fixed bottom-20 lg:bottom-6 right-5 z-40">
        {whatsappOpen && (
          <div className="mb-3 w-72 bg-white rounded-2xl shadow-xl border border-[#E9DFD2] overflow-hidden">
            <div className="bg-[#344638] text-[#F8F5EF] px-4 py-3 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold">Vellora Beaut Concierge</p>
                <p className="text-[10px] text-[#F8F5EF]/75">WhatsApp Business (Configurable)</p>
              </div>
              <button type="button" onClick={() => setWhatsappOpen(false)} aria-label="Close WhatsApp">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 text-xs text-[#292929]/80 space-y-3">
              <p>
                Need help choosing a routine or checking product details? Configure your official
                WhatsApp Business number in <code className="bg-[#F8F5EF] px-1 rounded">STORE_CONFIG</code>.
              </p>
              <a
                href={`https://wa.me/${STORE_CONFIG.whatsappBusinessNumber}?text=${encodeURIComponent(
                  'Hello Vellora Beaut, I would like to know more about your skincare essentials.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-full bg-[#344638] text-[#F8F5EF] text-xs font-medium flex items-center justify-center gap-1.5 hover:bg-[#263529]"
              >
                Open WhatsApp Chat <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}
        <button
          type="button"
          onClick={() => setWhatsappOpen((o) => !o)}
          aria-label="WhatsApp Business Support"
          className="w-12 h-12 rounded-full bg-[#344638] text-[#F8F5EF] shadow-lg hover:bg-[#263529] transition-transform hover:scale-105 flex items-center justify-center border border-[#C4A574]/40"
        >
          <MessageCircle className="w-5 h-5" />
        </button>
      </div>

      {/* TOAST FEEDBACK */}
      {toast && (
        <div className="fixed bottom-24 lg:bottom-8 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full bg-[#292929] text-[#F8F5EF] text-xs font-medium shadow-xl flex items-center gap-2">
          <Info className="w-3.5 h-3.5 text-[#C4A574]" />
          {toast}
        </div>
      )}
    </div>
  );
}
