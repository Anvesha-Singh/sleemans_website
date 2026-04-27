import Papa from 'papaparse';
import { CYLINDER_C1_CODE } from './gasExchange';

const PRODUCT_CODE = 'Product Code';
const ITEM_NAME = 'Item name';
const VARIATIONS = 'Variations';
const CATEGORY = 'Category';
const PRICE = 'Price';
const REGULAR_PRICE = 'Regular price (before sale)';
const SPECIFICATION = 'Specification';
const DESCRIPTION = 'Description (Online Store and Invoices only)';
const INSTRUCTIONS = 'Instructions';
const MODIFIERS = 'Modifiers';
const IMAGE_1 = 'Image 1';
const VISIBLE = 'Display item in Online Store? (Yes/No)';
const DISPLAY_COLOR = 'Display colour in POS checkout';
const ITEM_ID = 'Item id (Do not change)';
const VARIANT_ID = 'Variant id (Do not change)';
const LINKED_PRODUCT_1 = 'Linked Product 1';
const LINKED_PRODUCT_2 = 'Linked Product 2';
const LINKED_PRODUCT_3 = 'Linked Product 3';

const COLOR_MAP = {
  red: '#dc2626',
  'light red': '#f87171',
  'dark red': '#991b1b',
  blue: '#2563eb',
  'light blue': '#60a5fa',
  'dark blue': '#1d4ed8',
  green: '#16a34a',
  'light green': '#4ade80',
  'dark green': '#166534',
  orange: '#f97316',
  yellow: '#eab308',
  purple: '#9333ea',
  pink: '#ec4899',
  grey: '#6b7280',
  gray: '#6b7280',
  black: '#111827',
};

function isYes(value) {
  return String(value || '').trim().toLowerCase() === 'yes';
}

function parsePrice(row) {
  const parsedPrice = Number.parseFloat(String(row[PRICE] || '').trim());
  if (Number.isFinite(parsedPrice)) {
    return parsedPrice;
  }

  const parsedRegularPrice = Number.parseFloat(String(row[REGULAR_PRICE] || '').trim());
  return Number.isFinite(parsedRegularPrice) ? parsedRegularPrice : 0;
}

function parseSegment(rawCategory) {
  const category = String(rawCategory || '').toLowerCase();
  if (
    category.includes('gas') ||
    category.includes('propane') ||
    category.includes('butane') ||
    category.includes('campingaz')
  ) {
    return 'gas';
  }

  return 'pool';
}

function toCategoryId(label) {
  return String(label || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function getDisplayColor(rawColor) {
  const key = String(rawColor || '').trim().toLowerCase();
  return COLOR_MAP[key] || '#475569';
}

function toProduct(row, index, parentRow) {
  const productCode = String(row[PRODUCT_CODE] || parentRow?.[PRODUCT_CODE] || '').trim();
  const directName = String(row[ITEM_NAME] || '').trim();
  const variationName = String(row[VARIATIONS] || '').trim();
  const parentName = String(parentRow?.[ITEM_NAME] || '').trim();
  const name = directName || (variationName && parentName ? `${parentName} - ${variationName}` : '');
  if (!name) {
    return null;
  }

  const isVisible = isYes(row[VISIBLE]) || (parentRow && isYes(parentRow[VISIBLE]));
  if (!isVisible) {
    return null;
  }

  const price = parsePrice(row);
  if (!Number.isFinite(price) || (price <= 0 && productCode !== CYLINDER_C1_CODE)) {
    return null;
  }

  const categoryLabel = String(row[CATEGORY] || parentRow?.[CATEGORY] || 'Uncategorised').trim();
  const id = String(row[VARIANT_ID] || row[ITEM_ID] || `csv-product-${index + 1}`).trim();
  const linkedProductCodes = [
    row[LINKED_PRODUCT_1],
    row[LINKED_PRODUCT_2],
    row[LINKED_PRODUCT_3],
    parentRow?.[LINKED_PRODUCT_1],
    parentRow?.[LINKED_PRODUCT_2],
    parentRow?.[LINKED_PRODUCT_3],
  ]
    .map((value) => String(value || '').trim())
    .filter(Boolean);

  const searchableText = [
    productCode,
    name,
    categoryLabel,
    String(row[DESCRIPTION] || parentRow?.[DESCRIPTION] || '').trim(),
    String(row[SPECIFICATION] || parentRow?.[SPECIFICATION] || '').trim(),
    String(row[INSTRUCTIONS] || parentRow?.[INSTRUCTIONS] || '').trim(),
    String(row[MODIFIERS] || parentRow?.[MODIFIERS] || '').trim(),
    ...linkedProductCodes,
  ]
    .join(' ')
    .toLowerCase();

  return {
    id,
    productCode,
    name,
    category: parseSegment(categoryLabel),
    segment: parseSegment(categoryLabel),
    categoryLabel,
    categoryId: toCategoryId(categoryLabel),
    colorHex: getDisplayColor(row[DISPLAY_COLOR] || parentRow?.[DISPLAY_COLOR]),
    price,
    isCatalogueVisible: productCode !== CYLINDER_C1_CODE,
    imageUrl: String(row[IMAGE_1] || parentRow?.[IMAGE_1] || '').trim(),
    description: String(row[DESCRIPTION] || parentRow?.[DESCRIPTION] || '').trim(),
    specification: String(row[SPECIFICATION] || parentRow?.[SPECIFICATION] || '').trim(),
    instructions: String(row[INSTRUCTIONS] || parentRow?.[INSTRUCTIONS] || '').trim(),
    uses: String(row[MODIFIERS] || parentRow?.[MODIFIERS] || '').trim(),
    linkedProductCodes,
    searchText: searchableText,
  };
}

export async function loadProductsFromCsv(csvPath = '/products.csv') {
  const response = await fetch(csvPath, { cache: 'no-store' });

  if (!response.ok) {
    throw new Error(`Could not fetch CSV file: ${response.status}`);
  }

  const csvText = await response.text();
  const parsed = Papa.parse(csvText, {
    header: true,
    skipEmptyLines: 'greedy',
  });

  const products = [];
  let activeParentRow = null;

  parsed.data.forEach((row, index) => {
    const hasItemName = String(row[ITEM_NAME] || '').trim().length > 0;
    if (hasItemName) {
      activeParentRow = row;
    }

    const mappedProduct = toProduct(row, index, hasItemName ? null : activeParentRow);
    if (mappedProduct) {
      products.push(mappedProduct);
    }
  });

  // Keep the first instance for duplicate IDs from exports.
  const uniqueProducts = [];
  const seenIds = new Set();
  products.forEach((product) => {
    if (seenIds.has(product.id)) {
      return;
    }
    seenIds.add(product.id);
    uniqueProducts.push(product);
  });

  return uniqueProducts;
}
