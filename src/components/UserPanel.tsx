import {
  BadgeCheck,
  CheckCircle2,
  Edit3,
  GitCompareArrows,
  Headphones,
  Heart,
  HelpCircle,
  LayoutDashboard,
  LogOut,
  MapPin,
  MessageSquare,
  MessageSquareCode,
  Package,
  Phone,
  ShieldCheck,
  Smartphone,
  Truck,
  User,
  Wallet,
} from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import type {
  Address,
  Order,
  OrderStatus,
  PanelTab,
  Product,
  QuestionItem,
  ReviewItem,
  SupportTicket,
  UserProfile,
  WalletTransaction,
} from '../types/store';
import {
  formatCountdownPart,
  formatToman,
  isValidIranMobile,
  normalizePhone,
  toEnglishDigits,
  toPersianDigits,
} from '../utils/format';
import { ResilientImage } from './ResilientImage';

interface UserPanelProps {
  user: UserProfile | null;
  onLogin: (phone: string) => void;
  onLogout: () => void;
  activeTab: PanelTab;
  onTabChange: (tab: PanelTab) => void;
  onUpdateProfile: (profile: UserProfile) => void;
  orders: Order[];
  onPayPendingOrder: (orderId: string) => void;
  addresses: Address[];
  onAddAddress: (addr: Omit<Address, 'id'>) => void;
  onRemoveAddress: (id: string) => void;
  products: Product[];
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  compareIds: string[];
  onAddToCart: (product: Product) => void;
  reviews: ReviewItem[];
  onAddReview: (productName: string, text: string) => void;
  questions: QuestionItem[];
  onAddQuestion: (question: string) => void;
  walletBalance: number;
  walletTx: WalletTransaction[];
  onTopUpWallet: (amount: number) => void;
  tickets: SupportTicket[];
  onAddTicket: (subject: string, body: string) => void;
  onToast: (msg: string) => void;
}

const ORDER_FILTERS: Array<{ id: 'all' | OrderStatus; label: string }> = [
  { id: 'all', label: 'همه' },
  { id: 'pending', label: 'در انتظار پرداخت' },
  { id: 'shipped', label: 'ارسال‌شده' },
  { id: 'delivered', label: 'تحویل‌شده' },
  { id: 'returned', label: 'لغوشده / مرجوعی' },
];

