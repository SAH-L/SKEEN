export interface Product {
  id: string;
  name: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  category: string;
  concerns: string[];
  skinType: string[];
  description: string;
  featured?: boolean;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Hydra-Glow Vitamin C Serum',
    price: 1299,
    rating: 4.8,
    reviews: 342,
    image: 'https://images.unsplash.com/photo-1686121522744-dc323ce3fb26?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXJ1bSUyMGJvdHRsZSUyMGNvc21ldGljfGVufDF8fHx8MTc2MzQ1MTQzOHww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Serum',
    concerns: ['Dark Spots', 'Dullness', 'Fine Lines'],
    skinType: ['All Skin Types', 'Combination', 'Oily'],
    description: 'Brightening serum with 15% Vitamin C to reduce dark spots and boost radiance.',
    featured: true,
  },
  {
    id: '2',
    name: 'Niacinamide Pore Refiner',
    price: 899,
    rating: 4.9,
    reviews: 523,
    image: 'https://images.unsplash.com/photo-1620917669809-1af0497965de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwc2tpbmNhcmUlMjBwcm9kdWN0c3xlbnwxfHx8fDE3NjM0NTE0Mzh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Serum',
    concerns: ['Pores', 'Oiliness', 'Texture'],
    skinType: ['Oily', 'Combination', 'Acne-Prone'],
    description: 'Minimizes pores and controls oil with 10% Niacinamide.',
    featured: true,
  },
  {
    id: '3',
    name: 'Barrier Repair Night Cream',
    price: 1699,
    rating: 4.7,
    reviews: 289,
    image: 'https://images.unsplash.com/photo-1667242003558-e42942d2b911?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYWNlJTIwY3JlYW0lMjBqYXJ8ZW58MXx8fHwxNzYzNDQzMjkyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Moisturizer',
    concerns: ['Dryness', 'Sensitivity', 'Barrier Damage'],
    skinType: ['Dry', 'Sensitive', 'Normal'],
    description: 'Rich night cream with ceramides and peptides to restore skin barrier.',
    featured: true,
  },
  {
    id: '4',
    name: 'AHA/BHA Exfoliating Toner',
    price: 899,
    rating: 4.6,
    reviews: 417,
    image: 'https://images.unsplash.com/photo-1599847987657-881f11b92a75?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxza2luY2FyZSUyMHJvdXRpbmV8ZW58MXx8fHwxNzYzNDQ4OTYxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Toner',
    concerns: ['Texture', 'Dullness', 'Blackheads'],
    skinType: ['Oily', 'Combination', 'Normal'],
    description: 'Gentle exfoliating toner with glycolic and salicylic acid.',
    featured: true,
  },
  {
    id: '5',
    name: 'Retinol Renewal Serum',
    price: 1699,
    rating: 4.9,
    reviews: 612,
    image: 'https://images.unsplash.com/photo-1686121522744-dc323ce3fb26?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXJ1bSUyMGJvdHRsZSUyMGNvc21ldGljfGVufDF8fHx8MTc2MzQ1MTQzOHww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Serum',
    concerns: ['Wrinkles', 'Fine Lines', 'Texture'],
    skinType: ['Normal', 'Dry', 'Combination'],
    description: 'Advanced retinol formula to reduce signs of aging.',
  },
  {
    id: '6',
    name: 'Hyaluronic Hydration Boost',
    price: 1299,
    rating: 4.8,
    reviews: 456,
    image: 'https://images.unsplash.com/photo-1620917669809-1af0497965de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwc2tpbmNhcmUlMjBwcm9kdWN0c3xlbnwxfHx8fDE3NjM0NTE0Mzh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Serum',
    concerns: ['Dryness', 'Fine Lines', 'Dehydration'],
    skinType: ['All Skin Types', 'Dry', 'Sensitive'],
    description: 'Triple-weight hyaluronic acid for deep hydration.',
  },
  {
    id: '7',
    name: 'Gentle Foaming Cleanser',
    price: 899,
    rating: 4.7,
    reviews: 389,
    image: 'https://images.unsplash.com/photo-1599847987657-881f11b92a75?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxza2luY2FyZSUyMHJvdXRpbmV8ZW58MXx8fHwxNzYzNDQ4OTYxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Cleanser',
    concerns: ['Impurities', 'Makeup Removal'],
    skinType: ['All Skin Types', 'Sensitive', 'Normal'],
    description: 'pH-balanced gentle cleanser suitable for daily use.',
  },
  {
    id: '8',
    name: 'SPF 50+ Daily Defense',
    price: 1299,
    rating: 4.9,
    reviews: 734,
    image: 'https://images.unsplash.com/photo-1667242003558-e42942d2b911?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYWNlJTIwY3JlYW0lMjBqYXJ8ZW58MXx8fHwxNzYzNDQzMjkyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Sunscreen',
    concerns: ['UV Protection', 'Aging Prevention'],
    skinType: ['All Skin Types', 'Oily', 'Combination'],
    description: 'Lightweight, non-greasy sunscreen with broad-spectrum protection.',
  },
];

export const skinConcerns = [
  'Dark Spots',
  'Dullness',
  'Fine Lines',
  'Wrinkles',
  'Pores',
  'Oiliness',
  'Texture',
  'Dryness',
  'Sensitivity',
  'Barrier Damage',
  'Blackheads',
  'Acne',
  'Dehydration',
  'UV Protection',
];

export const skinTypes = [
  'All Skin Types',
  'Dry',
  'Oily',
  'Combination',
  'Normal',
  'Sensitive',
  'Acne-Prone',
];

export const categories = [
  'All Products',
  'Cleanser',
  'Serum',
  'Moisturizer',
  'Toner',
  'Sunscreen',
];