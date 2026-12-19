import { Heart, Home, LayoutGrid, ShoppingCart, User } from 'lucide-react';
import type { AppView, PanelTab } from '../types/store';
import { toPersianDigits } from '../utils/format';

interface MobileBottomNavProps {
  view: AppView;
  panelTab: PanelTab;
  cartCount: number;
  wishlistCount: number;
  onGoHome: () => void;
  onOpenCategories: () => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenAccount: () => void;
}

export function MobileBottomNav({
  view,
  panelTab,
  cartCount,
  wishlistCount,
  onGoHome,
  onOpenCategories,
  onOpenCart,
  onOpenWishlist,
  onOpenAccount,
}: MobileBottomNavProps) {
  const isHome = view === 'home';
  const isWishlist = view === 'panel' && panelTab === 'wishlist';
  const isAccount = view === 'panel' && panelTab !== 'wishlist';

  return (
    <nav
      aria-label="ناوبری سریع موبایل"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-light-surface-container-lowest/95 backdrop-blur-md border-t border-light-outline-variant pb-safe"
    >
      <div className="grid grid-cols-5 items-center h-14">
        <button
          type="button"
          onClick={onGoHome}
          className={`flex flex-col items-center justify-center gap-0.5 min-h-[44px] transition-colors ${
            isHome ? 'text-light-primary font-semibold' : 'text-light-on-surface-variant'
          }`}
        >
          <Home className="w-5 h-5" strokeWidth={isHome ? 2.4 : 1.9} />
          <span className="text-[11px] leading-none">خانه</span>
        </button>

        <button
          type="button"
          onClick={onOpenCategories}
          className="flex flex-col items-center justify-center gap-0.5 min-h-[44px] text-light-on-surface-variant active:text-light-primary transition-colors"
        >
          <LayoutGrid className="w-5 h-5" strokeWidth={1.9} />
          <span className="text-[11px] leading-none">دسته‌ها</span>
        </button>

        <button
          type="button"
          onClick={onOpenCart}
          className="relative flex flex-col items-center justify-center gap-0.5 min-h-[44px] text-light-on-surface-variant active:text-light-primary transition-colors"
        >
          <span className="relative inline-flex">
            <ShoppingCart className="w-5 h-5" strokeWidth={1.9} />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -left-2 inline-flex items-center justify-center min-w-[16px] h-[16px] px-1 rounded-full bg-discount text-on-discount text-[10px] font-bold tabular-nums">
                {toPersianDigits(cartCount)}
              </span>
            )}
          </span>
          <span className="text-[11px] leading-none">سبد خرید</span>
        </button>

        <button
          type="button"
          onClick={onOpenWishlist}
          className={`relative flex flex-col items-center justify-center gap-0.5 min-h-[44px] transition-colors ${
            isWishlist ? 'text-light-primary font-semibold' : 'text-light-on-surface-variant'
          }`}
        >
          <span className="relative inline-flex">
            <Heart className="w-5 h-5" strokeWidth={isWishlist ? 2.4 : 1.9} />
            {wishlistCount > 0 && (
              <span className="absolute -top-1.5 -left-2 inline-flex items-center justify-center min-w-[16px] h-[16px] px-1 rounded-full bg-light-primary text-light-on-primary text-[10px] font-bold tabular-nums">
                {toPersianDigits(wishlistCount)}
              </span>
            )}
          </span>
          <span className="text-[11px] leading-none">علاقه‌مندی</span>
        </button>

        <button
          type="button"
          onClick={onOpenAccount}
          className={`flex flex-col items-center justify-center gap-0.5 min-h-[44px] transition-colors ${
            isAccount ? 'text-light-primary font-semibold' : 'text-light-on-surface-variant'
          }`}
        >
          <User className="w-5 h-5" strokeWidth={isAccount ? 2.4 : 1.9} />
          <span className="text-[11px] leading-none">حساب من</span>
        </button>
      </div>
    </nav>
  );
}
