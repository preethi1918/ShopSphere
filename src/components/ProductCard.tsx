import { Clock, Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import { Product } from '../types/shop';
import { formatCurrency, getDiscountPercent } from '../utils/storage';
import { ProductArtwork } from './ProductArtwork';

interface ProductCardProps {
  product: Product;
  quantityInCart: number;
  onAdd: (product: Product) => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onInspect: (product: Product) => void;
}

export function ProductCard({
  product,
  quantityInCart,
  onAdd,
  onUpdateQuantity,
  onInspect,
}: ProductCardProps) {
  const [imgError, setImgError] = useState(false);
  const discountPct = getDiscountPercent(product.originalPrice, product.price);
  const showPhoto = Boolean(product.image) && !imgError;

  return (
    <article className="qk-card qk-card-hover flex flex-col overflow-hidden relative">
      {/* Discount tag on top-left corner */}
      {discountPct > 0 && (
        <span className="absolute top-2.5 left-2.5 z-10 px-2 py-0.5 text-[11px] font-extrabold tracking-tight bg-[#174C32] text-[#F9D949] rounded-md tabular-nums">
          {discountPct}% OFF
        </span>
      )}

      {/* Centered product visual */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => onInspect(product)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onInspect(product);
          }
        }}
        aria-label={`View details for ${product.name}`}
        className="aspect-[4/3] w-full bg-[#FAFBF7] border-b border-[#F0F1EB] flex items-center justify-center overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#174C32]"
      >
        {showPhoto ? (
          <img
            src={product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center transition-transform duration-200 hover:scale-105"
          />
        ) : (
          <div className="p-4 flex items-center justify-center w-full h-full transition-transform duration-200 hover:scale-105">
            <ProductArtwork artworkKey={product.artworkKey} className="w-28 h-28" />
          </div>
        )}
      </div>

      {/* Card body */}
      <div className="flex-1 p-3.5 sm:p-4 flex flex-col justify-between gap-3">
        <div className="space-y-1.5">
          {/* Delivery time indicator */}
          <div className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wide text-[#174C32] bg-[#EEF5EF] px-2 py-0.5 rounded">
            <Clock className="w-3 h-3" aria-hidden="true" />
            <span className="tabular-nums">{product.deliveryMinutes} mins</span>
          </div>

          <button
            type="button"
            onClick={() => onInspect(product)}
            className="block text-left w-full cursor-pointer focus-visible:outline-none focus-visible:underline"
          >
            <h3 className="font-display text-sm sm:text-[15px] font-bold text-[#242424] leading-snug line-clamp-2 hover:text-[#174C32] transition-colors">
              {product.name}
            </h3>
          </button>

          <p className="text-xs font-medium text-[#6B7280]">{product.weight}</p>
        </div>

        {/* Pricing + Green ADD / Stepper */}
        <div className="pt-2 flex items-center justify-between gap-2">
          <div className="flex flex-col leading-tight">
            <span className="text-sm sm:text-base font-extrabold text-[#242424] tabular-nums">
              {formatCurrency(product.price)}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-xs text-[#8C8F85] line-through tabular-nums">
                {formatCurrency(product.originalPrice)}
              </span>
            )}
          </div>

          {quantityInCart === 0 ? (
            <button
              type="button"
              onClick={() => onAdd(product)}
              className="qk-btn-add px-4 h-9 min-w-[74px]"
            >
              ADD
            </button>
          ) : (
            <div className="inline-flex items-center justify-between h-9 min-w-[88px] bg-[#16A34A] text-white rounded-lg overflow-hidden shadow-xs">
              <button
                type="button"
                onClick={() => onUpdateQuantity(product.id, -1)}
                aria-label={`Decrease quantity of ${product.name}`}
                className="w-8 h-9 flex items-center justify-center hover:bg-[#15803D] transition-colors cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="text-xs font-extrabold tabular-nums px-1">
                {quantityInCart}
              </span>
              <button
                type="button"
                onClick={() => onUpdateQuantity(product.id, 1)}
                disabled={quantityInCart >= product.maxStock}
                aria-label={`Increase quantity of ${product.name}`}
                className="w-8 h-9 flex items-center justify-center hover:bg-[#15803D] disabled:opacity-40 transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
