import {
  CheckCircle2,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import {
  buildWhatsAppUrl,
  BUSINESS_INFO,
  type OrderItem,
  type PlacedOrder,
} from '../data/lubricants';
import {
  generateOrderId,
  isValidPhone,
  sanitizePhone,
  sanitizeText,
} from '../utils/security';

interface OrderCartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: OrderItem[];
  recentOrders: PlacedOrder[];
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
  onPlaceOrder: (order: PlacedOrder) => void;
  onRemoveRecentOrder: (orderId: string) => void;
  onClearRecentOrders: () => void;
  onBrowseProducts: () => void;
}

const PAYMENT_OPTIONS: PlacedOrder['paymentMethod'][] = [
  'Cash on Delivery',
  'Pickup at Basirpur Shop',
  'Confirm on Call',
];

function formatOrderWhatsAppMessage(order: PlacedOrder): string {
  const lines = order.items.map(
    (item, idx) =>
      `${idx + 1}. ${item.name} | Grade: ${item.grade} | Pack: ${item.packSize} | Qty: ${item.quantity}`
  );
  return [
    `*New Online Order — ${order.id}*`,
    `Business: ${BUSINESS_INFO.name}`,
    `Customer: ${order.customerName}`,
    `Phone: ${order.phone}`,
    `City / Area: ${order.city}`,
    `Address: ${order.address}`,
    `Payment: ${order.paymentMethod}`,
    order.notes ? `Notes: ${order.notes}` : '',
    '',
    '*Ordered Items:*',
    ...lines,
    '',
    'Please confirm total PKR price and delivery timing.',
  ]
    .filter((l) => l !== undefined && !(l === '' && !lines.length))
    .join('\n');
}

