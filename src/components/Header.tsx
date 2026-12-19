import {
  BadgeCheck,
  BookOpen,
  ChevronLeft,
  Flame,
  GitCompareArrows,
  Heart,
  History,
  MapPin,
  Menu,
  Search,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Store,
  Tag,
  Trash2,
  Truck,
  User,
  UserCircle2,
  X,
} from 'lucide-react';
import { FormEvent, useEffect, useRef, useState } from 'react';
import { BRANDS } from '../data/catalog';
import type { AppView, CartItem, PanelTab, Product, UserProfile } from '../types/store';
import { formatToman, toPersianDigits } from '../utils/format';

interface HeaderProps {
  view: AppView;
  onNavigateView: (view: AppView, anchorId?: string) => void;
  onOpenPanelTab: (tab: PanelTab) => void;
  user: UserProfile | null;
  onOpenAuthModal: () => void;
  cart: CartItem[];
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  onUpdateCartQty: (productId: string, delta: number) => void;
  onRemoveCartItem: (productId: string) => void;
  onClearCart: () => void;
  discountRate: number;
  onApplyCoupon: (code: string) => boolean;
  onOpenCheckout: () => void;
  wishlistCount: number;
  products: Product[];
  onSelectProduct: (product: Product) => void;
  selectedBrand: string;
  onSelectBrand: (brand: string) => void;
  city: string;
  onOpenCityModal: () => void;
  onToast: (msg: string) => void;
}

const DEFAULT_HISTORY = ['iPhone 17 Pro Max', 'Samsung S26 Ultra', 'Poco X8 Pro'];

