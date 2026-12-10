import { Grid2X2, Home, ShoppingCart, User } from 'lucide-react';

interface MobileBottomNavProps {
  cartCount: number;
  onGoHome: () => void;
  onGoCategories: () => void;
  onOpenCart: () => void;
  onOpenProfile: () => void;
}

export function MobileBottomNav({
  cartCount,
  onGoHome,
  onGoCategories,
  onOpenCart,
  onOpenProfile,
}: MobileBottomNavProps) {
  return (
    <nav
      aria-label="Mobile quick navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 h-14 bg-white border-t border-[#E4E6DD] grid grid-cols-4"
    >
      <button
        type="button"
        onClick={onGoHome}
        className="flex flex-col items-center justify-center gap-0.5 text-[#242424] hover:text-[#174C32] cursor-pointer"
      >
        <Home className="w-5 h-5" aria-hidden="true" />
        <span className="text-[11px] font-semibold">Home</span>
      </button>

      <button
        type="button"
        onClick={onGoCategories}
        className="flex flex-col items-center justify-center gap-0.5 text-[#242424] hover:text-[#174C32] cursor-pointer"
      >
        <Grid2X2 className="w-5 h-5" aria-hidden="true" />
        <span className="text-[11px] font-semibold">Categories</span>
      </button>

      <button
        type="button"
        onClick={onOpenCart}
        className="relative flex flex-col items-center justify-center gap-0.5 text-[#174C32] cursor-pointer"
      >
        <div className="relative">
          <ShoppingCart className="w-5 h-5" aria-hidden="true" />
          {cartCount > 0 && (
            <span className="absolute -top-1.5 -right-2.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#F9D949] border border-[#174C32] text-[#174C32] text-[10px] font-extrabold flex items-center justify-center tabular-nums">
              {cartCount}
            </span>
          )}
        </div>
        <span className="text-[11px] font-bold">Cart</span>
      </button>

      <button
        type="button"
        onClick={onOpenProfile}
        className="flex flex-col items-center justify-center gap-0.5 text-[#242424] hover:text-[#174C32] cursor-pointer"
      >
        <User className="w-5 h-5" aria-hidden="true" />
        <span className="text-[11px] font-semibold">Profile</span>
      </button>
    </nav>
  );
}
