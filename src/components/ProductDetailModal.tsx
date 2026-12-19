import { GitCompareArrows, Heart, ShieldCheck, ShoppingCart, Star, Truck, X } from 'lucide-react';
import { useState } from 'react';
import type { Product } from '../types/store';
import { formatToman, toPersianDigits } from '../utils/format';
import { ResilientImage } from './ResilientImage';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, color?: string) => void;
  isWished: boolean;
  onToggleWishlist: (productId: string) => void;
  isCompared: boolean;
  onToggleCompare: (productId: string) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
  isWished,
  onToggleWishlist,
  isCompared,
  onToggleCompare,
}: ProductDetailModalProps) {
  const [selectedColor, setSelectedColor] = useState<string>('');

  if (!product) return null;

  const activeColor =
    selectedColor && product.specs.colors.includes(selectedColor)
      ? selectedColor
      : product.specs.colors[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-navy/50 backdrop-blur-[2px] flex items-end sm:items-center justify-center sm:p-4"
    >
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-t-2xl sm:rounded-lg max-w-3xl w-full p-5 sm:p-7 pb-safe relative shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="sm:hidden w-10 h-1 rounded-full bg-light-outline-variant mx-auto mb-3" />
        <button
          type="button"
          onClick={onClose}
          aria-label="بستن جزئیات محصول"
          className="absolute top-4 left-4 w-9 h-9 rounded-full hover:bg-light-surface-container flex items-center justify-center text-light-on-surface-variant"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          {/* Product Image */}
          <div className="md:col-span-5 bg-light-surface-container-low border border-light-outline-variant rounded-md p-6 flex items-center justify-center min-h-[260px]">
            <ResilientImage
              src={product.image}
              alt={product.shortName}
              className="max-h-60 object-contain"
              fallbackLabel={product.shortName}
            />
          </div>

          {/* Info & Purchase Module */}
          <div className="md:col-span-7 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2 pl-10">
              <span className="text-xs font-semibold text-light-primary">
                {product.brand} · {product.badge || 'رجیستر شده'}
              </span>
              <div className="flex items-center gap-1 tabular-nums">
                <Star className="w-4 h-4 text-warning fill-warning" />
                <span className="text-xs font-semibold text-navy">
                  {toPersianDigits(product.rating)}
                </span>
              </div>
            </div>

            <h2 id="pdp-modal-title" className="text-xl font-bold text-navy leading-snug">
              {product.name}
            </h2>

            <p className="text-sm text-light-on-surface-variant leading-relaxed">
              {product.description}
            </p>

            {/* Color Selection */}
            <div className="flex flex-col gap-1.5 pt-1">
              <span className="text-xs font-semibold text-navy">رنگ انتخابی: {activeColor}</span>
              <div className="flex flex-wrap gap-2">
                {product.specs.colors.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    className={`px-3 py-1.5 rounded border text-xs font-medium transition-colors ${
                      activeColor === color
                        ? 'border-light-primary bg-light-secondary-container text-light-primary font-semibold'
                        : 'border-light-outline-variant bg-light-surface-container-low text-navy hover:border-light-primary'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Key Specs Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 text-xs">
              <div className="bg-light-surface-container-low p-2.5 rounded border border-light-outline-variant">
                <span className="text-light-outline block mb-0.5">پردازنده</span>
                <span className="font-semibold text-navy">{product.specs.chipset}</span>
              </div>
              <div className="bg-light-surface-container-low p-2.5 rounded border border-light-outline-variant">
                <span className="text-light-outline block mb-0.5">دوربین اصلی</span>
                <span className="font-semibold text-navy">{product.specs.camera}</span>
              </div>
              <div className="bg-light-surface-container-low p-2.5 rounded border border-light-outline-variant">
                <span className="text-light-outline block mb-0.5">باتری و شارژ</span>
                <span className="font-semibold text-navy tabular-nums">{product.specs.battery}</span>
              </div>
              <div className="bg-light-surface-container-low p-2.5 rounded border border-light-outline-variant">
                <span className="text-light-outline block mb-0.5">نمایشگر</span>
                <span className="font-semibold text-navy">{product.specs.display}</span>
              </div>
            </div>

            {/* Trust Info */}
            <div className="flex flex-wrap items-center gap-4 text-xs text-light-on-surface-variant pt-1">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-success" />
                {product.specs.warranty}
              </span>
              <span className="flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-light-primary" />
                ارسال سریع و بیمه‌شده
              </span>
            </div>

            {/* Price & CTAs */}
            <div className="pt-3 mt-1 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-col tabular-nums">
                {product.oldPrice && (
                  <span className="text-xs text-light-outline line-through">
                    {formatToman(product.oldPrice)}
                  </span>
                )}
                <span className="text-lg font-bold text-navy">{formatToman(product.price)}</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onToggleWishlist(product.id)}
                  aria-label="افزودن به علاقه‌مندی‌ها"
                  className={`w-10 h-10 rounded border flex items-center justify-center transition-colors ${
                    isWished
                      ? 'border-discount bg-light-error-container text-discount'
                      : 'border-light-outline-variant text-light-on-surface-variant hover:border-discount hover:text-discount'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isWished ? 'fill-discount' : ''}`} />
                </button>
                <button
                  type="button"
                  onClick={() => onToggleCompare(product.id)}
                  aria-label="مقایسه محصول"
                  className={`w-10 h-10 rounded border flex items-center justify-center transition-colors ${
                    isCompared
                      ? 'border-light-primary bg-light-secondary-container text-light-primary'
                      : 'border-light-outline-variant text-light-on-surface-variant hover:border-light-primary hover:text-light-primary'
                  }`}
                >
                  <GitCompareArrows className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(product, activeColor);
                    onClose();
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container text-sm font-semibold transition-colors"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>افزودن به سبد خرید</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
