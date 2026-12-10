import { ArrowRight, Clock, Minus, Plus, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PRODUCTS } from '../data/products';
import { CartItem, DeliveryLocation } from '../types/shop';
import {
  FREE_DELIVERY_THRESHOLD,
  STANDARD_DELIVERY_FEE,
  formatCurrency,
} from '../utils/storage';
import { ProductArtwork } from './ProductArtwork';

function CartRowThumb({
  image,
  name,
  artworkKey,
}: {
  image?: string;
  name: string;
  artworkKey: (typeof PRODUCTS)[number]['artworkKey'];
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="w-16 h-16 rounded-xl bg-[#FAFBF7] border border-[#E4E6DD] overflow-hidden shrink-0 flex items-center justify-center">
      {image && !imgError ? (
        <img
          src={image}
          alt={name}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        <ProductArtwork artworkKey={artworkKey} className="w-12 h-12" />
      )}
    </div>
  );
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  location: DeliveryLocation;
  onClose: () => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onProceedToCheckout: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  location,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onProceedToCheckout,
}: CartDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const resolvedItems = items
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      if (!product) return null;
      return { ...item, product };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const totalCount = resolvedItems.reduce((sum, entry) => sum + entry.quantity, 0);
  const subtotal = resolvedItems.reduce(
    (sum, entry) => sum + entry.product.price * entry.quantity,
    0
  );
  const totalSavings = resolvedItems.reduce(
    (sum, entry) =>
      sum + Math.max(0, entry.product.originalPrice - entry.product.price) * entry.quantity,
    0
  );
  const qualifiesFreeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD;
  const deliveryFee =
    resolvedItems.length === 0 ? 0 : qualifiesFreeDelivery ? 0 : STANDARD_DELIVERY_FEE;
  const finalTotal = subtotal + deliveryFee;
  const amountToFreeDelivery = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const progressPct = Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100);

  return (
    <div
      className={`fixed inset-0 z-50 flex justify-end transition-opacity duration-200 ${
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
      role="dialog"
      aria-modal="true"
      aria-hidden={!isOpen}
      aria-labelledby="quickkart-cart-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[#174C32]/40 backdrop-blur-xs"
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <aside
        className={`relative w-full max-w-md h-full bg-[#F7F8F3] border-l border-[#E4E6DD] shadow-2xl flex flex-col transition-transform duration-200 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="px-5 py-4 bg-white border-b border-[#E4E6DD] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <h2
              id="quickkart-cart-title"
              className="font-display text-lg font-extrabold text-[#242424]"
            >
              My Cart
            </h2>
            <span className="text-xs font-bold text-[#174C32] bg-[#F9D949] px-2 py-0.5 rounded-md tabular-nums">
              {totalCount} {totalCount === 1 ? 'item' : 'items'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {resolvedItems.length > 0 && (
              <button
                type="button"
                onClick={onClearCart}
                className="text-xs font-semibold text-[#6B7280] hover:text-red-600 px-2 py-1 rounded cursor-pointer"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close cart drawer"
              className="w-9 h-9 rounded-lg border border-[#E4E6DD] bg-white text-[#242424] hover:bg-[#F7F8F3] flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* ETA + Free Delivery Progress */}
        {resolvedItems.length > 0 && (
          <div className="px-5 py-3 bg-white border-b border-[#E4E6DD] space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1.5 font-bold text-[#174C32]">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Delivery in {location.etaMinutes} minutes</span>
              </span>
              {totalSavings > 0 && (
                <span className="inline-flex items-center gap-1 font-bold text-[#16A34A] tabular-nums">
                  <Tag className="w-3 h-3" aria-hidden="true" />
                  <span>Saved {formatCurrency(totalSavings)}</span>
                </span>
              )}
            </div>

            <div className="space-y-1">
              <div className="h-1.5 w-full bg-[#E4E6DD] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#16A34A] transition-all duration-200"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <p className="text-[11px] font-medium text-[#525252]">
                {qualifiesFreeDelivery ? (
                  <span className="text-[#16A34A] font-semibold">
                    Free delivery unlocked on this order
                  </span>
                ) : (
                  <span>
                    Add{' '}
                    <strong className="text-[#242424] tabular-nums">
                      {formatCurrency(amountToFreeDelivery)}
                    </strong>{' '}
                    more for free delivery
                  </span>
                )}
              </p>
            </div>
          </div>
        )}

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3">
          {resolvedItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4 space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-[#F9D949] text-[#174C32] flex items-center justify-center">
                <ShoppingBag className="w-7 h-7" aria-hidden="true" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display text-lg font-bold text-[#242424]">
                  Your QuickKart bag is empty
                </h3>
                <p className="text-sm text-[#525252] max-w-xs">
                  Add fresh fruits, chilled milk, bakery loaves, or snacks to get started with{' '}
                  {location.etaMinutes}-minute delivery.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="qk-btn-primary px-6 py-3 text-sm"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            resolvedItems.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="bg-white border border-[#E4E6DD] rounded-xl p-3 flex items-center gap-3"
              >
                <CartRowThumb
                  image={product.image}
                  name={product.name}
                  artworkKey={product.artworkKey}
                />

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-bold text-[#242424] leading-snug line-clamp-2">
                      {product.name}
                    </h3>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(product.id)}
                      aria-label={`Remove ${product.name}`}
                      className="p-1 text-[#8C8F85] hover:text-red-600 transition-colors cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-xs text-[#6B7280] mt-0.5">{product.weight}</p>

                  <div className="mt-2.5 flex items-center justify-between gap-2">
                    <div className="inline-flex items-center h-8 bg-[#16A34A] text-white rounded-lg overflow-hidden">
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(product.id, -1)}
                        aria-label={`Decrease quantity of ${product.name}`}
                        className="w-7 h-8 flex items-center justify-center hover:bg-[#15803D] cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2 text-xs font-extrabold tabular-nums">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(product.id, 1)}
                        disabled={quantity >= product.maxStock}
                        aria-label={`Increase quantity of ${product.name}`}
                        className="w-7 h-8 flex items-center justify-center hover:bg-[#15803D] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <div className="text-right leading-tight">
                      <span className="text-sm font-extrabold text-[#242424] tabular-nums block">
                        {formatCurrency(product.price * quantity)}
                      </span>
                      {product.originalPrice > product.price && (
                        <span className="text-[11px] text-[#8C8F85] line-through tabular-nums">
                          {formatCurrency(product.originalPrice * quantity)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Bill Summary & Checkout Button */}
        {resolvedItems.length > 0 && (
          <div className="p-5 bg-white border-t border-[#E4E6DD] space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#525252]">
                <span>Items Subtotal</span>
                <span className="font-semibold text-[#242424] tabular-nums">
                  {formatCurrency(subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-[#525252]">
                <span>Delivery Fee</span>
                <span className="font-semibold text-[#16A34A] tabular-nums">
                  {deliveryFee === 0 ? 'FREE' : formatCurrency(deliveryFee)}
                </span>
              </div>
              <div className="pt-2 border-t border-[#E4E6DD] flex justify-between text-base font-extrabold text-[#242424]">
                <span>Grand Total</span>
                <span className="tabular-nums">{formatCurrency(finalTotal)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onProceedToCheckout}
              className="qk-btn-primary w-full py-3.5 min-h-[46px] text-sm"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
