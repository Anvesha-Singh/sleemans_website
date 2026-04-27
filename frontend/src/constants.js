// src/constants.js

export const STORE_INFO = {
  name: 'Sleemans',
  shortName: 'Sleemans Gas',
  tagline: 'Local gas bottles, pool and spa care products, with practical buying advice.',
  address: '154 Swindon Rd,\nSwindon - SN3 4PN',
  mapsDirectionsLink: 'https://www.google.com/maps/dir/?api=1&destination=Sleemans+Group+Swindon+SN3+4PN',
  phoneDisplay: '01793 822087',
  phoneLink: '+441793822087',
  email: 'info@sleemans.co.uk',
  openingHours: [
    'Mon-Sat: 08:30 - 18:30',
    'Sunday: 10:00 - 16:00',
  ],
};

export const OFFER_BANNERS = [
  {
    id: 'offer-gas',
    eyebrow: 'Local Offer',
    title: 'Free local delivery on gas bottle orders',
    subtitle: 'Order by phone and we will confirm your nearest available delivery slot.',
    cta: 'Explore Gas Bottles',
    targetView: 'catalogue',
    targetFilter: 'gas',
    theme: 'from-slate-950 via-slate-900 to-sky-dark',
  },
  {
    id: 'offer-pool',
    eyebrow: 'Seasonal Offer',
    title: 'Pool care bundles priced for weekly maintenance',
    subtitle: 'Build your treatment list before visiting store for pickup advice.',
    cta: 'Explore Pool Products',
    targetView: 'catalogue',
    targetFilter: 'pool',
    theme: 'from-slate-900 via-brand-dark to-brand',
  },
  {
    id: 'offer-guides',
    eyebrow: 'Need Help?',
    title: 'Use our gas and pool guides before you buy',
    subtitle: 'Pick the right bottle size and estimate suitable pool dimensions quickly.',
    cta: 'Open Gas Guide',
    targetView: 'gas-guide',
    targetFilter: 'all',
    theme: 'from-slate-900 via-cyan-800 to-sky-dark',
  },
];

export const HOMEPAGE_BENEFITS = [
  'Family run independent serving our local community.',
  'THE best prices in town across gas, pool, and spa essentials.',
  'FREE same day delivery*.',
];

export const PRODUCT_CATEGORIES = [
  { id: 'all', label: 'All Products' },
  { id: 'gas', label: 'Gas Bottles' },
  { id: 'pool', label: 'Pool Care' },
];

export const GAS_GUIDES = [
  {
    id: 'gas-small-garden',
    title: 'Small Garden / Light Weekend Use',
    recommendation: '5kg Patio Gaslight',
    details: 'Ideal if your heater runs for short sessions and storage space is limited.',
    productHint: '5kg',
  },
  {
    id: 'gas-regular-family',
    title: 'Regular Family Patio Use',
    recommendation: '13kg Propane',
    details: 'Best all-rounder for frequent evenings and medium-sized patio heaters.',
    productHint: '13kg',
  },
  {
    id: 'gas-heavy-demand',
    title: 'Heavy / High-Demand Use',
    recommendation: '19kg Propane',
    details: 'Provides longer runtime and fewer swap-outs for high usage patterns.',
    productHint: '19kg',
  },
];

export const POOL_GUIDES = [
  {
    id: 'pool-guide-1',
    title: 'Family Splash Pool',
    details: 'For occasional use and younger children, prioritize safe depth and easy cleaning.',
  },
  {
    id: 'pool-guide-2',
    title: 'Fitness / Lap Pool',
    details: 'Prioritize length and circulation; size selection should account for swim direction.',
  },
  {
    id: 'pool-guide-3',
    title: 'Entertaining Pool',
    details: 'Balance social space with treatment workload and realistic weekly maintenance time.',
  },
];

export const POOL_SIZE_RECOMMENDATIONS = [
  {
    key: 'compact',
    label: 'Compact (2-4 people)',
    maxUsers: 4,
    minArea: 10,
    maxArea: 20,
    suggestion: 'Approx. 3m x 4m to 4m x 5m pool footprint.',
  },
  {
    key: 'medium',
    label: 'Medium (4-6 people)',
    maxUsers: 6,
    minArea: 20,
    maxArea: 35,
    suggestion: 'Approx. 4m x 6m to 5m x 7m pool footprint.',
  },
  {
    key: 'large',
    label: 'Large (6+ people)',
    maxUsers: 20,
    minArea: 35,
    maxArea: 999,
    suggestion: 'Approx. 5m x 8m or larger, based on available garden layout.',
  },
];