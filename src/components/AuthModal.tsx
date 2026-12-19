import { MessageSquareCode, Phone, ShieldCheck, Smartphone, X } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { isValidIranMobile, normalizePhone, toEnglishDigits, toPersianDigits } from '../utils/format';

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  onAuthenticated: (phone: string) => void;
  onToast: (msg: string) => void;
}

export function AuthModal({ open, onClose, onAuthenticated, onToast }: AuthModalProps) {
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phone, setPhone] = useState('');
  const [phoneError, setPhoneError] = useState(false);
  const [otp, setOtp] = useState('');
  const [otpError, setOtpError] = useState(false);

  if (!open) return null;

  function handlePhoneSubmit(e: FormEvent) {
    e.preventDefault();
    const cleaned = normalizePhone(phone);
    if (!isValidIranMobile(cleaned)) {
      setPhoneError(true);
      return;
    }
    setPhoneError(false);
    setPhone(cleaned);
    setOtp('');
    setStep('otp');
    onToast(`کد تایید به شماره ${toPersianDigits(cleaned)} ارسال شد`);
  }

  function handleOtpSubmit(e: FormEvent) {
    e.preventDefault();
    const code = toEnglishDigits(otp).replace(/\D/g, '');
    if (code.length < 4) {
      setOtpError(true);
      return;
    }
    setOtpError(false);
    onAuthenticated(phone);
    setStep('phone');
    onClose();
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="home-auth-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-navy/50 backdrop-blur-[2px] flex items-end sm:items-center justify-center sm:p-4"
    >
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-t-2xl sm:rounded-md p-5 sm:p-8 pb-safe max-w-md w-full flex flex-col gap-4 relative shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="sm:hidden w-10 h-1 rounded-full bg-light-outline-variant mx-auto -mt-1" />
        <button
          type="button"
          onClick={onClose}
          aria-label="بستن"
          className="absolute top-4 left-4 w-8 h-8 rounded-full hover:bg-light-surface-container flex items-center justify-center text-light-on-surface-variant"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex flex-col items-center text-center gap-1.5 pb-4 border-b border-light-outline-variant">
          <div className="w-12 h-12 rounded-md bg-light-secondary-container text-light-primary flex items-center justify-center mb-1">
            <Smartphone className="w-6 h-6" />
          </div>
          <h2 id="home-auth-modal-title" className="text-xl font-bold text-navy">
            ورود یا ثبت‌نام در امیر موبایل
          </h2>
          <p className="text-xs text-light-on-surface-variant">
            شماره موبایل خود را وارد کنید تا با کد تایید وارد فروشگاه شوید.
          </p>
        </div>

        {step === 'phone' ? (
          <form onSubmit={handlePhoneSubmit} className="flex flex-col gap-4" noValidate>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="home-auth-phone-input" className="text-xs font-semibold text-navy">
                شماره موبایل
              </label>
              <div className="flex items-center rounded border border-light-outline-variant bg-light-surface-container-low px-3 focus-within:border-light-primary focus-within:bg-light-surface-container-lowest transition-colors">
                <Phone className="w-4 h-4 text-light-outline ml-2 shrink-0" />
                <input
                  id="home-auth-phone-input"
                  type="tel"
                  inputMode="numeric"
                  dir="ltr"
                  maxLength={11}
                  autoFocus
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="09123456789"
                  className="w-full bg-transparent border-0 py-2.5 text-sm text-navy placeholder:text-light-outline focus:outline-none tabular-nums text-left"
                />
              </div>
              {phoneError && (
                <p className="text-xs text-discount">
                  لطفاً شماره موبایل معتبر ۱۱ رقمی (شروع با ۰۹) وارد کنید.
                </p>
              )}
            </div>
            <button
              type="submit"
              className="w-full py-2.5 min-h-10 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              <MessageSquareCode className="w-5 h-5" />
              <span>دریافت کد تایید</span>
            </button>
          </form>
        ) : (
          <form onSubmit={handleOtpSubmit} className="flex flex-col gap-4" noValidate>
            <div className="flex items-center justify-between bg-light-surface-container-low rounded p-2.5 border border-light-outline-variant gap-2">
              <span className="text-xs text-light-on-surface-variant">
                کد تایید به <strong className="text-navy tabular-nums">{toPersianDigits(phone)}</strong> ارسال شد
              </span>
              <button
                type="button"
                onClick={() => setStep('phone')}
                className="text-xs font-semibold text-light-primary hover:underline shrink-0"
              >
                اصلاح شماره
              </button>
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="home-auth-otp-input" className="text-xs font-semibold text-navy">
                کد تایید ۵ رقمی
              </label>
              <input
                id="home-auth-otp-input"
                type="text"
                inputMode="numeric"
                dir="ltr"
                maxLength={5}
                autoFocus
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="- - - - -"
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-low px-4 py-2.5 text-xl font-mono text-navy text-center tracking-widest focus:border-light-primary focus:bg-light-surface-container-lowest focus:outline-none tabular-nums"
              />
              {otpError && (
                <p className="text-xs text-discount">کد تایید را به‌درستی وارد کنید (حداقل ۴ رقم).</p>
              )}
              <p className="text-[11px] text-light-outline text-center">
                برای ورود نمایشی می‌توانید هر کد ۴ یا ۵ رقمی وارد کنید.
              </p>
            </div>
            <button
              type="submit"
              className="w-full py-2.5 min-h-10 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              <ShieldCheck className="w-5 h-5" />
              <span>تایید و ورود به فروشگاه</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
