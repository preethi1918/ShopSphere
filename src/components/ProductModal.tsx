import { Clock, Minus, Plus, ShieldCheck, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Product } from '../types/shop';
import { formatCurrency, getDiscountPercent } from '../utils/storage';
import { ProductArtwork } from './ProductArtwork';

interface ProductModalProps {
  product: Product | null;
  quantityInCart: number;
  onClose: () => void;
  onAdd: (product: Product, qty: number) => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
}

export function ProductModal({
  product,
  quantityInCart,
  onClose,
  onAdd,
  onUpdateQuantity,
}: ProductModalProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const discountPct = getDiscountPercent(product.originalPrice, product.price);
  const showPhoto = Boolean(product.image) && !imgError;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#174C32]/40 backdrop-blur-xs transition-opacity duration-150"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white border border-[#E4E6DD] rounded-2xl shadow-2xl grid grid-cols-1 md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-3.5 right-3.5 z-10 w-9 h-9 rounded-lg bg-white/95 border border-[#E4E6DD] text-[#242424] hover:bg-[#F7F8F3] flex items-center justify-center cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Product Image / Artwork */}
        <div className="md:col-span-6 bg-[#FAFBF7] border-b md:border-b-0 md:border-r border-[#E4E6DD] flex items-center justify-center min-h-[240px] relative">
          {discountPct > 0 && (
            <span className="absolute top-3.5 left-3.5 px-2.5 py-1 text-xs font-extrabold bg-[#174C32] text-[#F9D949] rounded-md tabular-nums">
              {discountPct}% OFF
            </span>
          )}
          {showPhoto ? (
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-center"
            />
          ) : (
            <div className="p-8 flex items-center justify-center">
              <ProductArtwork artworkKey={product.artworkKey} className="w-40 h-40" />
            </div>
          )}
        </div>

        {/* Details & Add Control */}
        <div className="md:col-span-6 p-6 sm:p-7 flex flex-col justify-between gap-6">
          <div className="space-y-3.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#525252] pr-8">
              <span>{product.category}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-[#174C32] font-bold">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{product.deliveryMinutes} mins</span>
              </span>
            </div>

            <h2
              id="product-modal-title"
              className="font-display text-xl sm:text-2xl font-bold text-[#242424] leading-snug"
            >
              {product.name}
            </h2>

            <p className="text-xs font-semibold text-[#6B7280]">Pack size: {product.weight}</p>

            <div className="flex items-baseline gap-2.5 pt-1">
              <span className="text-2xl font-extrabold text-[#242424] tabular-nums">
                {formatCurrency(product.price)}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-sm text-[#8C8F85] line-through tabular-nums">
                  {formatCurrency(product.originalPrice)}
                </span>
              )}
              {discountPct > 0 && (
                <span className="text-xs font-bold text-[#16A34A]">
                  Save {formatCurrency(product.originalPrice - product.price)}
                </span>
              )}
            </div>

            <p className="text-sm text-[#4A4E44] leading-relaxed">{product.description}</p>

            <div className="p-3 rounded-xl bg-[#F7F8F3] border border-[#E4E6DD] text-xs text-[#4A4E44] space-y-1">
              <p className="font-bold text-[#242424] flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#16A34A]" aria-hidden="true" />
                <span>Storage &amp; Freshness Tip</span>
              </p>
              <p>{product.storageNote}</p>
            </div>
          </div>

          <div className="pt-4 border-t border-[#E4E6DD] flex items-center justify-between gap-4">
            <span className="text-xs font-medium text-[#525252] tabular-nums">
              {product.maxStock} units available
            </span>

            {quantityInCart === 0 ? (
              <button
                type="button"
                onClick={() => onAdd(product, 1)}
                className="qk-btn-primary px-6 py-3 min-h-[44px] text-sm"
              >
                Add to Cart · {formatCurrency(product.price)}
              </button>
            ) : (
              <div className="inline-flex items-center h-11 bg-[#16A34A] text-white rounded-xl overflow-hidden shadow-sm">
                <button
                  type="button"
                  onClick={() => onUpdateQuantity(product.id, -1)}
                  aria-label={`Remove one ${product.name}`}
                  className="w-11 h-11 flex items-center justify-center hover:bg-[#15803D] cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-4 text-sm font-extrabold tabular-nums">
                  {quantityInCart} in cart
                </span>
                <button
                  type="button"
                  onClick={() => onUpdateQuantity(product.id, 1)}
                  disabled={quantityInCart >= product.maxStock}
                  aria-label={`Add one more ${product.name}`}
                  className="w-11 h-11 flex items-center justify-center hover:bg-[#15803D] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
