import { CreditCard, MapPin, ShieldCheck, Wallet, X } from 'lucide-react';
import { FormEvent, useState } from 'react';
import type { Address, CartItem, UserProfile } from '../types/store';
import { formatToman, toPersianDigits } from '../utils/format';

interface CheckoutModalProps {
  open: boolean;
  onClose: () => void;
  cart: CartItem[];
  discountRate: number;
  walletBalance: number;
  addresses: Address[];
  user: UserProfile | null;
  city: string;
  onConfirmOrder: (payload: {
    addressText: string;
    paymentMethod: 'online' | 'wallet';
  }) => void;
}

export function CheckoutModal({
  open,
  onClose,
  cart,
  discountRate,
  walletBalance,
  addresses,
  user,
  city,
  onConfirmOrder,
}: CheckoutModalProps) {
  const [selectedAddrId, setSelectedAddrId] = useState(addresses[0]?.id || 'custom');
  const [customAddr, setCustomAddr] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'online' | 'wallet'>('online');
  const [error, setError] = useState('');

  if (!open) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const finalTotal = Math.round(subtotal * (1 - discountRate));
  const canPayWithWallet = walletBalance >= finalTotal;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const chosenAddr =
      selectedAddrId === 'custom'
        ? customAddr.trim()
        : addresses.find((a) => a.id === selectedAddrId)?.fullAddress || '';

    if (!chosenAddr) {
      setError('لطفاً نشانی تحویل سفارش را انتخاب یا وارد کنید.');
      return;
    }
    if (paymentMethod === 'wallet' && !canPayWithWallet) {
      setError('موجودی کیف پول برای پرداخت این سفارش کافی نیست.');
      return;
    }
    setError('');
    onConfirmOrder({ addressText: chosenAddr, paymentMethod });
    onClose();
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-navy/50 backdrop-blur-[2px] flex items-end sm:items-center justify-center sm:p-4"
    >
      <form
        onSubmit={handleSubmit}
        className="bg-light-surface-container-lowest border border-light-outline-variant rounded-t-2xl sm:rounded-lg max-w-lg w-full p-5 sm:p-6 pb-safe flex flex-col gap-4 shadow-2xl max-h-[90vh] overflow-y-auto"
      >
        <div className="sm:hidden w-10 h-1 rounded-full bg-light-outline-variant mx-auto -mt-1" />
        <div className="flex items-center justify-between pb-3 border-b border-light-outline-variant">
          <h2 id="checkout-modal-title" className="text-lg font-bold text-navy">
            تکمیل و ثبت سفارش
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن"
            className="w-8 h-8 rounded-full hover:bg-light-surface-container flex items-center justify-center text-light-on-surface-variant"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Summary */}
        <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-3 flex flex-col gap-1.5 text-xs">
          <div className="flex items-center justify-between text-navy font-semibold">
            <span>اقلام سفارش ({toPersianDigits(cart.reduce((s, i) => s + i.qty, 0))} عدد)</span>
            <span className="tabular-nums">{formatToman(subtotal)}</span>
          </div>
          {discountRate > 0 && (
            <div className="flex items-center justify-between text-success">
              <span>تخفیف کد AMIR10</span>
              <span className="tabular-nums">- {formatToman(subtotal - finalTotal)}</span>
            </div>
          )}
          <div className="flex items-center justify-between text-light-on-surface-variant">
            <span>هزینه ارسال بیمه‌شده به {city}</span>
            <span className="text-success font-semibold">رایگان</span>
          </div>
          <div className="flex items-center justify-between pt-2 mt-1 border-t border-light-outline-variant text-sm font-bold text-navy">
            <span>مبلغ قابل پرداخت</span>
            <span className="text-light-primary tabular-nums">{formatToman(finalTotal)}</span>
          </div>
        </div>

        {/* Address */}
        <div className="flex flex-col gap-2">
          <span className="text-xs font-semibold text-navy flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-light-primary" />
            آدرس تحویل سفارش {user ? `(${user.name})` : ''}
          </span>
          {addresses.map((addr) => (
            <label
              key={addr.id}
              className={`flex items-start gap-2.5 p-3 rounded border cursor-pointer text-xs transition-colors ${
                selectedAddrId === addr.id
                  ? 'border-light-primary bg-light-secondary-container/40'
                  : 'border-light-outline-variant bg-light-surface-container-low'
              }`}
            >
              <input
                type="radio"
                name="checkout-address"
                checked={selectedAddrId === addr.id}
                onChange={() => setSelectedAddrId(addr.id)}
                className="mt-0.5 accent-light-primary"
              />
              <div>
                <span className="font-semibold text-navy block mb-0.5">{addr.title}</span>
                <span className="text-light-on-surface-variant">{addr.fullAddress}</span>
              </div>
            </label>
          ))}
          <label
            className={`flex items-start gap-2.5 p-3 rounded border cursor-pointer text-xs transition-colors ${
              selectedAddrId === 'custom'
                ? 'border-light-primary bg-light-secondary-container/40'
                : 'border-light-outline-variant bg-light-surface-container-low'
            }`}
          >
            <input
              type="radio"
              name="checkout-address"
              checked={selectedAddrId === 'custom'}
              onChange={() => setSelectedAddrId('custom')}
              className="mt-0.5 accent-light-primary"
            />
            <span className="font-semibold text-navy">ثبت آدرس جدید برای این سفارش</span>
          </label>
          {selectedAddrId === 'custom' && (
            <input
              type="text"
              value={customAddr}
              onChange={(e) => setCustomAddr(e.target.value)}
              placeholder={`مثلاً: ${city}، خیابان ولیعصر، پلاک ۱۲، واحد ۴`}
              className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 text-xs text-navy focus:border-light-primary focus:outline-none"
            />
          )}
        </div>

        {/* Payment Method */}
        <div className="flex flex-col gap-2">
          <span className="text-xs font-semibold text-navy">روش پرداخت</span>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setPaymentMethod('online')}
              className={`p-3 rounded border flex flex-col items-start gap-1 text-right transition-colors ${
                paymentMethod === 'online'
                  ? 'border-light-primary bg-light-secondary-container/50 text-light-primary'
                  : 'border-light-outline-variant bg-light-surface-container-low text-navy'
              }`}
            >
              <CreditCard className="w-4 h-4" />
              <span className="text-xs font-semibold">پرداخت اینترنتی</span>
              <span className="text-[11px] opacity-80">درگاه امن شاپرک</span>
            </button>
            <button
              type="button"
              onClick={() => setPaymentMethod('wallet')}
              className={`p-3 rounded border flex flex-col items-start gap-1 text-right transition-colors ${
                paymentMethod === 'wallet'
                  ? 'border-light-primary bg-light-secondary-container/50 text-light-primary'
                  : 'border-light-outline-variant bg-light-surface-container-low text-navy'
              }`}
            >
              <Wallet className="w-4 h-4" />
              <span className="text-xs font-semibold">کیف پول امیر موبایل</span>
              <span className="text-[11px] opacity-80 tabular-nums">
                موجودی: {formatToman(walletBalance)}
              </span>
            </button>
          </div>
        </div>

        {error && <p className="text-xs text-discount">{error}</p>}

        <button
          type="submit"
          className="w-full py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
        >
          <ShieldCheck className="w-4 h-4" />
          <span>تایید نهایی و ثبت سفارش</span>
        </button>
      </form>
    </div>
  );
}
