import { ArrowRight, Clock, Search, ShieldCheck, ShoppingBag, Tag, X } from 'lucide-react';
import { useState } from 'react';
import { HERO_GROCERY_IMAGE } from '../data/products';
import { FREE_DELIVERY_THRESHOLD, formatCurrency } from '../utils/storage';

interface HeroProps {
  etaMinutes: number;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onShopNow: () => void;
  onViewBestDeals: () => void;
}

export function Hero({
  etaMinutes,
  searchQuery,
  onSearchChange,
  onShopNow,
  onViewBestDeals,
}: HeroProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="pt-4 sm:pt-6 pb-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        {/* Mobile non-sticky search bar so sticky height remains compact */}
        <div className="md:hidden relative">
          <Search
            className="w-4 h-4 text-[#737373] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder='Search "avocados", "milk", "bakery"...'
            aria-label="Search groceries on mobile"
            className="w-full h-11 pl-10 pr-9 text-sm bg-white border border-[#E4E6DD] rounded-xl text-[#242424] placeholder:text-[#737373] focus:outline-none focus:ring-2 focus:ring-[#174C32]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear mobile search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#737373]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Main Yellow Promotional Banner */}
        <div className="relative overflow-hidden rounded-2xl bg-[#F9D949] border border-[#E7C638]">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Copy & CTAs */}
            <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#174C32] text-white text-xs font-bold tracking-wide">
                  <Clock className="w-3.5 h-3.5 text-[#F9D949]" aria-hidden="true" />
                  <span>Express {etaMinutes}-Minute Neighborhood Delivery</span>
                </div>

                <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#242424] leading-[1.08] [text-wrap:balance]">
                  Groceries Delivered to Your Doorstep
                </h1>

                <p className="text-sm sm:text-base text-[#2E342B] leading-relaxed max-w-lg">
                  Skip the traffic and checkout queues. Order farm-fresh produce, chilled dairy,
                  warm sourdough, and pantry staples from our nearest neighborhood hub in minutes.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={onShopNow}
                    className="qk-btn-primary px-6 py-3 min-h-[44px] text-sm whitespace-nowrap"
                  >
                    <span>Shop Now</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={onViewBestDeals}
                    className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] text-sm font-bold text-[#174C32] bg-white/85 hover:bg-white border border-[#174C32]/20 rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#174C32]"
                  >
                    <Tag className="w-4 h-4" aria-hidden="true" />
                    <span>View Best Deals</span>
                  </button>
                </div>
              </div>

              {/* Clean Offer Highlights */}
              <div className="pt-4 border-t border-[#174C32]/15 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-semibold text-[#174C32]">
                <div className="flex items-center gap-2">
                  <Tag className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Up to 30% Off Staples</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Free Delivery Over {formatCurrency(FREE_DELIVERY_THRESHOLD)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Freshness Guaranteed</span>
                </div>
              </div>
            </div>

            {/* Right Grocery Visual */}
            <div className="lg:col-span-6 relative min-h-[240px] sm:min-h-[320px] lg:min-h-[400px] bg-[#F4D03F]">
              {!imgError ? (
                <img
                  src={HERO_GROCERY_IMAGE}
                  alt="Fresh organic produce, sourdough bread, glass milk bottle, and canvas grocery tote"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-[#174C32]">
                  <ShoppingBag className="w-12 h-12 mb-2" aria-hidden="true" />
                  <p className="font-display font-bold text-lg">Fresh Daily Groceries</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
