import { GROCERY_CATEGORIES } from '../data/products';
import { GroceryCategory } from '../types/shop';

interface FooterProps {
  onSelectCategory: (cat: GroceryCategory) => void;
  onOpenCart: () => void;
  onOpenProfile: () => void;
}

export function Footer({ onSelectCategory, onOpenCart, onOpenProfile }: FooterProps) {
  const jumpToCategory = (cat: GroceryCategory) => {
    onSelectCategory(cat);
    const el = document.getElementById('catalog');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="bg-[#174C32] text-white pb-20 md:pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/15">
          {/* Brand Summary */}
          <div className="md:col-span-4 space-y-3">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#F9D949] text-[#174C32] font-display font-extrabold text-base">
                Q
              </span>
              <span className="font-display text-xl font-extrabold tracking-tight text-white">
                QuickKart
              </span>
            </div>
            <p className="text-sm text-white/75 leading-relaxed max-w-xs">
              Quick-commerce neighborhood grocery delivery. Fresh produce, cold dairy, warm
              bakery, and everyday essentials delivered to your doorstep in minutes.
            </p>
          </div>

          {/* Categories */}
          <div className="md:col-span-5 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#F9D949]">
              Aisles &amp; Categories
            </h3>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-white/80">
              {GROCERY_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => jumpToCategory(cat.id)}
                  className="text-left hover:text-[#F9D949] transition-colors cursor-pointer"
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Useful Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#F9D949]">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <button
                  type="button"
                  onClick={() => jumpToCategory('All')}
                  className="hover:text-[#F9D949] transition-colors cursor-pointer"
                >
                  All Groceries
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenCart}
                  className="hover:text-[#F9D949] transition-colors cursor-pointer"
                >
                  Shopping Cart
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenProfile}
                  className="hover:text-[#F9D949] transition-colors cursor-pointer"
                >
                  My Profile &amp; Orders
                </button>
              </li>
              <li>
                <a href="#top" className="hover:text-[#F9D949] transition-colors">
                  Back to Top
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/65">
          <span>© {new Date().getFullYear()} QuickKart Grocery Delivery Platform</span>
          <span>Cart &amp; delivery preferences saved locally in your browser</span>
        </div>
      </div>
    </footer>
  );
}