export function UserPanel({
  user,
  onLogin,
  onLogout,
  activeTab,
  onTabChange,
  onUpdateProfile,
  orders,
  onPayPendingOrder,
  addresses,
  onAddAddress,
  onRemoveAddress,
  products,
  wishlistIds,
  onToggleWishlist,
  compareIds,
  onAddToCart,
  reviews,
  onAddReview,
  questions,
  onAddQuestion,
  walletBalance,
  walletTx,
  onTopUpWallet,
  tickets,
  onAddTicket,
  onToast,
}: UserPanelProps) {
  // OTP Login Gate State
  const [loginStep, setLoginStep] = useState<'phone' | 'otp'>('phone');
  const [phoneInput, setPhoneInput] = useState('');
  const [phoneError, setPhoneError] = useState(false);
  const [otpInput, setOtpInput] = useState('');
  const [otpError, setOtpError] = useState(false);
  const [otpSeconds, setOtpSeconds] = useState(120);

  // Panel State
  const [orderFilter, setOrderFilter] = useState<'all' | OrderStatus>('all');
  const [profName, setProfName] = useState(user?.name || '');
  const [profPhone, setProfPhone] = useState(user?.phone || '');
  const [profEmail, setProfEmail] = useState(user?.email || '');
  const [profNid, setProfNid] = useState(user?.nationalId || '');

  const [showAddAddr, setShowAddAddr] = useState(false);
  const [newAddrTitle, setNewAddrTitle] = useState('');
  const [newAddrPostal, setNewAddrPostal] = useState('');
  const [newAddrFull, setNewAddrFull] = useState('');

  const [newReviewProduct, setNewReviewProduct] = useState(products[0]?.shortName || '');
  const [newReviewText, setNewReviewText] = useState('');
  const [newQuestionText, setNewQuestionText] = useState('');
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketBody, setTicketBody] = useState('');

  useEffect(() => {
    if (user) {
      setProfName(user.name);
      setProfPhone(user.phone);
      setProfEmail(user.email);
      setProfNid(user.nationalId);
    }
  }, [user]);

  useEffect(() => {
    if (user || loginStep !== 'otp' || otpSeconds <= 0) return;
    const t = window.setInterval(() => setOtpSeconds((s) => Math.max(0, s - 1)), 1000);
    return () => window.clearInterval(t);
  }, [user, loginStep, otpSeconds]);

  function handlePhoneSubmit(e: FormEvent) {
    e.preventDefault();
    const cleaned = normalizePhone(phoneInput);
    if (!isValidIranMobile(cleaned)) {
      setPhoneError(true);
      return;
    }
    setPhoneError(false);
    setPhoneInput(cleaned);
    setOtpInput('');
    setOtpSeconds(120);
    setLoginStep('otp');
    onToast(`کد تایید به شماره ${toPersianDigits(cleaned)} ارسال شد`);
  }

  function handleOtpSubmit(e: FormEvent) {
    e.preventDefault();
    const code = toEnglishDigits(otpInput).replace(/\D/g, '');
    if (code.length < 4) {
      setOtpError(true);
      return;
    }
    setOtpError(false);
    onLogin(phoneInput);
    setLoginStep('phone');
  }

  if (!user) {
    const mins = Math.floor(otpSeconds / 60);
    const secs = otpSeconds % 60;

    return (
      <main className="flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-6 py-8">
        <section
          aria-label="ورود با شماره موبایل"
          className="max-w-lg mx-auto my-6 flex flex-col gap-6"
        >
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 sm:p-8 flex flex-col gap-4">
            <div className="flex flex-col items-center text-center gap-1.5 pb-4 border-b border-light-outline-variant">
              <div className="w-12 h-12 rounded-md bg-light-secondary-container text-light-primary flex items-center justify-center mb-1">
                <Smartphone className="w-6 h-6" />
              </div>
              <h1 className="text-xl font-bold text-navy">ورود یا ثبت‌نام در امیر موبایل</h1>
              <p className="text-xs text-light-on-surface-variant">
                برای ورود به پنل کاربری و پیگیری سفارش‌ها، شماره موبایل خود را وارد کنید.
              </p>
            </div>

            {loginStep === 'phone' ? (
              <form onSubmit={handlePhoneSubmit} className="flex flex-col gap-4" noValidate>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="auth-phone-input" className="text-xs font-semibold text-navy">
                    شماره موبایل
                  </label>
                  <div className="flex items-center rounded border border-light-outline-variant bg-light-surface-container-low px-3 focus-within:border-light-primary focus-within:bg-light-surface-container-lowest transition-colors">
                    <Phone className="w-4 h-4 text-light-outline ml-2 shrink-0" />
                    <input
                      id="auth-phone-input"
                      type="tel"
                      inputMode="numeric"
                      dir="ltr"
                      maxLength={11}
                      value={phoneInput}
                      onChange={(e) => setPhoneInput(e.target.value)}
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

                <p className="text-xs text-light-on-surface-variant text-center">
                  ورود شما به معنای پذیرش قوانین و حریم خصوصی امیر موبایل است.
                </p>
              </form>
            ) : (
              <form onSubmit={handleOtpSubmit} className="flex flex-col gap-4" noValidate>
                <div className="flex items-center justify-between bg-light-surface-container-low rounded p-2.5 border border-light-outline-variant gap-2">
                  <span className="text-xs text-light-on-surface-variant">
                    کد تایید به شماره{' '}
                    <strong className="text-navy tabular-nums">
                      {toPersianDigits(phoneInput)}
                    </strong>{' '}
                    ارسال شد
                  </span>
                  <button
                    type="button"
                    onClick={() => setLoginStep('phone')}
                    className="text-xs font-semibold text-light-primary hover:underline shrink-0"
                  >
                    اصلاح شماره
                  </button>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="auth-otp-input" className="text-xs font-semibold text-navy">
                    کد تایید ۵ رقمی
                  </label>
                  <input
                    id="auth-otp-input"
                    type="text"
                    inputMode="numeric"
                    dir="ltr"
                    maxLength={5}
                    autoFocus
                    value={otpInput}
                    onChange={(e) => setOtpInput(e.target.value)}
                    placeholder="- - - - -"
                    className="w-full rounded border border-light-outline-variant bg-light-surface-container-low px-4 py-2.5 text-xl font-mono text-navy text-center tracking-widest focus:border-light-primary focus:bg-light-surface-container-lowest focus:outline-none tabular-nums"
                  />
                  {otpError && (
                    <p className="text-xs text-discount">کد تایید ۵ رقمی را به‌درستی وارد کنید.</p>
                  )}
                </div>

                <div className="flex items-center justify-between text-xs">
                  {otpSeconds > 0 ? (
                    <span className="text-light-on-surface-variant tabular-nums">
                      ارسال مجدد کد تا{' '}
                      <strong className="text-navy">
                        {formatCountdownPart(mins)}:{formatCountdownPart(secs)}
                      </strong>
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setOtpSeconds(120);
                        onToast('کد تایید مجدداً ارسال شد');
                      }}
                      className="font-semibold text-light-primary hover:underline"
                    >
                      ارسال مجدد کد تایید
                    </button>
                  )}
                  <span className="text-[11px] text-light-outline">هر کد ۴-۵ رقمی پذیرفته می‌شود</span>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 min-h-10 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
                >
                  <ShieldCheck className="w-5 h-5" />
                  <span>تایید و ورود به پنل کاربری</span>
                </button>
              </form>
            )}
          </div>

          {/* Trust Benefits */}
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-2.5 sm:p-3.5 flex flex-col items-center text-center gap-1">
              <BadgeCheck className="w-5 h-5 sm:w-6 sm:h-6 text-light-primary" />
              <span className="text-[11px] sm:text-xs font-semibold text-navy">رجیستری همتا</span>
              <span className="text-[10px] sm:text-[11px] text-light-on-surface-variant leading-tight">تضمین اصالت</span>
            </div>
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-2.5 sm:p-3.5 flex flex-col items-center text-center gap-1">
              <Truck className="w-5 h-5 sm:w-6 sm:h-6 text-light-primary" />
              <span className="text-[11px] sm:text-xs font-semibold text-navy">ارسال اکسپرس</span>
              <span className="text-[10px] sm:text-[11px] text-light-on-surface-variant leading-tight">تحویل فوری</span>
            </div>
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-2.5 sm:p-3.5 flex flex-col items-center text-center gap-1">
              <Headphones className="w-5 h-5 sm:w-6 sm:h-6 text-light-primary" />
              <span className="text-[11px] sm:text-xs font-semibold text-navy">پشتیبانی تخصصی</span>
              <span className="text-[10px] sm:text-[11px] text-light-on-surface-variant leading-tight">مشاوره خرید</span>
            </div>
          </div>
        </section>
      </main>
    );
  }

  const shippedCount = orders.filter((o) => o.status === 'shipped').length;
  const deliveredCount = orders.filter((o) => o.status === 'delivered').length;
  const latestShippedOrder = orders.find((o) => o.status === 'shipped') || orders[0];
  const filteredOrders =
    orderFilter === 'all' ? orders : orders.filter((o) => o.status === orderFilter);

  const wishedProducts = products.filter((p) => wishlistIds.includes(p.id));
  const comparedProducts = products.filter((p) => compareIds.includes(p.id));

  const menuItems: Array<{
    id: PanelTab;
    label: string;
    icon: typeof LayoutDashboard;
    badge?: number;
  }> = [
    { id: 'dashboard', label: 'داشبورد', icon: LayoutDashboard },
    { id: 'orders', label: 'سفارش‌های من', icon: Package, badge: orders.length },
    { id: 'profile', label: 'اطلاعات شخصی و ویرایش', icon: User },
    { id: 'addresses', label: 'مدیریت آدرس‌ها', icon: MapPin },
    { id: 'wishlist', label: 'علاقه‌مندی‌ها', icon: Heart },
    { id: 'compared', label: 'محصولات مقایسه‌شده', icon: GitCompareArrows },
    { id: 'reviews', label: 'نظرات من', icon: MessageSquare },
    { id: 'questions', label: 'پرسش‌های من', icon: HelpCircle },
    { id: 'wallet', label: 'کیف پول و تراکنش‌ها', icon: Wallet },
    { id: 'tickets', label: 'تیکت پشتیبانی', icon: Headphones },
  ];

  function handleProfileSave(e: FormEvent) {
    e.preventDefault();
    if (!user) return;
    onUpdateProfile({
      name: profName.trim() || user.name,
      phone: normalizePhone(profPhone) || user.phone,
      email: profEmail.trim(),
      nationalId: toEnglishDigits(profNid).replace(/\D/g, ''),
    });
  }

  function handleAddressSubmit(e: FormEvent) {
    e.preventDefault();
    if (!newAddrFull.trim()) return;
    onAddAddress({
      title: newAddrTitle.trim() || 'آدرس جدید',
      city: 'تهران',
      fullAddress: newAddrFull.trim(),
      postalCode: toEnglishDigits(newAddrPostal).replace(/\D/g, '') || '1998800000',
      recipient: user?.name || 'امیرحسین رضایی',
    });
    setNewAddrTitle('');
    setNewAddrPostal('');
    setNewAddrFull('');
    setShowAddAddr(false);
  }

  function handleTicketSubmit(e: FormEvent) {
    e.preventDefault();
    if (!ticketSubject.trim()) return;
    onAddTicket(ticketSubject.trim(), ticketBody.trim() || 'در انتظار بررسی کارشناس.');
    setTicketSubject('');
    setTicketBody('');
  }

  function handleReviewSubmit(e: FormEvent) {
    e.preventDefault();
    if (!newReviewText.trim()) return;
    onAddReview(newReviewProduct || products[0].shortName, newReviewText.trim());
    setNewReviewText('');
  }

  function handleQuestionSubmit(e: FormEvent) {
    e.preventDefault();
    if (!newQuestionText.trim()) return;
    onAddQuestion(newQuestionText.trim());
    setNewQuestionText('');
  }

  return (
    <main className="flex-1 max-w-[1360px] w-full mx-auto px-3 sm:px-6 py-4 sm:py-6">
      {/* Compact Mobile User Summary & Scrollable Tab Bar (< lg) */}
      <div className="lg:hidden flex flex-col gap-3 mb-4">
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-10 h-10 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center text-base font-bold shrink-0">
              {user.name.slice(0, 1)}
            </div>
            <div className="min-w-0">
              <h2 className="text-sm font-semibold text-navy truncate">{user.name}</h2>
              <p className="text-[11px] text-light-on-surface-variant tabular-nums">
                {toPersianDigits(user.phone)} · کیف پول: {formatToman(walletBalance)}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onLogout}
            aria-label="خروج"
            className="p-2 rounded-md text-discount hover:bg-light-error-container shrink-0"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>

        <nav
          aria-label="بخش‌های پنل کاربری موبایل"
          className="flex overflow-x-auto no-scrollbar gap-1.5 pb-1"
        >
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onTabChange(item.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-md text-xs font-semibold border whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-light-primary border-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-lowest border-light-outline-variant text-navy'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Desktop Sidebar Navigation (3 cols) */}
        <aside className="hidden lg:flex lg:col-span-3 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 flex-col gap-4">
          <div className="flex items-center gap-3 pb-4 border-b border-light-outline-variant">
            <div className="w-12 h-12 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center text-lg font-bold shrink-0">
              {user.name.slice(0, 1)}
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="text-base font-semibold text-navy truncate">{user.name}</h2>
              <p className="text-xs text-light-on-surface-variant tabular-nums">
                {toPersianDigits(user.phone)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onTabChange('profile')}
              aria-label="ویرایش پروفایل"
              className="text-light-primary hover:bg-light-surface-container p-1.5 rounded"
            >
              <Edit3 className="w-4 h-4" />
            </button>
          </div>

          <div className="bg-light-surface-container-low rounded p-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <Wallet className="w-4 h-4 text-light-primary shrink-0" />
              <span className="text-xs font-semibold text-navy">کیف پول:</span>
            </div>
            <span className="text-xs font-bold text-light-primary tabular-nums">
              {formatToman(walletBalance)}
            </span>
          </div>

          <nav aria-label="منوی پنل کاربری" className="flex flex-col gap-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onTabChange(item.id)}
                  className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded text-right text-sm transition-colors ${
                    active
                      ? 'bg-light-secondary-container text-light-primary font-semibold'
                      : 'text-light-on-surface-variant hover:bg-light-surface-container'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {item.badge !== undefined && (
                    <span className="px-1.5 py-0.5 rounded-full bg-light-primary text-light-on-primary text-[11px] font-semibold tabular-nums shrink-0">
                      {toPersianDigits(item.badge)}
                    </span>
                  )}
                </button>
              );
            })}
            <button
              type="button"
              onClick={onLogout}
              className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded text-discount hover:bg-light-error-container text-sm font-semibold text-right mt-2 border-t border-light-outline-variant pt-3 transition-colors"
            >
              <LogOut className="w-4 h-4 shrink-0" />
              <span>خروج از حساب کاربری</span>
            </button>
          </nav>
        </aside>

        {/* Main Content Area (9 cols) */}
        <section className="lg:col-span-9 flex flex-col gap-6">
          {/* 1. Dashboard */}
          {activeTab === 'dashboard' && (
            <div className="flex flex-col gap-6">
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 sm:p-6">
                <h1 className="text-xl sm:text-2xl font-bold text-navy mb-4">خلاصه حساب کاربری</h1>
                <div className="grid grid-cols-2 xl:grid-cols-4 gap-2.5 sm:gap-3">
                  <div className="p-4 rounded-md bg-light-surface-container-low border border-light-outline-variant flex items-center gap-3">
                    <div className="w-11 h-11 rounded-md bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
                      <Truck className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-lg font-bold text-navy tabular-nums block">
                        {toPersianDigits(shippedCount)} سفارش
                      </span>
                      <span className="text-xs text-light-on-surface-variant">در حال ارسال</span>
                    </div>
                  </div>
                  <div className="p-4 rounded-md bg-light-surface-container-low border border-light-outline-variant flex items-center gap-3">
                    <div className="w-11 h-11 rounded-md bg-success text-on-success flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-lg font-bold text-navy tabular-nums block">
                        {toPersianDigits(deliveredCount + 3)} سفارش
                      </span>
                      <span className="text-xs text-light-on-surface-variant">تحویل‌شده</span>
                    </div>
                  </div>
                  <div className="p-4 rounded-md bg-light-surface-container-low border border-light-outline-variant flex items-center gap-3">
                    <div className="w-11 h-11 rounded-md bg-light-secondary-container text-light-primary flex items-center justify-center shrink-0">
                      <Wallet className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-sm font-bold text-navy tabular-nums block truncate">
                        {formatToman(walletBalance)}
                      </span>
                      <span className="text-xs text-light-on-surface-variant">موجودی کیف پول</span>
                    </div>
                  </div>
                  <div className="p-4 rounded-md bg-light-surface-container-low border border-light-outline-variant flex items-center gap-3">
                    <div className="w-11 h-11 rounded-md bg-light-error-container text-discount flex items-center justify-center shrink-0">
                      <Heart className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-lg font-bold text-navy tabular-nums block">
                        {toPersianDigits(wishlistIds.length)} گوشی
                      </span>
                      <span className="text-xs text-light-on-surface-variant">لیست علاقه‌مندی‌ها</span>
                    </div>
                  </div>
                </div>
              </div>

              {latestShippedOrder && (
                <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-navy">آخرین سفارش فعال</h2>
                    <button
                      type="button"
                      onClick={() => onTabChange('orders')}
                      className="text-sm font-semibold text-light-primary hover:underline"
                    >
                      مشاهده همه سفارش‌ها
                    </button>
                  </div>
                  <div className="p-4 rounded-md border border-light-outline-variant flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <ResilientImage
                        src={latestShippedOrder.image}
                        alt={latestShippedOrder.title}
                        className="w-16 h-16 object-contain rounded bg-light-surface-container-low p-1 shrink-0"
                        fallbackLabel={latestShippedOrder.id}
                      />
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-mono text-xs text-light-primary">
                            {latestShippedOrder.id}
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-light-secondary-container text-light-primary text-xs font-semibold">
                            {latestShippedOrder.status === 'shipped'
                              ? 'ارسال‌شده'
                              : latestShippedOrder.statusLabel}
                          </span>
                        </div>
                        <p className="text-sm font-semibold text-navy">
                          {latestShippedOrder.title}
                        </p>
                        <p className="text-xs text-light-on-surface-variant mt-0.5">
                          تاریخ ثبت: {latestShippedOrder.date} | {latestShippedOrder.subtitle}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1.5">
                      <span className="text-sm font-bold text-navy tabular-nums">
                        {formatToman(latestShippedOrder.total)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onTabChange('orders')}
                        className="px-4 py-1.5 rounded bg-light-primary text-light-on-primary text-xs font-semibold hover:bg-light-primary-container transition-colors"
                      >
                        پیگیری مرسوله
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 2. My Orders */}
          {activeTab === 'orders' && (
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 sm:p-6 flex flex-col gap-4">
              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-3">
                <h2 className="text-lg sm:text-xl font-bold text-navy">سفارش‌های من و پیگیری مرسوله</h2>
                <div className="flex overflow-x-auto no-scrollbar gap-1.5 pb-1">
                  {ORDER_FILTERS.map((f) => {
                    const active = orderFilter === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setOrderFilter(f.id)}
                        className={`px-3 py-2 sm:py-1.5 rounded text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                          active
                            ? 'bg-light-primary text-light-on-primary'
                            : 'bg-light-surface-container text-light-on-surface-variant hover:text-navy'
                        }`}
                      >
                        {f.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {filteredOrders.length === 0 ? (
                <div className="py-10 text-center text-sm text-light-on-surface-variant border border-dashed border-light-outline-variant rounded-md">
                  سفارشی در این وضعیت ثبت نشده است.
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  {filteredOrders.map((order) => (
                    <article
                      key={order.id}
                      className="border border-light-outline-variant rounded-md p-4 flex flex-col gap-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-light-outline-variant">
                        <div className="flex items-center gap-4 text-xs">
                          <span className="font-mono text-navy">کد سفارش: {order.id}</span>
                          <span className="text-light-on-surface-variant">{order.date}</span>
                        </div>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                            order.status === 'delivered'
                              ? 'bg-success text-on-success'
                              : order.status === 'pending'
                                ? 'bg-warning text-on-warning'
                                : order.status === 'returned'
                                  ? 'bg-discount text-on-discount'
                                  : 'bg-light-secondary-container text-light-primary'
                          }`}
                        >
                          {order.statusLabel}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <ResilientImage
                            src={order.image}
                            alt={order.title}
                            className="w-16 h-16 object-contain rounded bg-light-surface-container-low p-1 shrink-0"
                            fallbackLabel={order.id}
                          />
                          <div>
                            <p className="text-sm font-semibold text-navy">{order.title}</p>
                            <p className="text-xs text-light-on-surface-variant mt-0.5">
                              {order.subtitle}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-bold text-navy tabular-nums">
                            {formatToman(order.total)}
                          </span>
                          {order.status === 'pending' && (
                            <button
                              type="button"
                              onClick={() => onPayPendingOrder(order.id)}
                              className="px-4 py-1.5 rounded bg-light-primary text-light-on-primary text-xs font-semibold hover:bg-light-primary-container transition-colors"
                            >
                              پرداخت آنلاین
                            </button>
                          )}
                        </div>
                      </div>

                      {order.status === 'shipped' && (
                        <div className="grid grid-cols-4 gap-2 pt-2">
                          {['پرداخت‌شده', 'در حال آماده‌سازی', 'ارسال‌شده', 'تحویل‌شده'].map(
                            (label, idx) => {
                              const done = idx < (order.step || 3);
                              return (
                                <div key={label} className="flex flex-col gap-1">
                                  <div
                                    className={`h-1.5 rounded-full ${
                                      done ? 'bg-light-primary' : 'bg-light-surface-container-high'
                                    }`}
                                  />
                                  <span
                                    className={`text-[11px] font-medium ${
                                      done ? 'text-light-primary' : 'text-light-outline'
                                    }`}
                                  >
                                    {label}
                                  </span>
                                </div>
                              );
                            }
                          )}
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 3. Profile */}
          {activeTab === 'profile' && (
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-4">
              <h2 className="text-xl font-bold text-navy">اطلاعات شخصی و ویرایش پروفایل</h2>
              <form onSubmit={handleProfileSave} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="prof-name" className="text-xs font-semibold text-navy">
                    نام و نام خانوادگی
                  </label>
                  <input
                    id="prof-name"
                    type="text"
                    value={profName}
                    onChange={(e) => setProfName(e.target.value)}
                    className="rounded border border-light-outline-variant bg-light-surface-container-low px-3 py-2.5 text-sm text-navy focus:border-light-primary focus:outline-none"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="prof-mobile" className="text-xs font-semibold text-navy">
                    شماره موبایل
                  </label>
                  <input
                    id="prof-mobile"
                    type="tel"
                    dir="ltr"
                    value={profPhone}
                    onChange={(e) => setProfPhone(e.target.value)}
                    className="rounded border border-light-outline-variant bg-light-surface-container-low px-3 py-2.5 text-sm text-navy tabular-nums text-left focus:border-light-primary focus:outline-none"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="prof-email" className="text-xs font-semibold text-navy">
                    ایمیل
                  </label>
                  <input
                    id="prof-email"
                    type="email"
                    dir="ltr"
                    value={profEmail}
                    onChange={(e) => setProfEmail(e.target.value)}
                    className="rounded border border-light-outline-variant bg-light-surface-container-low px-3 py-2.5 text-sm text-navy text-left focus:border-light-primary focus:outline-none"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="prof-nid" className="text-xs font-semibold text-navy">
                    کد ملی (جهت ثبت رجیستری و فاکتور رسمی)
                  </label>
                  <input
                    id="prof-nid"
                    type="text"
                    dir="ltr"
                    value={profNid}
                    onChange={(e) => setProfNid(e.target.value)}
                    className="rounded border border-light-outline-variant bg-light-surface-container-low px-3 py-2.5 text-sm text-navy tabular-nums text-left focus:border-light-primary focus:outline-none"
                  />
                </div>
                <div className="md:col-span-2 flex justify-end pt-2">
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container text-sm font-semibold transition-colors"
                  >
                    ذخیره تغییرات پروفایل
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* 4. Addresses */}
          {activeTab === 'addresses' && (
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-navy">مدیریت آدرس‌های ارسال</h2>
                <button
                  type="button"
                  onClick={() => setShowAddAddr((p) => !p)}
                  className="px-4 py-2 rounded bg-light-primary text-light-on-primary text-xs font-semibold hover:bg-light-primary-container transition-colors"
                >
                  افزودن آدرس جدید
                </button>
              </div>

              {showAddAddr && (
                <form
                  onSubmit={handleAddressSubmit}
                  className="p-4 rounded-md bg-light-surface-container-low border border-light-outline-variant grid grid-cols-1 md:grid-cols-2 gap-3"
                >
                  <input
                    type="text"
                    value={newAddrTitle}
                    onChange={(e) => setNewAddrTitle(e.target.value)}
                    placeholder="عنوان آدرس (مثلاً محل کار)"
                    className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 text-sm text-navy focus:border-light-primary focus:outline-none"
                  />
                  <input
                    type="text"
                    dir="ltr"
                    value={newAddrPostal}
                    onChange={(e) => setNewAddrPostal(e.target.value)}
                    placeholder="کد پستی ۱۰ رقمی"
                    className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 text-sm text-navy text-left focus:border-light-primary focus:outline-none"
                  />
                  <input
                    type="text"
                    value={newAddrFull}
                    onChange={(e) => setNewAddrFull(e.target.value)}
                    placeholder="نشانی کامل پستی"
                    className="md:col-span-2 rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 text-sm text-navy focus:border-light-primary focus:outline-none"
                  />
                  <div className="md:col-span-2 flex justify-end">
                    <button
                      type="submit"
                      className="px-4 py-2 rounded bg-light-primary text-light-on-primary text-xs font-semibold"
                    >
                      ثبت آدرس
                    </button>
                  </div>
                </form>
              )}

              <div className="flex flex-col gap-3">
                {addresses.map((addr) => (
                  <div
                    key={addr.id}
                    className={`p-4 rounded-md border flex items-start justify-between gap-4 ${
                      addr.isDefault
                        ? 'border-light-primary bg-light-surface-container-low'
                        : 'border-light-outline-variant bg-light-surface-container-low'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-semibold text-navy">{addr.title}</span>
                        <span className="px-2 py-0.5 rounded bg-light-primary text-light-on-primary text-[11px] font-medium">
                          {addr.city}
                        </span>
                      </div>
                      <p className="text-sm text-light-on-surface-variant">{addr.fullAddress}</p>
                      <p className="text-xs text-light-outline mt-1 tabular-nums">
                        کد پستی: {toPersianDigits(addr.postalCode)} | گیرنده: {addr.recipient}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveAddress(addr.id)}
                      className="text-discount hover:underline text-xs font-semibold shrink-0"
                    >
                      حذف
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 5. Wishlist */}
          {activeTab === 'wishlist' && (
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-4">
              <h2 className="text-xl font-bold text-navy">گوشی‌های مورد علاقه من</h2>
              {wishedProducts.length === 0 ? (
                <p className="text-sm text-light-on-surface-variant py-6 text-center">
                  هنوز محصولی به لیست علاقه‌مندی‌ها اضافه نکرده‌اید.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {wishedProducts.map((product) => (
                    <article
                      key={product.id}
                      className="border border-light-outline-variant rounded-md p-4 flex items-center gap-4"
                    >
                      <ResilientImage
                        src={product.image}
                        alt={product.shortName}
                        className="w-20 h-20 object-contain rounded bg-light-surface-container-low p-1 shrink-0"
                        fallbackLabel={product.shortName}
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-semibold text-navy truncate">
                          {product.shortName}
                        </h3>
                        <p className="text-sm font-bold text-light-primary tabular-nums my-1">
                          {formatToman(product.price)}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <button
                            type="button"
                            onClick={() => onAddToCart(product)}
                            className="px-3 py-1.5 rounded bg-light-primary text-light-on-primary text-xs font-semibold hover:bg-light-primary-container transition-colors"
                          >
                            افزودن به سبد خرید
                          </button>
                          <button
                            type="button"
                            onClick={() => onToggleWishlist(product.id)}
                            className="text-xs text-discount hover:underline"
                          >
                            حذف
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 6. Compared */}
          {activeTab === 'compared' && (
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-4">
              <h2 className="text-xl font-bold text-navy">محصولات مقایسه‌شده اخیر</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-right border-collapse min-w-[480px]">
                  <thead>
                    <tr className="border-b border-light-outline-variant">
                      <th className="py-2.5 px-4 text-xs font-semibold text-light-on-surface-variant">
                        ویژگی
                      </th>
                      {comparedProducts.map((p) => (
                        <th key={p.id} className="py-2.5 px-4 text-sm font-semibold text-navy">
                          {p.shortName}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-outline-variant text-sm">
                    <tr>
                      <td className="py-2.5 px-4 text-light-on-surface-variant">حافظه و رم</td>
                      {comparedProducts.map((p) => (
                        <td key={p.id} className="py-2.5 px-4 text-navy">
                          {p.specs.memory}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 text-light-on-surface-variant">دوربین اصلی</td>
                      {comparedProducts.map((p, idx) => (
                        <td
                          key={p.id}
                          className={`py-2.5 px-4 ${
                            idx === 1 ? 'text-light-primary font-semibold' : 'text-navy'
                          }`}
                        >
                          {p.specs.camera}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 text-light-on-surface-variant">قیمت</td>
                      {comparedProducts.map((p) => (
                        <td key={p.id} className="py-2.5 px-4 text-navy font-semibold tabular-nums">
                          {formatToman(p.price)}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 7. Reviews */}
          {activeTab === 'reviews' && (
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-4">
              <h2 className="text-xl font-bold text-navy">نظرات ثبت‌شده من</h2>
              <form
                onSubmit={handleReviewSubmit}
                className="p-4 rounded-md bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-2.5"
              >
                <select
                  value={newReviewProduct}
                  onChange={(e) => setNewReviewProduct(e.target.value)}
                  className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 text-xs text-navy focus:border-light-primary focus:outline-none"
                >
                  {products.map((p) => (
                    <option key={p.id} value={p.shortName}>
                      {p.shortName}
                    </option>
                  ))}
                </select>
                <textarea
                  rows={2}
                  value={newReviewText}
                  onChange={(e) => setNewReviewText(e.target.value)}
                  placeholder="تجربه خرید یا استفاده از گوشی را بنویسید..."
                  className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 text-sm text-navy focus:border-light-primary focus:outline-none"
                />
                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="px-4 py-1.5 rounded bg-light-primary text-light-on-primary text-xs font-semibold"
                  >
                    ثبت نظر جدید
                  </button>
                </div>
              </form>

              <div className="flex flex-col gap-3">
                {reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="border border-light-outline-variant rounded-md p-4 flex flex-col gap-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-navy">{rev.productName}</span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                          rev.status === 'approved'
                            ? 'bg-success text-on-success'
                            : 'bg-light-secondary-container text-light-primary'
                        }`}
                      >
                        {rev.status === 'approved' ? 'تایید شده' : 'در حال بررسی'}
                      </span>
                    </div>
                    <p className="text-sm text-light-on-surface-variant">{rev.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 8. Questions */}
          {activeTab === 'questions' && (
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-4">
              <h2 className="text-xl font-bold text-navy">پرسش‌های من</h2>
              <form
                onSubmit={handleQuestionSubmit}
                className="p-4 rounded-md bg-light-surface-container-low border border-light-outline-variant flex flex-col sm:flex-row gap-2"
              >
                <input
                  type="text"
                  value={newQuestionText}
                  onChange={(e) => setNewQuestionText(e.target.value)}
                  placeholder="پرسش خود درباره رجیستری، گارانتی یا مشخصات گوشی را بنویسید..."
                  className="flex-1 rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 text-sm text-navy focus:border-light-primary focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded bg-light-primary text-light-on-primary text-xs font-semibold whitespace-nowrap"
                >
                  ثبت پرسش
                </button>
              </form>

              <div className="flex flex-col gap-3">
                {questions.map((q) => (
                  <div
                    key={q.id}
                    className="border border-light-outline-variant rounded-md p-4 flex flex-col gap-2"
                  >
                    <p className="text-sm font-semibold text-navy">{q.question}</p>
                    <div className="p-3 rounded bg-light-surface-container-low">
                      <span className="text-xs font-semibold text-light-primary block mb-1">
                        {q.answer ? 'پاسخ کارشناس امیر موبایل:' : 'وضعیت:'}
                      </span>
                      <p className="text-xs text-light-on-surface-variant">
                        {q.answer || 'پرسش شما ثبت شده و کارشناسان امیر موبایل به‌زودی پاسخ می‌دهند.'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 9. Wallet */}
          {activeTab === 'wallet' && (
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-4">
              <h2 className="text-xl font-bold text-navy">کیف پول امیر موبایل</h2>
              <div className="p-6 rounded-md bg-light-primary text-light-on-primary flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-xs text-light-secondary-container block mb-1">
                    موجودی قابل استفاده
                  </span>
                  <span className="text-2xl sm:text-3xl font-bold tabular-nums">
                    {formatToman(walletBalance)}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onTopUpWallet(5000000)}
                    className="px-4 py-2 rounded bg-light-surface-container-lowest text-light-primary text-xs font-semibold hover:bg-light-secondary-container transition-colors"
                  >
                    + ۵ میلیون تومان
                  </button>
                  <button
                    type="button"
                    onClick={() => onTopUpWallet(10000000)}
                    className="px-4 py-2 rounded bg-light-surface-container-lowest text-light-primary text-xs font-semibold hover:bg-light-secondary-container transition-colors"
                  >
                    + ۱۰ میلیون تومان
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto pt-2">
                <h3 className="text-sm font-semibold text-navy mb-2">تاریخچه تراکنش‌ها</h3>
                <table className="w-full text-right border-collapse min-w-[440px]">
                  <thead>
                    <tr className="border-b border-light-outline-variant text-xs text-light-on-surface-variant">
                      <th className="py-2 px-3 font-semibold">شرح تراکنش</th>
                      <th className="py-2 px-3 font-semibold">تاریخ</th>
                      <th className="py-2 px-3 font-semibold">مبلغ</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-outline-variant text-xs">
                    {walletTx.map((tx) => (
                      <tr key={tx.id}>
                        <td className="py-2.5 px-3 text-navy">{tx.title}</td>
                        <td className="py-2.5 px-3 text-light-on-surface-variant">{tx.date}</td>
                        <td
                          className={`py-2.5 px-3 font-semibold tabular-nums ${
                            tx.type === 'credit' ? 'text-success' : 'text-discount'
                          }`}
                        >
                          {tx.type === 'credit' ? '+' : '-'} {formatToman(tx.amount)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 10. Tickets */}
          {activeTab === 'tickets' && (
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-4">
              <h2 className="text-xl font-bold text-navy">تیکت پشتیبانی</h2>
              <form
                onSubmit={handleTicketSubmit}
                className="flex flex-col gap-2.5 p-4 rounded-md bg-light-surface-container-low border border-light-outline-variant"
              >
                <input
                  type="text"
                  value={ticketSubject}
                  onChange={(e) => setTicketSubject(e.target.value)}
                  placeholder="موضوع تیکت (مثلاً استعلام کد رجیستری سفارش)"
                  className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 text-sm text-navy focus:border-light-primary focus:outline-none"
                />
                <textarea
                  rows={3}
                  value={ticketBody}
                  onChange={(e) => setTicketBody(e.target.value)}
                  placeholder="شرح پیام شما..."
                  className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 text-sm text-navy focus:border-light-primary focus:outline-none"
                />
                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="px-4 py-2 rounded bg-light-primary text-light-on-primary text-xs font-semibold hover:bg-light-primary-container transition-colors"
                  >
                    ارسال تیکت جدید
                  </button>
                </div>
              </form>

              <div className="flex flex-col gap-3">
                {tickets.map((t) => (
                  <div
                    key={t.id}
                    className="p-4 rounded-md border border-light-outline-variant flex flex-wrap items-center justify-between gap-2"
                  >
                    <div>
                      <p className="text-sm font-semibold text-navy">{t.subject}</p>
                      <span className="text-xs text-light-on-surface-variant">
                        شماره تیکت: {t.id} |{' '}
                        {t.status === 'closed' ? 'پاسخ داده‌شده' : 'در انتظار پاسخ کارشناس'}
                      </span>
                    </div>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                        t.status === 'closed'
                          ? 'bg-success text-on-success'
                          : 'bg-light-secondary-container text-light-primary'
                      }`}
                    >
                      {t.status === 'closed' ? 'بسته‌شده' : 'باز'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
