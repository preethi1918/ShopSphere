import { ChevronDown, Clock, MapPin, Search, ShoppingCart, User, X } from 'lucide-react';
import { DeliveryLocation, UserProfile } from '../types/shop';
import { formatCurrency } from '../utils/storage';

interface NavbarProps {
  location: DeliveryLocation;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenLocationModal: () => void;
  onOpenProfileModal: () => void;
  onOpenCart: () => void;
  cartCount: number;
  cartSubtotal: number;
  profile: UserProfile;
}

export function Navbar({
  location,
  searchQuery,
  onSearchChange,
  onOpenLocationModal,
  onOpenProfileModal,
  onOpenCart,
  cartCount,
  cartSubtotal,
  profile,
}: NavbarProps) {
  const handleSearchFocusJump = () => {
    const el = document.getElementById('catalog');
    if (el && searchQuery.trim().length > 0) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#E4E6DD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-18 flex items-center justify-between gap-4 lg:gap-6">
        {/* Left: Brand + Location Selector */}
        <div className="flex items-center gap-4 lg:gap-6 min-w-0">
          <a
            href="#top"
            className="flex items-center gap-2 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#174C32] rounded-lg"
          >
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#F9D949] border border-[#E5C435] text-[#174C32] font-display font-extrabold text-lg">
              Q
            </span>
            <span className="font-display text-xl font-extrabold tracking-tight text-[#242424] whitespace-nowrap">
              Quick<span className="text-[#174C32]">Kart</span>
            </span>
          </a>

          <div className="hidden sm:block h-7 w-px bg-[#E4E6DD] shrink-0" aria-hidden="true" />

          <button
            type="button"
            onClick={onOpenLocationModal}
            className="flex flex-col items-start text-left min-w-0 max-w-[190px] sm:max-w-[230px] px-2 py-1 rounded-lg hover:bg-[#F7F8F3] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#174C32]"
          >
            <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#174C32] whitespace-nowrap">
              <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Delivery in {location.etaMinutes} mins</span>
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-[#525252] truncate w-full">
              <MapPin className="w-3 h-3 shrink-0 text-[#737373]" aria-hidden="true" />
              <span className="truncate">{location.label}</span>
              <ChevronDown className="w-3.5 h-3.5 shrink-0 text-[#737373]" aria-hidden="true" />
            </span>
          </button>
        </div>

        {/* Center: Large Search Bar (Desktop & Tablet) */}
        <div className="hidden md:flex flex-1 max-w-xl relative">
          <Search
            className="w-4 h-4 text-[#737373] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSearchFocusJump();
            }}
            placeholder='Search "avocados", "sourdough", "milk", "chips"...'
            aria-label="Search groceries"
            className="w-full h-11 pl-10 pr-9 text-sm bg-[#F7F8F3] border border-[#E4E6DD] rounded-xl text-[#242424] placeholder:text-[#737373] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#174C32] focus:border-transparent transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#737373] hover:text-[#242424] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Right: Login/Profile & Cart */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenProfileModal}
            className="hidden sm:inline-flex items-center gap-2 px-3.5 h-10 text-sm font-semibold text-[#242424] hover:bg-[#F7F8F3] border border-transparent hover:border-[#E4E6DD] rounded-xl transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#174C32]"
          >
            <User className="w-4 h-4 text-[#174C32]" aria-hidden="true" />
            <span>{profile.signedIn ? profile.name.split(' ')[0] : 'Login'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping cart, ${cartCount} items`}
            className="inline-flex items-center gap-2.5 px-3.5 sm:px-4 h-10 md:h-11 text-sm font-bold text-white bg-[#174C32] hover:bg-[#113A26] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#174C32] focus-visible:ring-offset-2"
          >
            <ShoppingCart className="w-4 h-4 shrink-0" aria-hidden="true" />
            {cartCount > 0 ? (
              <span className="flex items-center gap-1.5 tabular-nums">
                <span>
                  {cartCount} {cartCount === 1 ? 'item' : 'items'}
                </span>
                <span aria-hidden="true" className="text-[#F9D949]">
                  ·
                </span>
                <span>{formatCurrency(cartSubtotal)}</span>
              </span>
            ) : (
              <span>My Cart</span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
