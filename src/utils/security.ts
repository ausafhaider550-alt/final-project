import {
  LUBRICANT_PRODUCTS,
  type OrderItem,
  type PlacedOrder,
  type ProductCategory,
} from '../data/lubricants';

const ALLOWED_PAYMENT_METHODS: PlacedOrder['paymentMethod'][] = [
  'Cash on Delivery',
  'Pickup at Basirpur Shop',
  'Confirm on Call',
];

const PRODUCT_BY_ID = new Map(LUBRICANT_PRODUCTS.map((p) => [p.id, p]));
const ALLOWED_ORDER_ID_RE = /^BT-\d{4,8}$/;
const ALLOWED_LOCAL_IMAGE_RE = /^\/(?:images|src\/assets\/images)\/[a-zA-Z0-9._/-]+$/;
const CONTROL_CHARS_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u202A-\u202E\u2066-\u2069]/g;

export const MAX_ORDER_QTY = 999;
export const MAX_CART_ITEMS = 50;
export const MAX_RECENT_ORDERS = 10;

export function sanitizeText(value: unknown, maxLength = 200): string {
  if (typeof value !== 'string') return '';
  return value.replace(CONTROL_CHARS_RE, '').trim().slice(0, maxLength);
}

export function sanitizePhone(value: unknown): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(CONTROL_CHARS_RE, '')
    .replace(/[^0-9+\-\s()]/g, '')
    .trim()
    .slice(0, 22);
}

export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

export function clampQuantity(value: unknown): number {
  const num = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(num)) return 1;
  return Math.min(MAX_ORDER_QTY, Math.max(1, Math.floor(num)));
}

export function getSafeExternalUrl(raw: unknown, fallback = 'https://www.goodyearlubricants.me/'): string {
  if (typeof raw !== 'string') return fallback;
  try {
    const parsed = new URL(raw.trim());
    if (parsed.protocol === 'https:') {
      return parsed.toString();
    }
    return fallback;
  } catch {
    return fallback;
  }
}

export function getSafeLocalImage(raw: unknown, fallback = '/images/products/splendour.jpg'): string {
  if (typeof raw !== 'string') return fallback;
  const trimmed = raw.trim();
  if (trimmed.includes('..')) return fallback;
  return ALLOWED_LOCAL_IMAGE_RE.test(trimmed) ? trimmed : fallback;
}

export function generateOrderId(): string {
  const min = 100000;
  const range = 900000;
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    const arr = new Uint32Array(1);
    window.crypto.getRandomValues(arr);
    return `BT-${min + (arr[0] % range)}`;
  }
  return `BT-${Math.floor(min + Math.random() * range)}`;
}

export function sanitizeOrderItem(raw: unknown): OrderItem | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  const productId = sanitizeText(obj.productId, 80);
  const catalogProduct = PRODUCT_BY_ID.get(productId);
  if (!catalogProduct) return null;

  const grade = sanitizeText(obj.grade, 60) || catalogProduct.primaryGrade;
  const packSize = sanitizeText(obj.packSize, 60) || 'Standard Pack (Confirm)';
  const quantity = clampQuantity(obj.quantity);
  const key = `${catalogProduct.id}__${grade}__${packSize}`;

  return {
    key,
    productId: catalogProduct.id,
    name: catalogProduct.name,
    category: catalogProduct.category as ProductCategory,
    image: getSafeLocalImage(catalogProduct.image),
    grade,
    packSize,
    quantity,
  };
}

export function sanitizeCartItems(raw: unknown): OrderItem[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const valid: OrderItem[] = [];
  for (const entry of raw) {
    if (valid.length >= MAX_CART_ITEMS) break;
    const item = sanitizeOrderItem(entry);
    if (!item || seen.has(item.key)) continue;
    seen.add(item.key);
    valid.push(item);
  }
  return valid;
}

export function sanitizePlacedOrders(raw: unknown): PlacedOrder[] {
  if (!Array.isArray(raw)) return [];
  const valid: PlacedOrder[] = [];
  for (const entry of raw) {
    if (valid.length >= MAX_RECENT_ORDERS) break;
    if (!entry || typeof entry !== 'object') continue;
    const obj = entry as Record<string, unknown>;
    const id = sanitizeText(obj.id, 16);
    if (!ALLOWED_ORDER_ID_RE.test(id)) continue;

    const customerName = sanitizeText(obj.customerName, 100);
    const phone = sanitizePhone(obj.phone);
    const address = sanitizeText(obj.address, 250);
    if (!customerName || !isValidPhone(phone) || !address) continue;

    const rawPayment = sanitizeText(obj.paymentMethod, 40) as PlacedOrder['paymentMethod'];
    const paymentMethod = ALLOWED_PAYMENT_METHODS.includes(rawPayment)
      ? rawPayment
      : 'Cash on Delivery';

    const items = sanitizeCartItems(obj.items);
    if (items.length === 0) continue;

    valid.push({
      id,
      createdAt: sanitizeText(obj.createdAt, 60) || 'Saved Order',
      customerName,
      phone,
      city: sanitizeText(obj.city, 100) || 'Basirpur, District Okara',
      address,
      paymentMethod,
      notes: sanitizeText(obj.notes, 400),
      items,
    });
  }
  return valid;
}
