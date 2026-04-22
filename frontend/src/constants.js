// src/constants.js

export const STORE_INFO = {
  name: 'Sleemans Group',
  shortName: 'Sleemans',
  tagline: 'Local gas bottles, pool essentials, and practical buying guides.',
  address: 'Sleemans Group, Swindon, SN3 4PN',
  phoneDisplay: '01793 000000',
  phoneLink: '+441793000000',
  email: 'orders@sleemansgroup.co.uk',
  openingHours: [
    'Mon-Fri: 08:00 - 17:30',
    'Saturday: 08:30 - 16:00',
    'Sunday: Closed',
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
  'Free local delivery on eligible gas bottle orders',
  'Best price in town for key gas and pool essentials',
  'Friendly guidance for first-time and returning buyers',
];

export const DELIVERY_COVERAGE = {
  supportedPrefixes: ['SN1', 'SN2', 'SN3', 'SN4', 'SN5', 'SN6', 'SN25', 'GL7'],
  notesByPrefix: {
    SN1: 'Swindon central delivery window is usually Tue/Fri.',
    SN2: 'North Swindon rounds are usually Tue/Fri.',
    SN3: 'East Swindon same-week slots are commonly available.',
    SN4: 'West Swindon and Wroughton are usually midweek.',
    SN5: 'West Swindon rounds are usually midweek.',
    SN6: 'Highworth and nearby villages are usually Thu.',
    SN25: 'Orbital area rounds are usually Tue/Fri.',
    GL7: 'Cirencester fringe delivery available on selected days.',
  },
};

export const PRODUCT_CATEGORIES = [
  { id: 'all', label: 'All Products' },
  { id: 'gas', label: 'Gas Bottles' },
  { id: 'pool', label: 'Pool Care' },
];

export const PRODUCTS = [
  {
    id: 'PATIO-5KG',
    name: '5kg Patio Gaslight Cylinder',
    category: 'gas',
    price: 42.0,
    imageUrl: 'https://images.unsplash.com/photo-1517486430290-35657bdcef51?auto=format&fit=crop&w=900&q=80',
    description: 'Compact patio bottle for smaller heaters and short BBQ sessions.',
    uses: 'Small patio heaters, compact BBQ setups, occasional outdoor use.',
  },
  {
    id: 'PROPANE-13KG',
    name: '13kg Propane Cylinder',
    category: 'gas',
    price: 61.5,
    imageUrl: 'https://images.unsplash.com/photo-1520095972714-909e91b038e5?auto=format&fit=crop&w=900&q=80',
    description: 'Popular high-capacity cylinder for frequent patio heater usage.',
    uses: 'Large patio heaters, seasonal outdoor cooking, frequent use households.',
  },
  {
    id: 'BUTANE-15KG',
    name: '15kg Butane Cylinder',
    category: 'gas',
    price: 57.0,
    imageUrl: 'https://images.unsplash.com/photo-1505253216365-6d67cbbb89c8?auto=format&fit=crop&w=900&q=80',
    description: 'Steady butane option suited to selected indoor-compatible setups.',
    uses: 'Indoor-compatible appliances and steady medium-output demand.',
  },
  {
    id: 'PROPANE-19KG',
    name: '19kg Propane Cylinder',
    category: 'gas',
    price: 83.0,
    imageUrl: 'https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=900&q=80',
    description: 'Longer-running propane choice for heavier commercial-style demand.',
    uses: 'Frequent all-weather use and higher draw appliances.',
  },
  {
    id: 'POOL-CHLORINE-5L',
    name: 'Pool Chlorine Liquid 5L',
    category: 'pool',
    price: 18.5,
    imageUrl: 'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?auto=format&fit=crop&w=900&q=80',
    description: 'Routine sanitiser for daily pool water quality management.',
    uses: 'Daily chlorine maintenance and algae prevention routines.',
  },
  {
    id: 'POOL-PH-PLUS-2KG',
    name: 'pH Plus Granules 2kg',
    category: 'pool',
    price: 13.0,
    imageUrl: 'https://images.unsplash.com/photo-1559599238-308793637427?auto=format&fit=crop&w=900&q=80',
    description: 'Raises low pH to help keep treatment chemicals effective.',
    uses: 'Balancing acidic pool water for better swimmer comfort.',
  },
  {
    id: 'POOL-STARTER-KIT',
    name: 'Pool Starter Care Kit',
    category: 'pool',
    price: 49.0,
    imageUrl: 'https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?auto=format&fit=crop&w=900&q=80',
    description: 'Starter bundle for new pool owners beginning weekly treatment.',
    uses: 'New pool setup, weekly balancing, and treatment basics.',
  },
  {
    id: 'POOL-FILTER-SAND-25KG',
    name: 'Filter Sand 25kg Bag',
    category: 'pool',
    price: 16.0,
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
    description: 'Replacement media to support clear circulation and filtration.',
    uses: 'Seasonal filter maintenance and circulation refresh cycles.',
  },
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