export default function OrderCartDrawer({
  open,
  onClose,
  items,
  recentOrders,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onPlaceOrder,
  onRemoveRecentOrder,
  onClearRecentOrders,
  onBrowseProducts,
}: OrderCartDrawerProps) {
  const [tab, setTab] = useState<'cart' | 'history'>('cart');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Basirpur, District Okara');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] =
    useState<PlacedOrder['paymentMethod']>('Cash on Delivery');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<PlacedOrder | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (open && items.length > 0 && !confirmedOrder) {
      setTab('cart');
    }
  }, [open, items.length, confirmedOrder]);

  if (!open) return null;

  const totalUnits = items.reduce((sum, i) => sum + i.quantity, 0);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (items.length === 0) {
      setError('Please add at least one product to your order first.');
      return;
    }
    const cleanName = sanitizeText(customerName, 100);
    const cleanPhone = sanitizePhone(phone);
    const cleanCity = sanitizeText(city, 100) || 'Basirpur, District Okara';
    const cleanAddress = sanitizeText(address, 250);
    const cleanNotes = sanitizeText(notes, 400);

    if (!cleanName || cleanName.length < 2) {
      setError('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!isValidPhone(cleanPhone)) {
      setError('Please enter a valid phone or WhatsApp number (7–15 digits).');
      return;
    }
    if (!cleanAddress || cleanAddress.length < 5) {
      setError('Please enter a complete delivery address, shop name, or landmark.');
      return;
    }

    setIsSubmitting(true);
    setError('');
    const newOrder: PlacedOrder = {
      id: generateOrderId(),
      createdAt: new Date().toLocaleString('en-PK', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
      customerName: cleanName,
      phone: cleanPhone,
      city: cleanCity,
      address: cleanAddress,
      paymentMethod,
      notes: cleanNotes,
      items: items.map((i) => ({ ...i })),
    };
    onPlaceOrder(newOrder);
    setConfirmedOrder(newOrder);
    setCustomerName('');
    setPhone('');
    setAddress('');
    setNotes('');
    window.setTimeout(() => setIsSubmitting(false), 600);
  };

  return (
    <div
      className="fixed inset-0 z-[85] flex justify-end bg-[#05112B]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-drawer-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg h-[100svh] bg-white shadow-2xl flex flex-col border-l border-[#E2E8F0]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#071636] text-white px-4 sm:px-6 py-4 pt-[max(1rem,env(safe-area-inset-top))] flex items-center justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <h2
              id="order-drawer-title"
              className="font-display text-2xl font-extrabold uppercase tracking-wide flex items-center gap-2"
            >
              <ShoppingBag className="w-5 h-5 text-[#FFDD00] shrink-0" aria-hidden="true" />
              Online Order
            </h2>
            <p className="text-xs text-white/75 mt-0.5 tabular-nums truncate">
              Direct WhatsApp &amp; Phone: {BUSINESS_INFO.displayPhone}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close online order drawer"
            className="w-10 h-10 rounded-md bg-white/10 hover:bg-[#FFDD00] hover:text-[#071636] flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Segmented Tabs */}
        <div className="px-5 sm:px-6 py-3 bg-[#F2F6FF] border-b border-[#E2E8F0] flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setTab('cart');
              if (items.length > 0) setConfirmedOrder(null);
            }}
            className={`px-3.5 py-1.5 rounded-md text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
              tab === 'cart'
                ? 'bg-[#071636] text-[#FFDD00]'
                : 'text-[#071636] hover:bg-[#E5EDFC]'
            }`}
          >
            Current Order ({totalUnits})
          </button>
          <button
            type="button"
            onClick={() => setTab('history')}
            className={`px-3.5 py-1.5 rounded-md text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
              tab === 'history'
                ? 'bg-[#071636] text-[#FFDD00]'
                : 'text-[#071636] hover:bg-[#E5EDFC]'
            }`}
          >
            Recent Orders ({recentOrders.length})
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
          {tab === 'history' ? (
            recentOrders.length === 0 ? (
              <div className="py-12 text-center">
                <ShoppingBag className="w-10 h-10 text-[#94A3B8] mx-auto" aria-hidden="true" />
                <p className="mt-3 font-display text-2xl font-bold text-[#071636]">
                  No Recent Orders Yet
                </p>
                <p className="mt-1 text-sm text-[#475569]">
                  Orders you place from this browser are saved locally on your device only for quick re-sending.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs text-[#475569]">
                    Stored locally on this device only.
                  </p>
                  <button
                    type="button"
                    onClick={onClearRecentOrders}
                    className="text-xs font-semibold text-[#0E3A8A] hover:underline whitespace-nowrap cursor-pointer"
                  >
                    Clear history
                  </button>
                </div>
                {recentOrders.map((order) => (
                  <div
                    key={order.id}
                    className="p-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-mono text-sm font-bold text-[#0E3A8A] tabular-nums">
                          {order.id}
                        </p>
                        <p className="text-xs text-[#475569]">{order.createdAt}</p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-xs font-semibold text-[#071636] text-right">
                          {order.paymentMethod}
                        </span>
                        <button
                          type="button"
                          onClick={() => onRemoveRecentOrder(order.id)}
                          aria-label={`Delete saved order ${order.id}`}
                          className="p-1 text-[#64748B] hover:text-[#071636] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    <ul className="space-y-1 text-xs text-[#334155] border-t border-[#E2E8F0] pt-2.5">
                      {order.items.map((item) => (
                        <li key={item.key} className="flex justify-between gap-2">
                          <span className="min-w-0 break-words">
                            {item.name} ({item.grade} · {item.packSize})
                          </span>
                          <span className="font-mono font-semibold text-[#071636] tabular-nums shrink-0">
                            ×{item.quantity}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <a
                      href={buildWhatsAppUrl(formatOrderWhatsAppMessage(order))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 w-full min-h-[42px] px-4 py-2 rounded-md bg-[#FFDD00] text-[#071636] text-xs font-bold uppercase tracking-wide hover:bg-[#F5C800] transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      Resend on WhatsApp
                    </a>
                  </div>
                ))}
              </div>
            )
          ) : confirmedOrder ? (
            <div className="py-4 space-y-5">
              <div className="text-center">
                <CheckCircle2 className="w-12 h-12 text-[#0E3A8A] mx-auto" aria-hidden="true" />
                <h3 className="mt-3 font-display text-3xl font-extrabold text-[#071636] uppercase">
                  Order Confirmed
                </h3>
                <p className="mt-1 text-sm text-[#334155]">
                  Reference ID:{' '}
                  <strong className="font-mono text-[#0E3A8A]">{confirmedOrder.id}</strong>
                </p>
                <p className="mt-2 text-xs text-[#475569] leading-relaxed">
                  Click below to send your complete itemized order to{' '}
                  <strong>{BUSINESS_INFO.displayPhone}</strong> on WhatsApp so we can confirm final
                  PKR pricing and dispatch timing.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#F2F6FF] border border-[#E5EDFC] space-y-2.5 text-xs sm:text-sm">
                <div className="flex justify-between gap-3">
                  <span className="text-[#475569]">Customer</span>
                  <span className="font-semibold text-[#071636] text-right">
                    {confirmedOrder.customerName}
                  </span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-[#475569]">Phone</span>
                  <span className="font-mono font-semibold text-[#071636] tabular-nums">
                    {confirmedOrder.phone}
                  </span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-[#475569]">Delivery</span>
                  <span className="font-medium text-[#071636] text-right">
                    {confirmedOrder.address}, {confirmedOrder.city}
                  </span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-[#475569]">Payment</span>
                  <span className="font-semibold text-[#0E3A8A]">
                    {confirmedOrder.paymentMethod}
                  </span>
                </div>
                <div className="border-t border-[#D7E3FC] pt-2.5 space-y-1.5">
                  {confirmedOrder.items.map((item) => (
                    <div key={item.key} className="flex justify-between gap-2 text-xs">
                      <span className="text-[#071636] min-w-0 break-words">
                        {item.name} · {item.grade} · {item.packSize}
                      </span>
                      <span className="font-mono font-bold text-[#071636] tabular-nums shrink-0">
                        ×{item.quantity}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <a
                  href={buildWhatsAppUrl(formatOrderWhatsAppMessage(confirmedOrder))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3.5 rounded-md bg-[#FFDD00] text-[#071636] text-xs sm:text-sm font-bold uppercase tracking-wide text-center hover:bg-[#F5C800] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Send Order on WhatsApp ({BUSINESS_INFO.displayPhone})</span>
                </a>
                <a
                  href={BUSINESS_INFO.telHref}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#071636] text-white text-xs font-bold uppercase tracking-wide hover:bg-[#0E3A8A] transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Call {BUSINESS_INFO.displayPhone}
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmedOrder(null);
                    onClose();
                  }}
                  className="w-full py-2.5 text-xs font-semibold text-[#0E3A8A] hover:underline cursor-pointer"
                >
                  Continue Browsing Products
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="py-12 text-center">
              <ShoppingBag className="w-12 h-12 text-[#94A3B8] mx-auto" aria-hidden="true" />
              <h3 className="mt-4 font-display text-2xl font-bold text-[#071636] uppercase">
                Your Order List is Empty
              </h3>
              <p className="mt-2 text-sm text-[#475569] max-w-xs mx-auto">
                Add Goodyear Lubricants products with your required viscosity grade and pack size to
                submit an online order.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBrowseProducts();
                }}
                className="mt-6 px-6 py-3 rounded-md bg-[#071636] text-[#FFDD00] text-xs font-bold uppercase tracking-wider hover:bg-[#0E3A8A] transition-colors cursor-pointer"
              >
                Browse Products
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Itemized list */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#0E3A8A]">
                    Selected Items ({totalUnits})
                  </p>
                  <button
                    type="button"
                    onClick={onClearCart}
                    className="text-xs font-semibold text-[#475569] hover:text-[#071636] cursor-pointer"
                  >
                    Clear all
                  </button>
                </div>

                {items.map((item) => (
                  <div
                    key={item.key}
                    className="flex items-center gap-3 p-3 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC]"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 rounded-md object-cover bg-white border border-[#E2E8F0] shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-display text-lg font-bold text-[#071636] leading-tight truncate">
                        {item.name}
                      </p>
                      <p className="text-xs text-[#0E3A8A] font-mono mt-0.5 tabular-nums">
                        {item.grade} · {item.packSize}
                      </p>
                      <div className="mt-2 flex items-center gap-2">
                        <div className="inline-flex items-center border border-[#CBD5E1] rounded-md bg-white">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, -1)}
                            aria-label={`Decrease quantity for ${item.name}`}
                            className="w-7 h-7 flex items-center justify-center text-[#071636] hover:bg-[#F2F6FF] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center font-mono text-xs font-bold text-[#071636] tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, 1)}
                            aria-label={`Increase quantity for ${item.name}`}
                            className="w-7 h-7 flex items-center justify-center text-[#071636] hover:bg-[#F2F6FF] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          aria-label={`Remove ${item.name}`}
                          className="p-1.5 text-[#64748B] hover:text-[#071636] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Delivery & Checkout Form */}
              <form
                onSubmit={handleSubmit}
                className="space-y-4 pt-5 border-t border-[#E2E8F0]"
                noValidate
              >
                <p className="text-xs font-bold uppercase tracking-wider text-[#071636]">
                  Delivery Details
                </p>

                {error && (
                  <div
                    role="alert"
                    className="p-3 rounded-md bg-[#FFF8CC] border border-[#E5C200] text-xs font-semibold text-[#071636]"
                  >
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="order-name"
                      className="block text-xs font-semibold text-[#071636] mb-1"
                    >
                      Full Name *
                    </label>
                    <input
                      id="order-name"
                      type="text"
                      required
                      maxLength={100}
                      autoComplete="name"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Your name"
                      className="w-full min-h-[44px] px-3 py-2 rounded-md border border-[#CBD5E1] text-sm text-[#071636] focus:outline-none focus:border-[#0E3A8A] focus:ring-2 focus:ring-[#0E3A8A]/15"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="order-phone"
                      className="block text-xs font-semibold text-[#071636] mb-1"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="order-phone"
                      type="tel"
                      required
                      maxLength={22}
                      inputMode="tel"
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="03XX-XXXXXXX"
                      className="w-full min-h-[44px] px-3 py-2 rounded-md border border-[#CBD5E1] text-sm text-[#071636] focus:outline-none focus:border-[#0E3A8A] focus:ring-2 focus:ring-[#0E3A8A]/15"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="order-city"
                    className="block text-xs font-semibold text-[#071636] mb-1"
                  >
                    City / Tehsil
                  </label>
                  <input
                    id="order-city"
                    type="text"
                    maxLength={100}
                    autoComplete="address-level2"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Basirpur, District Okara"
                    className="w-full min-h-[44px] px-3 py-2 rounded-md border border-[#CBD5E1] text-sm text-[#071636] focus:outline-none focus:border-[#0E3A8A] focus:ring-2 focus:ring-[#0E3A8A]/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="order-address"
                    className="block text-xs font-semibold text-[#071636] mb-1"
                  >
                    Delivery Address / Chak / Landmark *
                  </label>
                  <input
                    id="order-address"
                    type="text"
                    required
                    maxLength={250}
                    autoComplete="street-address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Street, shop name, or village/chak"
                    className="w-full min-h-[44px] px-3 py-2 rounded-md border border-[#CBD5E1] text-sm text-[#071636] focus:outline-none focus:border-[#0E3A8A] focus:ring-2 focus:ring-[#0E3A8A]/15"
                  />
                </div>

                <div>
                  <p className="text-xs font-semibold text-[#071636] mb-1.5">Payment Option</p>
                  <div className="grid grid-cols-1 gap-1.5">
                    {PAYMENT_OPTIONS.map((opt) => {
                      const active = paymentMethod === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setPaymentMethod(opt)}
                          className={`min-h-[42px] text-left px-3 py-2 rounded-md border text-xs font-semibold transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#071636] text-[#FFDD00] border-[#071636]'
                              : 'bg-white text-[#071636] border-[#CBD5E1] hover:border-[#0E3A8A]'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="order-notes"
                    className="block text-xs font-semibold text-[#071636] mb-1"
                  >
                    Order Notes (Optional)
                  </label>
                  <textarea
                    id="order-notes"
                    rows={2}
                    maxLength={400}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Preferred delivery time or tractor/car model..."
                    className="w-full px-3 py-2 rounded-md border border-[#CBD5E1] text-sm text-[#071636] focus:outline-none focus:border-[#0E3A8A] focus:ring-2 focus:ring-[#0E3A8A]/15"
                  />
                </div>

                <div className="p-3 rounded-lg bg-[#F2F6FF] border border-[#E5EDFC] text-xs text-[#334155]">
                  Final PKR price and delivery charges are confirmed directly via WhatsApp / call
                  at <strong className="text-[#071636]">{BUSINESS_INFO.displayPhone}</strong>. Your
                  details are not uploaded to any third-party server — orders stay on your device
                  until you send them on WhatsApp.
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-md bg-[#FFDD00] text-[#071636] text-sm font-bold uppercase tracking-wider hover:bg-[#F5C800] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Confirm Online Order ({totalUnits})
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