export function Header({
  view,
  onNavigateView,
  onOpenPanelTab,
  user,
  onOpenAuthModal,
  cart,
  cartOpen,
  setCartOpen,
  mobileMenuOpen,
  setMobileMenuOpen,
  onUpdateCartQty,
  onRemoveCartItem,
  onClearCart,
  discountRate,
  onApplyCoupon,
  onOpenCheckout,
  wishlistCount,
  products,
  onSelectProduct,
  selectedBrand,
  onSelectBrand,
  city,
  onOpenCityModal,
  onToast,
}: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileSearchExpanded, setMobileSearchExpanded] = useState(false);
  const [history, setHistory] = useState<string[]>(DEFAULT_HISTORY);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [couponInput, setCouponInput] = useState('');

  const searchRef = useRef<HTMLFormElement>(null);
  const cartRef = useRef<HTMLDivElement>(null);
  const megaRef = useRef<HTMLLIElement>(null);
  const mobileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      const target = e.target as Node;
      if (searchRef.current && !searchRef.current.contains(target)) {
        setSearchOpen(false);
      }
      if (cartRef.current && !cartRef.current.contains(target) && window.innerWidth >= 1024) {
        setCartOpen(false);
      }
      if (megaRef.current && !megaRef.current.contains(target)) {
        setMegaMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [setCartOpen]);

  useEffect(() => {
    if (mobileSearchExpanded) {
      window.setTimeout(() => mobileInputRef.current?.focus(), 60);
    }
  }, [mobileSearchExpanded]);

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const finalTotal = Math.round(subtotal * (1 - discountRate));

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const matchingProducts = trimmedQuery
    ? products
        .filter(
          (p) =>
            p.name.toLowerCase().includes(trimmedQuery) ||
            p.shortName.toLowerCase().includes(trimmedQuery) ||
            p.brand.toLowerCase().includes(trimmedQuery) ||
            p.shortSpecs.toLowerCase().includes(trimmedQuery)
        )
        .slice(0, 5)
    : products.slice(0, 3);

  function handleSearchSubmit(e: FormEvent) {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;
    setHistory((prev) => [q, ...prev.filter((item) => item !== q)].slice(0, 5));
    if (matchingProducts.length > 0) {
      onSelectProduct(matchingProducts[0]);
      setSearchOpen(false);
      setMobileSearchExpanded(false);
    } else {
      onToast('محصولی با این عبارت پیدا نشد');
    }
  }

  function handleCouponSubmit() {
    const ok = onApplyCoupon(couponInput);
    if (ok) {
      setCouponInput(couponInput.trim().toUpperCase());
    }
  }

  function renderCartContents() {
    return (
      <>
        <div className="flex items-center justify-between pb-3 border-b border-light-outline-variant mb-3">
          <span className="text-base font-semibold text-navy">سبد خرید شما</span>
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-light-primary tabular-nums">
              {toPersianDigits(totalQty)} کالا
            </span>
            {cart.length > 0 && (
              <button
                type="button"
                onClick={onClearCart}
                className="text-xs font-semibold text-discount hover:underline"
              >
                حذف همه
              </button>
            )}
            <button
              type="button"
              onClick={() => setCartOpen(false)}
              aria-label="بستن سبد خرید"
              className="lg:hidden w-8 h-8 rounded-full hover:bg-light-surface-container flex items-center justify-center text-light-on-surface-variant"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {cart.length === 0 ? (
          <div className="py-8 flex flex-col items-center justify-center gap-1.5 text-center">
            <ShoppingBag className="w-10 h-10 text-light-outline" strokeWidth={1.6} />
            <p className="text-base font-semibold text-navy">سبد خرید شما خالی است</p>
            <p className="text-xs text-light-on-surface-variant">
              برای افزودن گوشی، روی دکمه افزودن به سبد خرید کلیک کنید.
            </p>
          </div>
        ) : (
          <>
            <div className="flex flex-col gap-2 max-h-[45vh] lg:max-h-64 overflow-y-auto mb-4">
              {cart.map((item) => (
                <div
                  key={item.productId}
                  className="flex items-center justify-between gap-2 p-2.5 rounded bg-light-surface-container-low border border-light-outline-variant"
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-navy truncate">{item.name}</p>
                    <p className="text-xs font-semibold text-light-primary tabular-nums mt-0.5">
                      {formatToman(item.price)}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => onUpdateCartQty(item.productId, -1)}
                      aria-label="کاهش تعداد"
                      className="w-8 h-8 lg:w-7 lg:h-7 rounded border border-light-outline-variant bg-light-surface-container-lowest text-navy hover:border-light-primary flex items-center justify-center text-sm font-bold"
                    >
                      -
                    </button>
                    <span className="text-xs font-semibold text-navy tabular-nums min-w-5 text-center">
                      {toPersianDigits(item.qty)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateCartQty(item.productId, 1)}
                      aria-label="افزایش تعداد"
                      className="w-8 h-8 lg:w-7 lg:h-7 rounded border border-light-outline-variant bg-light-surface-container-lowest text-navy hover:border-light-primary flex items-center justify-center text-sm font-bold"
                    >
                      +
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveCartItem(item.productId)}
                      aria-label="حذف کالا"
                      className="w-8 h-8 lg:w-7 lg:h-7 rounded text-discount hover:bg-light-surface-container flex items-center justify-center"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-2.5 pt-3 border-t border-light-outline-variant">
              <div className="flex items-center gap-1.5">
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="کد تخفیف (مثلاً AMIR10)"
                  className="flex-1 rounded border border-light-outline-variant bg-light-surface-container-low px-3 py-2 text-xs text-light-on-surface focus:border-light-primary focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleCouponSubmit}
                  className="px-4 py-2 rounded bg-light-secondary-container text-light-on-secondary-container text-xs font-semibold hover:bg-light-primary hover:text-light-on-primary transition-colors min-h-[36px]"
                >
                  اعمال
                </button>
              </div>
              {discountRate > 0 && (
                <div className="flex items-center justify-between text-xs text-success font-medium">
                  <span>تخفیف اعمال‌شده (AMIR10):</span>
                  <span className="tabular-nums">- {formatToman(subtotal - finalTotal)}</span>
                </div>
              )}
              <div className="flex items-center justify-between text-xs text-light-on-surface-variant">
                <span>هزینه ارسال:</span>
                <span className="font-semibold text-success">رایگان</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-light-on-surface-variant">مبلغ قابل پرداخت:</span>
                <span className="text-base font-bold text-navy tabular-nums">
                  {formatToman(finalTotal)}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setCartOpen(false);
                  onOpenCheckout();
                }}
                className="w-full py-3 lg:py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container text-sm font-semibold transition-colors min-h-[44px]"
              >
                ادامه و ثبت سفارش
              </button>
            </div>
          </>
        )}
      </>
    );
  }

  return (
    <>
      {/* Top Trust & Promo Bar (scrolls away cleanly; compact single-line on mobile) */}
      <div className="bg-navy text-light-inverse-on-surface py-1.5 px-4 sm:px-6">
        <div className="max-w-[1360px] mx-auto flex items-center justify-between gap-2 text-[11px] sm:text-xs">
          <div className="flex items-center gap-3 min-w-0">
            <span className="flex items-center gap-1.5 truncate">
              <BadgeCheck className="w-3.5 h-3.5 text-light-inverse-primary shrink-0" />
              <span className="truncate">تضمین اصالت کالا و رجیستری قانونی همتا</span>
            </span>
            <span className="hidden md:inline text-light-outline">|</span>
            <span className="hidden md:flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-light-inverse-primary shrink-0" />
              <span>ارسال اکسپرس همان روز در تهران و تحویل سریع سراسر کشور</span>
            </span>
          </div>
          <button
            type="button"
            onClick={() => onNavigateView('home', 'articles')}
            className="hidden sm:inline hover:text-light-inverse-primary transition-colors whitespace-nowrap shrink-0"
          >
            مشاوره خرید تخصصی: ۰۲۱-۸۸۰۰۴۵۰۰
          </button>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 bg-light-surface-container-lowest/95 backdrop-blur-md border-b border-light-outline-variant">
        <div className="max-w-[1360px] mx-auto px-3 sm:px-6">
          {/* Compact Mobile Header Row (< lg) */}
          <div className="lg:hidden h-14 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="باز کردن منو"
                className="w-10 h-10 -mr-1 rounded-md flex items-center justify-center text-navy hover:bg-light-surface-container shrink-0"
              >
                <Menu className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => {
                  onSelectBrand('All');
                  onNavigateView('home', 'top');
                }}
                className="flex items-center gap-2 min-w-0 text-right"
              >
                <div className="w-8 h-8 rounded-md bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <rect x="6" y="2" width="12" height="20" rx="2.5" stroke="currentColor" strokeWidth="2" />
                    <path d="M10 5H14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                    <circle cx="12" cy="18.5" r="1" fill="currentColor" />
                  </svg>
                </div>
                <span className="font-headline text-base font-bold text-light-primary tracking-tight truncate">
                  AMIR MOBILE
                </span>
              </button>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => setMobileSearchExpanded((prev) => !prev)}
                aria-label="جستجو"
                className="w-10 h-10 rounded-md flex items-center justify-center text-navy hover:bg-light-surface-container"
              >
                {mobileSearchExpanded ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
              </button>

              <button
                type="button"
                onClick={() => setCartOpen(true)}
                aria-label="سبد خرید"
                className="relative w-10 h-10 rounded-md flex items-center justify-center text-light-primary hover:bg-light-surface-container"
              >
                <ShoppingCart className="w-5 h-5" />
                {totalQty > 0 && (
                  <span className="absolute top-1 left-1 inline-flex items-center justify-center min-w-[17px] h-[17px] px-1 rounded-full bg-discount text-on-discount text-[10px] font-bold tabular-nums">
                    {toPersianDigits(totalQty)}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Expandable Mobile Search Bar */}
          {mobileSearchExpanded && (
            <form onSubmit={handleSearchSubmit} className="lg:hidden pb-3">
              <div className="flex items-center w-full bg-light-surface-container rounded-md px-3 py-2 border border-light-primary">
                <Search className="w-4 h-4 text-light-primary ml-2 shrink-0" />
                <input
                  ref={mobileInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="جستجو (مثلاً آیفون ۱۷، گلکسی S26، پوکو)..."
                  className="w-full bg-transparent border-0 p-0 text-sm text-navy placeholder:text-light-outline focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="text-light-outline mr-1"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              {matchingProducts.length > 0 && (
                <div className="mt-2 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-2 max-h-60 overflow-y-auto shadow-lg">
                  {matchingProducts.map((product) => (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => {
                        onSelectProduct(product);
                        setMobileSearchExpanded(false);
                      }}
                      className="w-full px-2.5 py-2.5 text-right rounded hover:bg-light-surface-container flex items-center justify-between gap-2 text-xs"
                    >
                      <span className="text-navy truncate">{product.name}</span>
                      <span className="text-light-primary font-semibold shrink-0">{product.brand}</span>
                    </button>
                  ))}
                </div>
              )}
            </form>
          )}

          {/* Desktop Upper Header Row (lg+) */}
          <div className="hidden lg:flex py-4 items-center justify-between gap-6">
            {/* Brand Logo */}
            <button
              type="button"
              onClick={() => {
                onSelectBrand('All');
                onNavigateView('home', 'top');
              }}
              className="flex items-center gap-2 shrink-0 text-right group"
            >
              <div className="w-11 h-11 rounded-md bg-light-primary text-light-on-primary flex items-center justify-center group-hover:bg-light-primary-container transition-colors">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect x="6" y="2" width="12" height="20" rx="2.5" stroke="currentColor" strokeWidth="2" />
                  <path d="M10 5H14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  <circle cx="12" cy="18.5" r="1" fill="currentColor" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="font-headline text-[20px] font-bold text-light-primary leading-tight tracking-tight">
                  AMIR MOBILE
                </span>
                <span className="font-label text-[12px] font-medium text-light-on-surface-variant whitespace-nowrap">
                  امیر موبایل | مرجع تخصصی گوشی
                </span>
              </div>
            </button>

            {/* Desktop Searchbar */}
            <form
              ref={searchRef}
              onSubmit={handleSearchSubmit}
              role="search"
              className="relative flex-1 max-w-2xl"
            >
              <div className="flex items-center w-full bg-light-surface-container rounded-md px-4 py-2 border border-transparent focus-within:border-light-primary focus-within:bg-light-surface-container-lowest transition-colors">
                <button
                  type="submit"
                  aria-label="جستجو"
                  className="text-light-on-surface-variant hover:text-light-primary ml-2 flex items-center shrink-0"
                >
                  <Search className="w-5 h-5" />
                </button>
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchOpen(true);
                  }}
                  onFocus={() => setSearchOpen(true)}
                  autoComplete="off"
                  aria-label="جستجو بر اساس نام گوشی، برند یا مدل"
                  placeholder="جستجو در امیر موبایل (مثلاً آیفون ۱۷ پرو مکس، گلکسی S26، پوکو X8)..."
                  className="w-full bg-transparent border-0 p-0 text-sm text-light-on-surface placeholder:text-light-outline focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="پاک کردن عبارت جستجو"
                    className="text-light-outline hover:text-navy mr-1"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {searchOpen && (
                <div className="absolute top-full right-0 left-0 mt-1.5 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 z-50 shadow-lg">
                  {history.length > 0 && (
                    <div className="mb-3 pb-3 border-b border-light-outline-variant">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-label text-xs font-semibold text-light-on-surface-variant flex items-center gap-1.5">
                          <History className="w-4 h-4" />
                          جستجوهای اخیر شما
                        </span>
                        <button
                          type="button"
                          onClick={() => setHistory([])}
                          className="text-xs font-semibold text-discount hover:underline"
                        >
                          پاک کردن تاریخچه
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {history.map((term) => (
                          <button
                            key={term}
                            type="button"
                            onClick={() => setSearchQuery(term)}
                            className="px-2.5 py-1 rounded-full bg-light-surface-container text-xs text-light-on-surface hover:bg-light-secondary-container transition-colors"
                          >
                            {term}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div>
                    <span className="font-label text-xs font-semibold text-light-on-surface-variant block mb-2">
                      محصولات مرتبط
                    </span>
                    {matchingProducts.length === 0 ? (
                      <p className="text-xs text-light-outline py-2">محصولی با این مشخصات یافت نشد.</p>
                    ) : (
                      <ul role="listbox" className="flex flex-col gap-1">
                        {matchingProducts.map((product) => (
                          <li
                            key={product.id}
                            role="option"
                            aria-selected={false}
                            onClick={() => {
                              setHistory((prev) =>
                                [product.shortName, ...prev.filter((i) => i !== product.shortName)].slice(0, 5)
                              );
                              onSelectProduct(product);
                              setSearchOpen(false);
                            }}
                            className="px-3 py-2 rounded hover:bg-light-surface-container cursor-pointer flex items-center justify-between gap-2 transition-colors"
                          >
                            <span className="text-sm text-light-on-surface truncate">
                              {product.name}
                            </span>
                            <span className="text-xs font-semibold text-light-primary shrink-0">
                              {product.brand}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              )}
            </form>

            {/* Desktop User, Wishlist & Cart Actions */}
            <div className="flex items-center gap-2 shrink-0">
              {user ? (
                <button
                  type="button"
                  onClick={() => onNavigateView('panel')}
                  className={`inline-flex items-center justify-center gap-2 px-4 py-2 min-h-10 rounded border transition-colors whitespace-nowrap shrink-0 ${
                    view === 'panel'
                      ? 'border-light-primary bg-light-secondary-container text-light-primary'
                      : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container'
                  }`}
                >
                  <UserCircle2 className="w-5 h-5 text-light-primary shrink-0" />
                  <span className="text-sm font-semibold max-w-[120px] truncate">{user.name}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => (view === 'home' ? onOpenAuthModal() : onNavigateView('panel'))}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 min-h-10 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container transition-colors whitespace-nowrap shrink-0"
                >
                  <User className="w-5 h-5 text-light-primary shrink-0" />
                  <span className="text-sm font-semibold">ورود | ثبت‌نام</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => onOpenPanelTab('wishlist')}
                aria-label="علاقه‌مندی‌ها"
                className="relative inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:text-light-primary hover:border-light-primary transition-colors shrink-0"
              >
                <Heart className="w-5 h-5" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -left-1 inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-light-primary text-light-on-primary text-[11px] font-semibold tabular-nums">
                    {toPersianDigits(wishlistCount)}
                  </span>
                )}
              </button>

              <div ref={cartRef} className="relative">
                <button
                  type="button"
                  onClick={() => setCartOpen(!cartOpen)}
                  aria-expanded={cartOpen}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 min-h-10 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors whitespace-nowrap shrink-0"
                >
                  <ShoppingCart className="w-5 h-5 shrink-0" />
                  <span className="text-sm font-semibold">سبد خرید</span>
                  <span className="inline-flex items-center justify-center min-w-6 h-5 px-1.5 rounded-full bg-light-surface-container-lowest text-light-primary text-xs font-semibold tabular-nums">
                    {toPersianDigits(totalQty)}
                  </span>
                </button>

                {cartOpen && (
                  <div className="hidden lg:block absolute top-full left-0 mt-1.5 w-96 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 z-50 shadow-xl">
                    {renderCartContents()}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Desktop Lower Navigation Row (lg+) */}
          <nav
            aria-label="منوی اصلی فروشگاه"
            className="hidden lg:flex py-2 border-t border-light-outline-variant items-center justify-between gap-4"
          >
            <ul className="flex items-center gap-5 shrink-0">
              {view === 'home' ? (
                <li ref={megaRef} className="relative">
                  <button
                    type="button"
                    onClick={() => setMegaMenuOpen((prev) => !prev)}
                    className="flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-light-primary py-1 whitespace-nowrap"
                  >
                    <Menu className="w-4 h-4" />
                    <span>دسته‌بندی محصولات</span>
                  </button>
                  {megaMenuOpen && (
                    <div className="absolute top-full right-0 mt-2 w-72 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-3 shadow-xl z-50">
                      <div className="text-xs font-semibold text-light-on-surface-variant mb-2 px-2">
                        انتخاب بر اساس برند گوشی
                      </div>
                      <div className="grid grid-cols-2 gap-1">
                        {BRANDS.map((b) => (
                          <button
                            key={b.id}
                            type="button"
                            onClick={() => {
                              onSelectBrand(b.id);
                              setMegaMenuOpen(false);
                              onNavigateView('home', 'newest-phones');
                            }}
                            className={`flex items-center justify-between px-2.5 py-2 rounded text-xs font-medium transition-colors ${
                              selectedBrand === b.id
                                ? 'bg-light-secondary-container text-light-primary font-semibold'
                                : 'text-navy hover:bg-light-surface-container'
                            }`}
                          >
                            <span>{b.label}</span>
                            <ChevronLeft className="w-3.5 h-3.5 opacity-60" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </li>
              ) : (
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateView('home', 'top')}
                    className="flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-light-primary py-1 whitespace-nowrap"
                  >
                    <Store className="w-4 h-4" />
                    <span>صفحه اصلی فروشگاه</span>
                  </button>
                </li>
              )}

              <li>
                <button
                  type="button"
                  onClick={() => onNavigateView('home', 'amazing-offers')}
                  className="flex items-center gap-1.5 text-sm font-semibold text-discount hover:text-light-primary py-1 whitespace-nowrap"
                >
                  <Tag className="w-4 h-4" />
                  <span>پیشنهاد شگفت‌انگیز</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateView('home', 'best-sellers')}
                  className="flex items-center gap-1.5 text-sm text-light-on-surface-variant hover:text-light-primary py-1 whitespace-nowrap"
                >
                  <Flame className="w-4 h-4" />
                  <span>پرفروش‌ترین گوشی‌ها</span>
                </button>
              </li>
              {view === 'home' && (
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateView('home', 'newest-phones')}
                    className="flex items-center gap-1.5 text-sm text-light-on-surface-variant hover:text-light-primary py-1 whitespace-nowrap"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>جدیدترین گوشی‌ها</span>
                  </button>
                </li>
              )}
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateView('home', 'compare-section')}
                  className="flex items-center gap-1.5 text-sm text-light-on-surface-variant hover:text-light-primary py-1 whitespace-nowrap"
                >
                  <GitCompareArrows className="w-4 h-4" />
                  <span>مقایسه گوشی‌ها</span>
                </button>
              </li>
              {view === 'home' && (
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateView('home', 'articles')}
                    className="flex items-center gap-1.5 text-sm text-light-on-surface-variant hover:text-light-primary py-1 whitespace-nowrap"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>راهنمای خرید</span>
                  </button>
                </li>
              )}
            </ul>

            <button
              type="button"
              onClick={onOpenCityModal}
              className="flex items-center gap-1.5 text-light-on-surface-variant hover:text-light-primary transition-colors text-xs whitespace-nowrap shrink-0"
            >
              <MapPin className="w-4 h-4 text-light-primary" />
              <span>
                ارسال به {city}
                {view === 'home' ? '، شهر خود را انتخاب کنید' : ''}
              </span>
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile Cart Bottom Sheet (< lg) */}
      {cartOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-navy/50 backdrop-blur-[2px] flex items-end"
          onClick={(e) => {
            if (e.target === e.currentTarget) setCartOpen(false);
          }}
        >
          <div className="w-full bg-light-surface-container-lowest rounded-t-2xl p-4 pb-safe shadow-2xl max-h-[85vh] overflow-y-auto">
            <div className="w-10 h-1 rounded-full bg-light-outline-variant mx-auto mb-3" />
            {renderCartContents()}
          </div>
        </div>
      )}

      {/* Mobile Navigation & Categories Drawer (< lg) */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-navy/50 backdrop-blur-[2px] flex"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileMenuOpen(false);
          }}
        >
          <div className="w-[82vw] max-w-xs h-full bg-light-surface-container-lowest shadow-2xl flex flex-col overflow-y-auto">
            <div className="p-4 border-b border-light-outline-variant flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-md bg-light-primary text-light-on-primary flex items-center justify-center">
                  <Store className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-headline text-sm font-bold text-light-primary block">
                    AMIR MOBILE
                  </span>
                  <span className="text-[11px] text-light-on-surface-variant">امیر موبایل</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="بستن منو"
                className="w-9 h-9 rounded-full hover:bg-light-surface-container flex items-center justify-center text-light-on-surface-variant"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 flex flex-col gap-5">
              {/* Account Quick Action */}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (user) onNavigateView('panel');
                  else onOpenAuthModal();
                }}
                className="w-full p-3 rounded-md bg-light-secondary-container/60 text-light-primary flex items-center justify-between text-sm font-semibold min-h-[44px]"
              >
                <span className="flex items-center gap-2">
                  <UserCircle2 className="w-5 h-5" />
                  {user ? user.name : 'ورود یا ثبت‌نام'}
                </span>
                <ChevronLeft className="w-4 h-4" />
              </button>

              {/* Main Nav Links */}
              <div className="flex flex-col gap-1">
                <span className="text-[11px] font-semibold text-light-outline px-2 mb-1">
                  بخش‌های فروشگاه
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onNavigateView('home', 'top');
                  }}
                  className="flex items-center gap-2.5 px-2.5 py-2.5 rounded text-sm text-navy hover:bg-light-surface-container min-h-[44px]"
                >
                  <Store className="w-4 h-4 text-light-primary" />
                  صفحه اصلی فروشگاه
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onNavigateView('home', 'amazing-offers');
                  }}
                  className="flex items-center gap-2.5 px-2.5 py-2.5 rounded text-sm font-semibold text-discount hover:bg-light-surface-container min-h-[44px]"
                >
                  <Tag className="w-4 h-4" />
                  پیشنهاد شگفت‌انگیز
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onNavigateView('home', 'best-sellers');
                  }}
                  className="flex items-center gap-2.5 px-2.5 py-2.5 rounded text-sm text-navy hover:bg-light-surface-container min-h-[44px]"
                >
                  <Flame className="w-4 h-4 text-warning" />
                  پرفروش‌ترین گوشی‌ها
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onNavigateView('home', 'compare-section');
                  }}
                  className="flex items-center gap-2.5 px-2.5 py-2.5 rounded text-sm text-navy hover:bg-light-surface-container min-h-[44px]"
                >
                  <GitCompareArrows className="w-4 h-4 text-light-primary" />
                  مقایسه گوشی‌ها
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onNavigateView('home', 'articles');
                  }}
                  className="flex items-center gap-2.5 px-2.5 py-2.5 rounded text-sm text-navy hover:bg-light-surface-container min-h-[44px]"
                >
                  <BookOpen className="w-4 h-4 text-light-primary" />
                  راهنمای خرید و مقالات
                </button>
              </div>

              {/* Brand Categories */}
              <div>
                <span className="text-[11px] font-semibold text-light-outline px-2 block mb-2">
                  دسته‌بندی بر اساس برند
                </span>
                <div className="grid grid-cols-2 gap-1.5">
                  {BRANDS.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => {
                        onSelectBrand(b.id);
                        setMobileMenuOpen(false);
                        onNavigateView('home', 'newest-phones');
                      }}
                      className={`px-3 py-2.5 rounded text-xs font-medium text-right border transition-colors min-h-[40px] ${
                        selectedBrand === b.id
                          ? 'bg-light-secondary-container border-light-primary text-light-primary font-semibold'
                          : 'bg-light-surface-container-low border-light-outline-variant text-navy'
                      }`}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* City Selector */}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCityModal();
                }}
                className="w-full p-3 rounded-md border border-light-outline-variant flex items-center justify-between text-xs text-navy min-h-[44px]"
              >
                <span className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-light-primary" />
                  شهر تحویل: <strong>{city}</strong>
                </span>
                <span className="text-light-primary font-semibold">تغییر</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
