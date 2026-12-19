import {
  ArrowLeft,
  ChevronLeft,
  CircleDot,
  GitCompareArrows,
  Heart,
  Layers,
  LayoutGrid,
  Plus,
  Settings2,
  Smartphone,
  Sparkles,
  Star,
  Timer,
  X,
  Zap,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { ARTICLES, BRANDS, IMAGES } from '../data/catalog';
import type { Article, CategoryTab, Product } from '../types/store';
import { formatCountdownPart, formatToman, toPersianDigits } from '../utils/format';
import { ResilientImage } from './ResilientImage';

interface StorefrontHomeProps {
  products: Product[];
  selectedBrand: string;
  onSelectBrand: (brand: string) => void;
  onAddToCart: (product: Product) => void;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  compareIds: string[];
  onToggleCompare: (productId: string) => void;
  onSelectProduct: (product: Product) => void;
  onSelectArticle: (article: Article) => void;
}

function BrandIcon({ name, className }: { name: string; className: string }) {
  switch (name) {
    case 'apple':
      return <Smartphone className={`w-7 h-7 ${className}`} strokeWidth={1.75} />;
    case 'samsung':
    case 'smartphone':
      return <Smartphone className={`w-7 h-7 ${className}`} strokeWidth={1.75} />;
    case 'phone':
      return <Smartphone className={`w-7 h-7 ${className}`} strokeWidth={1.75} />;
    case 'settings':
      return <Settings2 className={`w-7 h-7 ${className}`} strokeWidth={1.75} />;
    case 'zap':
      return <Zap className={`w-7 h-7 ${className}`} strokeWidth={1.75} />;
    case 'sparkles':
      return <Sparkles className={`w-7 h-7 ${className}`} strokeWidth={1.75} />;
    case 'layers':
      return <Layers className={`w-7 h-7 ${className}`} strokeWidth={1.75} />;
    case 'circle':
      return <CircleDot className={`w-7 h-7 ${className}`} strokeWidth={1.75} />;
    default:
      return <LayoutGrid className={`w-7 h-7 ${className}`} strokeWidth={1.75} />;
  }
}

export function StorefrontHome({
  products,
  selectedBrand,
  onSelectBrand,
  onAddToCart,
  wishlistIds,
  onToggleWishlist,
  compareIds,
  onToggleCompare,
  onSelectProduct,
  onSelectArticle,
}: StorefrontHomeProps) {
  const [totalSeconds, setTotalSeconds] = useState(8 * 3600 + 42 * 60 + 19);
  const [activeTab, setActiveTab] = useState<CategoryTab>('bestsellers');
  const [addCompareId, setAddCompareId] = useState('');

  useEffect(() => {
    const id = window.setInterval(() => {
      setTotalSeconds((prev) => (prev > 0 ? prev - 1 : 8 * 3600));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const cdHours = Math.floor(totalSeconds / 3600);
  const cdMinutes = Math.floor((totalSeconds % 3600) / 60);
  const cdSeconds = totalSeconds % 60;

  const amazingOffers = products.filter((p) => p.sections.includes('amazing'));
  const baseNewest = products.filter((p) => p.sections.includes('newest'));
  const newestList =
    selectedBrand === 'All'
      ? baseNewest
      : products.filter((p) => p.brand.toLowerCase() === selectedBrand.toLowerCase());
  const tabProducts = products.filter((p) => p.sections.includes(activeTab));

  const comparedProducts = compareIds
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  const availableToAddCompare = products.filter((p) => !compareIds.includes(p.id));

  function scrollToId(id: string) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <main
      id="top"
      className="flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-6 py-6 flex flex-col gap-10"
    >
      {/* 1. Hero Section */}
      <section
        aria-label="بنر اصلی پرچم‌داران"
        className="relative rounded-lg overflow-hidden border border-light-outline-variant bg-light-primary text-light-on-primary lg:min-h-[380px] grid grid-cols-1 lg:grid-cols-12 items-stretch"
      >
        <div className="lg:col-span-6 p-5 sm:p-8 flex flex-col justify-center gap-3 sm:gap-4 z-10 order-2 lg:order-1">
          <span className="inline-flex w-fit items-center gap-1.5 px-3 py-1 rounded-full bg-light-primary-container border border-light-inverse-primary/30 text-light-on-primary text-[11px] sm:text-xs font-semibold">
            <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            فروش ویژه پرچم‌داران ۲۰۲۵ و ۲۰۲۶
          </span>
          <h1 className="font-display text-[22px] sm:text-[32px] lg:text-[40px] leading-[1.35] font-extrabold text-light-on-primary text-balance">
            نسل جدید گوشی‌های پرچم‌دار با گارانتی ۱۸ ماهه امیر موبایل
          </h1>
          <p className="text-[13px] sm:text-[15px] leading-relaxed text-light-secondary-container max-w-prose">
            جدیدترین مدل‌های آیفون ۱۷ پرو مکس، گلکسی S26 اولترا و شیائومی ۱۵ اولترا با رجیستری قانونی همتا و ارسال فوری به سراسر ایران.
          </p>
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 pt-1 sm:pt-2">
            <button
              type="button"
              onClick={() => scrollToId('newest-phones')}
              className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 min-h-[44px] sm:min-h-12 rounded bg-light-surface-container-lowest text-light-primary hover:bg-light-secondary-container transition-colors text-sm font-semibold"
            >
              <span>مشاهده همه گوشی‌ها</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollToId('amazing-offers')}
              className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 min-h-[44px] sm:min-h-12 rounded border border-light-on-primary/40 text-light-on-primary hover:bg-light-primary-container transition-colors text-sm font-semibold"
            >
              <span>تخفیف‌های شگفت‌انگیز</span>
            </button>
          </div>
        </div>
        <div className="lg:col-span-6 h-48 sm:h-64 lg:h-full lg:min-h-[380px] relative order-1 lg:order-2">
          <ResilientImage
            src={IMAGES.heroFlagship}
            alt="گوشی‌های پرچم‌دار امیر موبایل"
            className="w-full h-full object-cover"
            fallbackLabel="پرچم‌داران امیر موبایل"
            darkFallback
          />
        </div>
      </section>

      {/* 2. Brand Categories Strip */}
      <section aria-label="دسته‌بندی برندها" className="flex flex-col gap-3 sm:gap-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg sm:text-xl font-bold text-navy">خرید بر اساس برند تخصصی</h2>
          <button
            type="button"
            onClick={() => {
              onSelectBrand('All');
              scrollToId('newest-phones');
            }}
            className="flex items-center gap-1 text-light-primary hover:underline text-xs sm:text-sm font-semibold shrink-0"
          >
            <span>همه برندها</span>
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>
        <div className="flex overflow-x-auto no-scrollbar snap-x gap-2 pb-1 sm:grid sm:grid-cols-5 lg:grid-cols-9 sm:overflow-visible">
          {BRANDS.map((brand) => {
            const active = selectedBrand === brand.id && brand.id !== 'All';
            return (
              <button
                key={brand.id}
                type="button"
                onClick={() => {
                  onSelectBrand(brand.id);
                  scrollToId('newest-phones');
                }}
                className={`min-w-[82px] sm:min-w-0 snap-start border rounded-md p-3 sm:p-3.5 flex flex-col items-center justify-center gap-1.5 transition-colors shrink-0 ${
                  active
                    ? 'bg-light-secondary-container border-light-primary'
                    : 'bg-light-surface-container-lowest border-light-outline-variant hover:border-light-primary'
                }`}
              >
                <BrandIcon name={brand.icon} className={brand.colorClass} />
                <span className="text-xs sm:text-sm font-semibold text-navy whitespace-nowrap">
                  {brand.label}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Amazing Offers */}
      <section
        id="amazing-offers"
        aria-label="پیشنهاد شگفت‌انگیز"
        className="bg-light-primary rounded-lg p-4 sm:p-6 text-light-on-primary scroll-mt-24 lg:scroll-mt-36"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          <div className="lg:col-span-3 flex flex-col justify-between gap-3 sm:gap-4 p-1 sm:p-2">
            <div className="flex flex-col gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-light-secondary-container">
                <Timer className="w-4 h-4 sm:w-5 sm:h-5" />
                تخفیف‌های لحظه‌ای
              </span>
              <h2 className="text-xl sm:text-[28px] lg:text-[32px] font-bold leading-snug text-light-on-primary">
                پیشنهاد شگفت‌انگیز امیر موبایل
              </h2>
              <p className="text-xs sm:text-sm text-light-secondary-container leading-relaxed">
                فرصت محدود خرید گوشی‌های منتخب با تخفیف ویژه و ارسال فوری.
              </p>
            </div>

            <div className="flex flex-row lg:flex-col items-center lg:items-start justify-between gap-2">
              <span className="text-[11px] sm:text-xs font-medium text-light-secondary-container">
                زمان باقی‌مانده:
              </span>
              <div dir="ltr" className="flex items-center gap-1 sm:gap-1.5 tabular-nums">
                <div className="bg-light-surface-container-lowest text-navy rounded px-2 sm:px-2.5 py-1 sm:py-1.5 min-w-[38px] sm:min-w-[44px] text-center text-base sm:text-lg font-bold">
                  {formatCountdownPart(cdHours)}
                </div>
                <span className="text-base sm:text-lg font-bold">:</span>
                <div className="bg-light-surface-container-lowest text-navy rounded px-2 sm:px-2.5 py-1 sm:py-1.5 min-w-[38px] sm:min-w-[44px] text-center text-base sm:text-lg font-bold">
                  {formatCountdownPart(cdMinutes)}
                </div>
                <span className="text-base sm:text-lg font-bold">:</span>
                <div className="bg-light-surface-container-lowest text-navy rounded px-2 sm:px-2.5 py-1 sm:py-1.5 min-w-[38px] sm:min-w-[44px] text-center text-base sm:text-lg font-bold">
                  {formatCountdownPart(cdSeconds)}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => scrollToId('newest-phones')}
              className="hidden lg:inline-flex w-fit items-center gap-1 text-sm font-semibold text-light-on-primary hover:underline"
            >
              <span>مشاهده همه شگفت‌انگیزها</span>
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>

          <div className="lg:col-span-9 flex overflow-x-auto no-scrollbar snap-x gap-3 pb-1 lg:grid lg:grid-cols-3 lg:gap-4 lg:overflow-visible items-stretch">
            {amazingOffers.map((product) => (
              <article
                key={product.id}
                className="min-w-[235px] sm:min-w-[260px] lg:min-w-0 snap-start bg-light-surface-container-lowest text-light-on-surface rounded-md p-3.5 sm:p-4 flex flex-col justify-between gap-2.5 sm:gap-3 lg:h-full shrink-0 lg:shrink"
              >
                <div
                  onClick={() => onSelectProduct(product)}
                  className="cursor-pointer flex flex-col"
                >
                  <div className="flex items-center justify-between gap-1 mb-2">
                    <span className="text-[11px] sm:text-xs font-semibold text-discount">
                      {product.offerLabel || 'فروش ویژه'}
                    </span>
                    <span
                      className={`text-[11px] sm:text-xs font-medium ${
                        product.stockTone === 'warning' ? 'text-warning' : 'text-success'
                      }`}
                    >
                      {product.stockLabel}
                    </span>
                  </div>
                  <div className="h-36 sm:h-44 flex items-center justify-center p-2 mb-2">
                    <ResilientImage
                      src={product.image}
                      alt={product.shortName}
                      className="max-h-full object-contain hover:scale-105 transition-transform duration-200"
                      fallbackLabel={product.shortName}
                    />
                  </div>
                  <h3 className="text-sm sm:text-base font-semibold text-navy mb-1 leading-snug line-clamp-2 hover:text-light-primary transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-light-on-surface-variant line-clamp-1">
                    {product.shortSpecs}
                  </p>
                </div>

                <div className="pt-2.5 sm:pt-3 border-t border-light-outline-variant flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    {product.discountPercent ? (
                      <span className="px-2 py-0.5 rounded-full bg-discount text-on-discount text-[11px] sm:text-xs font-semibold tabular-nums">
                        {toPersianDigits(product.discountPercent)}٪
                      </span>
                    ) : (
                      <span />
                    )}
                    <div className="flex flex-col items-end tabular-nums">
                      <span className="text-sm sm:text-base font-bold text-navy">
                        {formatToman(product.price)}
                      </span>
                      {product.oldPrice && (
                        <span className="text-[11px] sm:text-xs text-light-outline line-through">
                          {toPersianDigits(product.oldPrice.toLocaleString('en-US'))}
                        </span>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onAddToCart(product)}
                    className="w-full py-2.5 sm:py-2 min-h-[40px] rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container text-xs sm:text-sm font-semibold transition-colors"
                  >
                    افزودن به سبد خرید
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Newest Phones */}
      <section id="newest-phones" aria-label="جدیدترین گوشی‌ها" className="flex flex-col gap-3 sm:gap-4 scroll-mt-24 lg:scroll-mt-36">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-5 sm:h-6 rounded-full bg-light-primary" />
            <h2 className="text-lg sm:text-2xl font-bold text-navy">
              {selectedBrand === 'All'
                ? 'جدیدترین گوشی‌های اضافه‌شده'
                : `گوشی‌های برند ${selectedBrand}`}
            </h2>
            {selectedBrand !== 'All' && (
              <button
                type="button"
                onClick={() => onSelectBrand('All')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-discount hover:underline mr-1"
              >
                <X className="w-3.5 h-3.5" />
                همه
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={() => scrollToId('best-sellers')}
            className="flex items-center gap-1 text-light-primary hover:underline text-xs sm:text-sm font-semibold"
          >
            <span>مشاهده همه</span>
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>

        {newestList.length === 0 ? (
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-8 text-center flex flex-col items-center gap-3">
            <p className="text-sm text-light-on-surface-variant">
              در حال حاضر مدلی برای برند {selectedBrand} موجود نیست.
            </p>
            <button
              type="button"
              onClick={() => onSelectBrand('All')}
              className="px-4 py-2 rounded bg-light-primary text-light-on-primary text-xs font-semibold"
            >
              بازگشت به همه برندها
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 items-stretch">
            {newestList.map((product) => {
              const wished = wishlistIds.includes(product.id);
              return (
                <article
                  key={product.id}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-3 sm:p-4 flex flex-col justify-between gap-2.5 sm:gap-3 h-full hover:border-light-primary transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-1 mb-1.5 sm:mb-2">
                      <span className="px-1.5 sm:px-2 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container text-[10px] sm:text-xs font-medium truncate">
                        {product.badge || 'رجیستر شده'}
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggleWishlist(product.id)}
                        aria-label="افزودن به علاقه‌مندی‌ها"
                        className={`p-1 -m-1 transition-colors shrink-0 ${
                          wished ? 'text-discount' : 'text-light-outline hover:text-discount'
                        }`}
                      >
                        <Heart className={`w-4 h-4 sm:w-5 sm:h-5 ${wished ? 'fill-discount' : ''}`} />
                      </button>
                    </div>
                    <div
                      onClick={() => onSelectProduct(product)}
                      className="cursor-pointer flex flex-col"
                    >
                      <div className="h-32 sm:h-48 flex items-center justify-center p-1.5 sm:p-2 mb-1.5 sm:mb-2">
                        <ResilientImage
                          src={product.image}
                          alt={product.shortName}
                          className="max-h-full object-contain hover:scale-105 transition-transform duration-200"
                          fallbackLabel={product.shortName}
                        />
                      </div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[11px] sm:text-xs font-semibold text-light-primary">
                          {product.brand}
                        </span>
                        <div className="flex items-center gap-0.5 sm:gap-1 tabular-nums">
                          <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-warning fill-warning" />
                          <span className="text-[11px] sm:text-xs font-semibold text-navy">
                            {toPersianDigits(product.rating)}
                          </span>
                        </div>
                      </div>
                      <h3 className="text-xs sm:text-base font-semibold text-navy mb-1 leading-snug line-clamp-2 hover:text-light-primary transition-colors">
                        {product.name}
                      </h3>
                      <p className="hidden sm:block text-xs text-light-on-surface-variant line-clamp-1">
                        {product.shortSpecs}
                      </p>
                    </div>
                  </div>
                  <footer className="pt-2.5 sm:pt-3 border-t border-light-outline-variant flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <div className="flex flex-col tabular-nums">
                      <span className="text-xs sm:text-sm font-bold text-navy truncate">
                        {formatToman(product.price)}
                      </span>
                      <span className="hidden sm:inline text-xs font-medium text-success">
                        {product.stockLabel}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onAddToCart(product)}
                      className="w-full sm:w-auto px-2.5 sm:px-3 py-2 sm:py-1.5 min-h-[36px] rounded bg-light-secondary-container text-light-on-secondary-container hover:bg-light-primary hover:text-light-on-primary text-[11px] sm:text-xs font-semibold transition-colors whitespace-nowrap"
                    >
                      افزودن به سبد
                    </button>
                  </footer>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* 5. Two-Column Promotional Banners */}
      <section aria-label="بنرهای تبلیغاتی" className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest flex flex-col sm:grid sm:grid-cols-12 items-stretch">
          <div className="sm:col-span-7 p-5 sm:p-6 flex flex-col justify-center gap-2 order-2 sm:order-1">
            <span className="text-xs font-semibold text-light-primary">اکسسوری اورجینال موبایل</span>
            <h3 className="text-lg sm:text-xl font-bold text-navy leading-snug">
              شارژرهای فست GaN و قاب‌های محافظ اصلی
            </h3>
            <p className="text-xs text-light-on-surface-variant leading-relaxed">
              تضمین سلامت باتری گوشی با آداپتورها و کابل‌های تاییدشده اپل و سامسونگ.
            </p>
            <button
              type="button"
              onClick={() => scrollToId('best-sellers')}
              className="inline-flex w-fit items-center gap-1.5 text-light-primary text-sm font-semibold hover:underline mt-1"
            >
              <span>مشاهده لوازم جانبی</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
          <div className="sm:col-span-5 h-44 sm:h-auto sm:min-h-[180px] order-1 sm:order-2">
            <ResilientImage
              src={IMAGES.promoAccessories}
              alt="لوازم جانبی اورجینال موبایل"
              className="w-full h-full object-cover"
              fallbackLabel="لوازم جانبی"
            />
          </div>
        </div>

        <div className="rounded-lg overflow-hidden border border-light-outline-variant bg-navy text-light-inverse-on-surface p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold text-light-inverse-primary">
              خدمات ویژه امیر موبایل
            </span>
            <h3 className="text-lg sm:text-xl font-bold text-light-inverse-on-surface leading-snug">
              خرید مطمئن با گارانتی تعویض ۷ روزه و ارسال بیمه‌شده
            </h3>
            <p className="text-xs text-light-outline-variant leading-relaxed">
              تمام سفارش‌های گوشی هوشمند با بسته‌بندی ضدضربه، کد رجیستری و فاکتور رسمی ارسال می‌شوند.
            </p>
          </div>
          <div>
            <button
              type="button"
              onClick={() => scrollToId('compare-section')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-2.5 min-h-[42px] rounded bg-light-primary text-light-on-primary text-sm font-semibold hover:bg-light-primary-container transition-colors"
            >
              <span>مقایسه قبل از خرید</span>
            </button>
          </div>
        </div>
      </section>

      {/* 6. Best Sellers & Interactive Category Tabs */}
      <section id="best-sellers" aria-label="برترین گوشی‌های فروشگاه" className="flex flex-col gap-3 sm:gap-4 scroll-mt-24 lg:scroll-mt-36">
        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-5 sm:h-6 rounded-full bg-light-primary" />
            <h2 className="text-lg sm:text-2xl font-bold text-navy">پرفروش‌ترین و منتخب‌های امیر موبایل</h2>
          </div>

          <div
            role="tablist"
            aria-label="دسته‌بندی گوشی‌ها"
            className="flex items-center gap-1 bg-light-surface-container p-1 rounded-md overflow-x-auto no-scrollbar w-full sm:w-auto"
          >
            {(
              [
                { id: 'bestsellers', label: 'پرفروش‌ترین‌ها' },
                { id: 'flagship', label: 'گوشی‌های پرچم‌دار' },
                { id: 'budget', label: 'گوشی‌های اقتصادی' },
              ] as const
            ).map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 sm:flex-initial px-3 sm:px-3.5 py-2 sm:py-1.5 min-h-[38px] rounded text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                    selected
                      ? 'bg-light-primary text-light-on-primary'
                      : 'text-light-on-surface-variant hover:text-navy'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 items-stretch">
          {tabProducts.map((product) => (
            <article
              key={`${activeTab}-${product.id}`}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-3 sm:p-4 flex flex-col justify-between gap-2.5 sm:gap-3 h-full hover:border-light-primary transition-colors"
            >
              <div onClick={() => onSelectProduct(product)} className="cursor-pointer">
                {activeTab === 'bestsellers' && (
                  <div className="flex items-center justify-between gap-1 mb-1.5">
                    <span className="text-[11px] sm:text-xs font-semibold text-light-primary truncate">
                      {product.rankLabel || 'منتخب فروش'}
                    </span>
                    <span className="text-[11px] sm:text-xs font-medium text-success shrink-0">موجود</span>
                  </div>
                )}
                <div className="h-32 sm:h-44 flex items-center justify-center p-1.5 sm:p-2 mb-1.5 sm:mb-2">
                  <ResilientImage
                    src={product.image}
                    alt={product.shortName}
                    className="max-h-full object-contain hover:scale-105 transition-transform duration-200"
                    fallbackLabel={product.shortName}
                  />
                </div>
                <h3 className="text-xs sm:text-base font-semibold text-navy mb-1 leading-snug line-clamp-2 hover:text-light-primary transition-colors">
                  {product.shortName}
                </h3>
                <p className="hidden sm:block text-xs text-light-on-surface-variant line-clamp-1">
                  {product.shortSpecs}
                </p>
              </div>
              <div className="pt-2.5 sm:pt-3 border-t border-light-outline-variant flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 tabular-nums">
                <span className="text-xs sm:text-sm font-bold text-navy truncate">
                  {formatToman(product.price)}
                </span>
                <button
                  type="button"
                  onClick={() => onAddToCart(product)}
                  className="w-full sm:w-auto px-3 py-2 sm:py-1.5 min-h-[36px] rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container text-xs font-semibold transition-colors"
                >
                  خرید
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 7. Quick Phone Comparison Section */}
      <section
        id="compare-section"
        aria-label="مقایسه تخصصی گوشی‌ها"
        className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 sm:p-6 flex flex-col gap-4 scroll-mt-24 lg:scroll-mt-36"
      >
        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-lg sm:text-2xl font-bold text-navy">مقایسه تخصصی گوشی‌های هوشمند</h2>
            <p className="text-xs sm:text-sm text-light-on-surface-variant mt-0.5">
              مشخصات فنی پرچم‌داران را پیش از خرید کنار هم مقایسه کنید (تا ۴ گوشی همزمان).
            </p>
          </div>
          {comparedProducts.length < 4 && availableToAddCompare.length > 0 && (
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <select
                value={addCompareId}
                onChange={(e) => setAddCompareId(e.target.value)}
                aria-label="انتخاب گوشی برای مقایسه"
                className="flex-1 sm:flex-initial rounded border border-light-outline-variant bg-light-surface-container-low px-3 py-2 min-h-[40px] text-xs text-navy focus:border-light-primary focus:outline-none"
              >
                <option value="">افزودن گوشی به جدول...</option>
                {availableToAddCompare.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.shortName}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => {
                  if (addCompareId) {
                    onToggleCompare(addCompareId);
                    setAddCompareId('');
                  }
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded bg-light-secondary-container text-light-on-secondary-container hover:bg-light-primary hover:text-light-on-primary text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>افزودن</span>
              </button>
            </div>
          )}
        </div>

        <p className="sm:hidden text-[11px] text-light-outline">
          برای مشاهده همه ستون‌های مقایسه، جدول را به چپ و راست بکشید.
        </p>

        <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
          <table className="w-full text-right border-collapse min-w-[540px]">
            <thead>
              <tr className="border-b border-light-outline-variant">
                <th className="sticky right-0 z-10 bg-light-surface-container-lowest py-3 px-3 sm:px-4 text-xs sm:text-sm font-semibold text-light-on-surface-variant w-28 sm:w-1/5">
                  مشخصات فنی
                </th>
                {comparedProducts.map((p) => (
                  <th key={p.id} className="py-3 px-3 sm:px-4 text-xs sm:text-sm font-semibold text-navy">
                    <div className="flex items-center justify-between gap-2">
                      <span>{p.shortName}</span>
                      {comparedProducts.length > 1 && (
                        <button
                          type="button"
                          onClick={() => onToggleCompare(p.id)}
                          aria-label={`حذف ${p.shortName} از مقایسه`}
                          className="text-light-outline hover:text-discount p-1 -m-1"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant text-xs sm:text-sm">
              <tr>
                <td className="sticky right-0 z-10 bg-light-surface-container-lowest py-3 px-3 sm:px-4 text-[11px] sm:text-xs font-semibold text-light-on-surface-variant">
                  پردازنده
                </td>
                {comparedProducts.map((p) => (
                  <td key={p.id} className="py-3 px-3 sm:px-4 text-navy">
                    {p.specs.chipset}
                  </td>
                ))}
              </tr>
              <tr className="bg-light-surface-container-low">
                <td className="sticky right-0 z-10 bg-light-surface-container-low py-3 px-3 sm:px-4 text-[11px] sm:text-xs font-semibold text-light-on-surface-variant">
                  دوربین اصلی
                </td>
                {comparedProducts.map((p, idx) => (
                  <td
                    key={p.id}
                    className={`py-3 px-3 sm:px-4 ${
                      idx === 1 ? 'text-light-primary font-semibold' : 'text-navy'
                    }`}
                  >
                    {p.specs.camera}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="sticky right-0 z-10 bg-light-surface-container-lowest py-3 px-3 sm:px-4 text-[11px] sm:text-xs font-semibold text-light-on-surface-variant">
                  باتری و شارژ
                </td>
                {comparedProducts.map((p, idx) => (
                  <td
                    key={p.id}
                    className={`py-3 px-3 sm:px-4 tabular-nums ${
                      idx === 1 ? 'text-light-primary font-semibold' : 'text-navy'
                    }`}
                  >
                    {p.specs.battery}
                  </td>
                ))}
              </tr>
              <tr className="bg-light-surface-container-low">
                <td className="sticky right-0 z-10 bg-light-surface-container-low py-3 px-3 sm:px-4 text-[11px] sm:text-xs font-semibold text-light-on-surface-variant">
                  قیمت پایه
                </td>
                {comparedProducts.map((p, idx) => (
                  <td
                    key={p.id}
                    className={`py-3 px-3 sm:px-4 font-bold tabular-nums ${
                      idx === 1 ? 'text-light-primary' : 'text-navy'
                    }`}
                  >
                    {formatToman(p.price)}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
        <div className="flex justify-end">
          <span className="inline-flex items-center gap-1.5 text-xs text-light-on-surface-variant">
            <GitCompareArrows className="w-4 h-4 text-light-primary" />
            تعداد گوشی‌های فعال در مقایسه: {toPersianDigits(comparedProducts.length)} از ۴
          </span>
        </div>
      </section>

      {/* 8. Articles & Buying Guides */}
      <section id="articles" aria-label="مقالات و راهنمای خرید" className="flex flex-col gap-3 sm:gap-4 scroll-mt-24 lg:scroll-mt-36">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-5 sm:h-6 rounded-full bg-light-primary" />
            <h2 className="text-lg sm:text-2xl font-bold text-navy">مقالات و راهنمای خرید</h2>
          </div>
          <button
            type="button"
            onClick={() => onSelectArticle(ARTICLES[0])}
            className="flex items-center gap-1 text-light-primary hover:underline text-xs sm:text-sm font-semibold shrink-0"
          >
            <span>مجله امیر موبایل</span>
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 items-stretch">
          {ARTICLES.map((article) => (
            <article
              key={article.id}
              onClick={() => onSelectArticle(article)}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 flex flex-col justify-between gap-3 hover:border-light-primary transition-colors cursor-pointer"
            >
              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-light-primary">{article.category}</span>
                <h3 className="text-sm sm:text-base font-semibold text-navy leading-snug">{article.title}</h3>
                <p className="text-xs text-light-on-surface-variant leading-relaxed">
                  {article.excerpt}
                </p>
              </div>
              <span className="text-xs font-medium text-light-outline">{article.readTime}</span>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
