import { ArrowRight, Clock, Leaf, RotateCcw, ShieldCheck } from 'lucide-react';
import { GroceryCategory } from '../types/shop';
import { FREE_DELIVERY_THRESHOLD, formatCurrency } from '../utils/storage';

interface PromoAndBenefitsProps {
  onSelectCategory: (category: GroceryCategory) => void;
}

export function PromoBanners({ onSelectCategory }: PromoAndBenefitsProps) {
  const handleJump = (cat: GroceryCategory) => {
    onSelectCategory(cat);
    const el = document.getElementById('catalog');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="py-4 sm:py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        <div className="rounded-2xl bg-[#174C32] text-white p-6 sm:p-8 flex flex-col justify-between gap-5">
          <div className="space-y-2">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#F9D949]">
              Morning Essentials
            </span>
            <h3 className="font-display text-2xl font-bold leading-tight [text-wrap:balance]">
              Farm Milk, Greek Yogurt &amp; Warm Sourdough
            </h3>
            <p className="text-sm text-white/80 max-w-md">
              Chilled dairy and fresh-baked loaves dispatched straight from local partner kitchens.
            </p>
          </div>
          <div>
            <button
              type="button"
              onClick={() => handleJump('Dairy & Breakfast')}
              className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[40px] text-sm font-bold bg-[#F9D949] text-[#174C32] hover:bg-[#f2cc26] rounded-lg transition-colors cursor-pointer"
            >
              <span>Shop Dairy &amp; Bakery</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="rounded-2xl bg-[#FFF6C8] border border-[#EFE094] text-[#242424] p-6 sm:p-8 flex flex-col justify-between gap-5">
          <div className="space-y-2">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#174C32]">
              Evening Cravings
            </span>
            <h3 className="font-display text-2xl font-bold leading-tight [text-wrap:balance]">
              Chilled Craft Drinks &amp; Kettle Snacks
            </h3>
            <p className="text-sm text-[#4A4E44] max-w-md">
              Save up to 30% on cold brews, sparkling citrus sodas, roasted almonds, and kettle chips.
            </p>
          </div>
          <div>
            <button
              type="button"
              onClick={() => handleJump('Snacks & Munchies')}
              className="qk-btn-primary px-5 py-2.5 min-h-[40px] text-sm"
            >
              <span>Explore Snacks</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CustomerBenefits() {
  const benefits = [
    {
      icon: Clock,
      title: '10-Minute Dispatch',
      text: 'Micro-hubs stocked nearby ensure chilled items arrive cold to your doorstep.',
    },
    {
      icon: Leaf,
      title: 'Hand-Sorted Freshness',
      text: 'Produce and dairy undergo hourly quality inspections before packing.',
    },
    {
      icon: ShieldCheck,
      title: 'Transparent Pricing',
      text: `Zero hidden surge fees—clear MRP discounts and free delivery over ${formatCurrency(FREE_DELIVERY_THRESHOLD)}.`,
    },
    {
      icon: RotateCcw,
      title: 'Instant Replacement',
      text: 'Damaged or bruised item? Get an instant replacement or credit on the spot.',
    },
  ];

  return (
    <section className="py-10 sm:py-14 bg-white border-t border-[#E4E6DD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#242424]">
            Why Shop with QuickKart
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="p-5 rounded-xl bg-[#F7F8F3] border border-[#E4E6DD] space-y-2.5"
              >
                <div className="w-10 h-10 rounded-lg bg-[#F9D949] text-[#174C32] flex items-center justify-center">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-base font-bold text-[#242424]">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#525252] leading-relaxed">{item.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
