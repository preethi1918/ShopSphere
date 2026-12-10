import { useState } from 'react';
import { GROCERY_CATEGORIES } from '../data/products';
import { GroceryCategory } from '../types/shop';
import { ProductArtwork } from './ProductArtwork';

interface CategoryStripProps {
  selectedCategory: GroceryCategory;
  onSelectCategory: (category: GroceryCategory) => void;
}

export function CategoryStrip({ selectedCategory, onSelectCategory }: CategoryStripProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const handleSelect = (category: GroceryCategory) => {
    onSelectCategory(category);
    const el = document.getElementById('catalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="categories" className="py-6 sm:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 mb-4">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#242424]">
              Shop by Category
            </h2>
            <p className="text-xs sm:text-sm text-[#525252]">
              Tap any aisle to jump straight to fresh stock
            </p>
          </div>

          {selectedCategory !== 'All' && (
            <button
              type="button"
              onClick={() => handleSelect('All')}
              className="text-xs sm:text-sm font-bold text-[#174C32] hover:underline underline-offset-4 whitespace-nowrap cursor-pointer"
            >
              View All Categories
            </button>
          )}
        </div>

        {/* Horizontal scrolling on mobile, 4-col tablet, 8-col desktop */}
        <div className="flex overflow-x-auto qk-no-scrollbar snap-x gap-3 pb-2 md:grid md:grid-cols-4 lg:grid-cols-8 md:overflow-visible md:pb-0">
          {GROCERY_CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            const showPhoto = cat.image && !failedImages[cat.id];

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleSelect(isActive ? 'All' : cat.id)}
                className={`snap-start shrink-0 w-[108px] md:w-auto flex flex-col items-center text-center p-2.5 rounded-xl border transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#174C32] ${
                  isActive
                    ? 'bg-[#F9D949]/35 border-[#174C32] shadow-sm -translate-y-0.5'
                    : 'bg-white border-[#E4E6DD] hover:border-[#174C32]/50 hover:-translate-y-0.5 hover:shadow-sm'
                }`}
              >
                <div
                  className={`w-full aspect-square rounded-lg overflow-hidden flex items-center justify-center mb-2 ${cat.bgTint}`}
                >
                  {showPhoto ? (
                    <img
                      src={cat.image}
                      alt={cat.label}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [cat.id]: true }))
                      }
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <ProductArtwork artworkKey={cat.artworkKey} className="w-16 h-16" />
                  )}
                </div>
                <span className="text-xs font-semibold text-[#242424] leading-snug line-clamp-2">
                  {cat.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
