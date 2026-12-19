/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CheckCircle2 } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ArticleModal } from './components/ArticleModal';
import { AuthModal } from './components/AuthModal';
import { CheckoutModal } from './components/CheckoutModal';
import { CityModal } from './components/CityModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { MobileBottomNav } from './components/MobileBottomNav';
import { ProductDetailModal } from './components/ProductDetailModal';
import { StorefrontHome } from './components/StorefrontHome';
import { UserPanel } from './components/UserPanel';
import {
  DEFAULT_USER_PROFILE,
  INITIAL_ADDRESSES,
  INITIAL_COMPARE_IDS,
  INITIAL_ORDERS,
  INITIAL_QUESTIONS,
  INITIAL_REVIEWS,
  INITIAL_TICKETS,
  INITIAL_WALLET_TX,
  INITIAL_WISHLIST_IDS,
  PRODUCTS,
} from './data/catalog';
import type {
  Address,
  AppView,
  Article,
  CartItem,
  Order,
  PanelTab,
  Product,
  QuestionItem,
  ReviewItem,
  SupportTicket,
  UserProfile,
  WalletTransaction,
} from './types/store';

function loadStorage<T>(
  key: string,
  fallback: T,
  isValid?: (value: unknown) => value is T
): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed: unknown = JSON.parse(raw);
    if (isValid) {
      return isValid(parsed) ? parsed : fallback;
    }
    return parsed as T;
  } catch {
    return fallback;
  }
}

const isString = (v: unknown): v is string => typeof v === 'string' && v.trim().length > 0;
const isArray = <T,>(v: unknown): v is T[] => Array.isArray(v);
const isFiniteNumber = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);
const isCartArray = (v: unknown): v is CartItem[] =>
  Array.isArray(v) &&
  v.every(
    (item) =>
      typeof item === 'object' &&
      item !== null &&
      typeof (item as CartItem).productId === 'string' &&
      typeof (item as CartItem).name === 'string' &&
      isFiniteNumber((item as CartItem).price) &&
      isFiniteNumber((item as CartItem).qty)
  );
const isUserProfileOrNull = (v: unknown): v is UserProfile | null => {
  if (v === null) return true;
  if (typeof v !== 'object') return false;
  const obj = v as Record<string, unknown>;
  return typeof obj.phone === 'string' && typeof obj.name === 'string';
};

function saveStorage<T>(key: string, value: T) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage quota failures
  }
}

export default function App() {
  const [view, setView] = useState<AppView>('home');
  const [panelTab, setPanelTab] = useState<PanelTab>('dashboard');
  const [selectedBrand, setSelectedBrand] = useState<string>('All');
  const [city, setCity] = useState<string>(() =>
    loadStorage('amir_mobile_city', 'تهران', isString)
  );

  const [user, setUser] = useState<UserProfile | null>(() =>
    loadStorage<UserProfile | null>('amir_mobile_user', null, isUserProfileOrNull)
  );
  const [cart, setCart] = useState<CartItem[]>(() =>
    loadStorage<CartItem[]>('amir_mobile_cart', [], isCartArray)
  );
  const [discountRate, setDiscountRate] = useState<number>(0);

  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    loadStorage<string[]>('amir_mobile_wishlist', INITIAL_WISHLIST_IDS, isArray<string>)
  );
  const [compareIds, setCompareIds] = useState<string[]>(() =>
    loadStorage<string[]>('amir_mobile_compare', INITIAL_COMPARE_IDS, isArray<string>)
  );
  const [orders, setOrders] = useState<Order[]>(() =>
    loadStorage<Order[]>('amir_mobile_orders', INITIAL_ORDERS, isArray<Order>)
  );
  const [addresses, setAddresses] = useState<Address[]>(() =>
    loadStorage<Address[]>('amir_mobile_addresses', INITIAL_ADDRESSES, isArray<Address>)
  );
  const [reviews, setReviews] = useState<ReviewItem[]>(() =>
    loadStorage<ReviewItem[]>('amir_mobile_reviews', INITIAL_REVIEWS, isArray<ReviewItem>)
  );
  const [questions, setQuestions] = useState<QuestionItem[]>(() =>
    loadStorage<QuestionItem[]>('amir_mobile_questions', INITIAL_QUESTIONS, isArray<QuestionItem>)
  );
  const [walletBalance, setWalletBalance] = useState<number>(() =>
    loadStorage<number>('amir_mobile_wallet', 12500000, isFiniteNumber)
  );
  const [walletTx, setWalletTx] = useState<WalletTransaction[]>(() =>
    loadStorage<WalletTransaction[]>(
      'amir_mobile_wallet_tx',
      INITIAL_WALLET_TX,
      isArray<WalletTransaction>
    )
  );
  const [tickets, setTickets] = useState<SupportTicket[]>(() =>
    loadStorage<SupportTicket[]>('amir_mobile_tickets', INITIAL_TICKETS, isArray<SupportTicket>)
  );

  // Modals & Drawers
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [cityModalOpen, setCityModalOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);

  // Toast
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMsg(null), 2600);
  }, []);

  // Sync to localStorage
  useEffect(() => saveStorage('amir_mobile_city', city), [city]);
  useEffect(() => {
    try {
      if (user) localStorage.setItem('amir_mobile_user', JSON.stringify(user));
      else localStorage.removeItem('amir_mobile_user');
    } catch {
      // ignore
    }
  }, [user]);
  useEffect(() => saveStorage('amir_mobile_cart', cart), [cart]);
  useEffect(() => saveStorage('amir_mobile_wishlist', wishlistIds), [wishlistIds]);
  useEffect(() => saveStorage('amir_mobile_compare', compareIds), [compareIds]);
  useEffect(() => saveStorage('amir_mobile_orders', orders), [orders]);
  useEffect(() => saveStorage('amir_mobile_addresses', addresses), [addresses]);
  useEffect(() => saveStorage('amir_mobile_reviews', reviews), [reviews]);
  useEffect(() => saveStorage('amir_mobile_questions', questions), [questions]);
  useEffect(() => saveStorage('amir_mobile_wallet', walletBalance), [walletBalance]);
  useEffect(() => saveStorage('amir_mobile_wallet_tx', walletTx), [walletTx]);
  useEffect(() => saveStorage('amir_mobile_tickets', tickets), [tickets]);

  function handleNavigateView(targetView: AppView, anchorId?: string) {
    setView(targetView);
    if (targetView === 'home') {
      window.setTimeout(() => {
        if (anchorId && anchorId !== 'top') {
          const el = document.getElementById(anchorId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            return;
          }
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function handleOpenPanelTab(tab: PanelTab) {
    setPanelTab(tab);
    setView('panel');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleAddToCart(product: Product, color?: string) {
    setCart((prev) => {
      const existing = prev.find((i) => i.productId === product.id);
      if (existing) {
        return prev.map((i) =>
          i.productId === product.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          name: product.shortName,
          price: product.price,
          qty: 1,
          image: product.image,
          color,
        },
      ];
    });
    showToast(`${product.shortName} به سبد خرید اضافه شد`);
  }

  function handleUpdateCartQty(productId: string, delta: number) {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  }

  function handleRemoveCartItem(productId: string) {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
  }

  function handleClearCart() {
    setCart([]);
    setDiscountRate(0);
    showToast('سبد خرید خالی شد');
  }

  function handleApplyCoupon(code: string): boolean {
    const cleaned = code.trim().toUpperCase();
    if (cleaned === 'AMIR10') {
      setDiscountRate(0.1);
      showToast('کد تخفیف ۱۰٪ با موفقیت اعمال شد');
      return true;
    }
    if (!cleaned) {
      showToast('لطفاً کد تخفیف را وارد کنید');
      return false;
    }
    setDiscountRate(0);
    showToast('کد تخفیف معتبر نیست');
    return false;
  }

  function handleToggleWishlist(productId: string) {
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast('از لیست علاقه‌مندی‌ها حذف شد');
        return prev.filter((id) => id !== productId);
      }
      showToast('به لیست علاقه‌مندی‌ها اضافه شد');
      return [...prev, productId];
    });
  }

  function handleToggleCompare(productId: string) {
    setCompareIds((prev) => {
      if (prev.includes(productId)) {
        if (prev.length === 1) {
          showToast('حداقل یک گوشی باید در جدول مقایسه باقی بماند');
          return prev;
        }
        return prev.filter((id) => id !== productId);
      }
      if (prev.length >= 4) {
        showToast('حداکثر ۴ گوشی را می‌توان همزمان مقایسه کرد');
        return prev;
      }
      showToast('محصول به جدول مقایسه اضافه شد');
      return [...prev, productId];
    });
  }

  function handleLogin(phone: string) {
    setUser({
      ...DEFAULT_USER_PROFILE,
      phone,
    });
    showToast('خوش آمدید! ورود با موفقیت انجام شد');
  }

  function handleLogout() {
    setUser(null);
    showToast('از حساب کاربری خارج شدید');
  }

  function handleUpdateProfile(updated: UserProfile) {
    setUser(updated);
    showToast('اطلاعات پروفایل با موفقیت به‌روزرسانی شد');
  }

  function handleConfirmOrder(payload: {
    addressText: string;
    paymentMethod: 'online' | 'wallet';
  }) {
    const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    const total = Math.round(subtotal * (1 - discountRate));
    const firstItem = cart[0];
    const orderId = `AM-${Math.floor(410000 + Math.random() * 89000)}`;
    const newOrder: Order = {
      id: orderId,
      date: '۲۸ آذر ۱۴۰۵',
      status: 'shipped',
      statusLabel: 'در حال آماده‌سازی و ارسال',
      title:
        cart.length === 1
          ? `${firstItem.name}${firstItem.color ? ` — ${firstItem.color}` : ''}`
          : `${firstItem.name} و ${cart.length - 1} کالای دیگر`,
      subtitle: `ارسال به: ${payload.addressText.slice(0, 48)} | ${
        payload.paymentMethod === 'wallet' ? 'پرداخت با کیف پول' : 'پرداخت اینترنتی'
      }`,
      total,
      image: firstItem.image || PRODUCTS[0].image,
      step: 2,
    };

    if (payload.paymentMethod === 'wallet') {
      setWalletBalance((prev) => Math.max(0, prev - total));
      setWalletTx((prev) => [
        {
          id: `TX-${Math.floor(1000 + Math.random() * 8999)}`,
          title: `پرداخت سفارش ${orderId}`,
          date: '۲۸ آذر ۱۴۰۵',
          amount: total,
          type: 'debit',
        },
        ...prev,
      ]);
    }

    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    setDiscountRate(0);
    showToast(`سفارش ${orderId} با موفقیت ثبت شد`);
    if (user) {
      setPanelTab('orders');
      setView('panel');
    }
  }

  function handlePayPendingOrder(orderId: string) {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? {
              ...o,
              status: 'shipped',
              statusLabel: 'ارسال‌شده (در مسیر تحویل)',
              subtitle: 'پرداخت اینترنتی تایید شد | در حال آماده‌سازی',
              step: 2,
            }
          : o
      )
    );
    showToast(`پرداخت سفارش ${orderId} با موفقیت انجام شد`);
  }

  function handleAddAddress(addr: Omit<Address, 'id'>) {
    setAddresses((prev) => [...prev, { ...addr, id: `addr-${Date.now()}` }]);
    showToast('آدرس جدید ثبت شد');
  }

  function handleRemoveAddress(id: string) {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
    showToast('آدرس حذف شد');
  }

  function handleTopUpWallet(amount: number) {
    setWalletBalance((prev) => prev + amount);
    setWalletTx((prev) => [
      {
        id: `TX-${Math.floor(1000 + Math.random() * 8999)}`,
        title: 'افزایش اعتبار آنلاین کیف پول',
        date: '۲۸ آذر ۱۴۰۵',
        amount,
        type: 'credit',
      },
      ...prev,
    ]);
    showToast('کیف پول شما شارژ شد');
  }

  function handleAddReview(productName: string, text: string) {
    setReviews((prev) => [
      {
        id: `rev-${Date.now()}`,
        productName,
        status: 'pending',
        rating: 5,
        text,
        date: '۲۸ آذر ۱۴۰۵',
      },
      ...prev,
    ]);
    showToast('نظر شما ثبت شد و پس از بررسی منتشر می‌شود');
  }

  function handleAddQuestion(question: string) {
    setQuestions((prev) => [
      {
        id: `q-${Date.now()}`,
        question,
        date: '۲۸ آذر ۱۴۰۵',
      },
      ...prev,
    ]);
    showToast('پرسش شما برای کارشناسان ارسال شد');
  }

  function handleAddTicket(subject: string, body: string) {
    const id = `TK-${Math.floor(1000 + Math.random() * 8999)}`;
    setTickets((prev) => [
      {
        id,
        subject,
        body,
        date: '۲۸ آذر ۱۴۰۵',
        status: 'open',
      },
      ...prev,
    ]);
    showToast('تیکت پشتیبانی ثبت شد');
  }

  return (
    <div className="min-h-screen flex flex-col bg-light-background text-light-on-surface">
      <Header
        view={view}
        onNavigateView={handleNavigateView}
        onOpenPanelTab={handleOpenPanelTab}
        user={user}
        onOpenAuthModal={() => setAuthModalOpen(true)}
        cart={cart}
        cartOpen={cartOpen}
        setCartOpen={setCartOpen}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        onUpdateCartQty={handleUpdateCartQty}
        onRemoveCartItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
        discountRate={discountRate}
        onApplyCoupon={handleApplyCoupon}
        onOpenCheckout={() => setCheckoutOpen(true)}
        wishlistCount={wishlistIds.length}
        products={PRODUCTS}
        onSelectProduct={setActiveProduct}
        selectedBrand={selectedBrand}
        onSelectBrand={setSelectedBrand}
        city={city}
        onOpenCityModal={() => setCityModalOpen(true)}
        onToast={showToast}
      />

      {view === 'home' ? (
        <StorefrontHome
          products={PRODUCTS}
          selectedBrand={selectedBrand}
          onSelectBrand={setSelectedBrand}
          onAddToCart={handleAddToCart}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          compareIds={compareIds}
          onToggleCompare={handleToggleCompare}
          onSelectProduct={setActiveProduct}
          onSelectArticle={setActiveArticle}
        />
      ) : (
        <UserPanel
          user={user}
          onLogin={handleLogin}
          onLogout={handleLogout}
          activeTab={panelTab}
          onTabChange={setPanelTab}
          onUpdateProfile={handleUpdateProfile}
          orders={orders}
          onPayPendingOrder={handlePayPendingOrder}
          addresses={addresses}
          onAddAddress={handleAddAddress}
          onRemoveAddress={handleRemoveAddress}
          products={PRODUCTS}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          compareIds={compareIds}
          onAddToCart={handleAddToCart}
          reviews={reviews}
          onAddReview={handleAddReview}
          questions={questions}
          onAddQuestion={handleAddQuestion}
          walletBalance={walletBalance}
          walletTx={walletTx}
          onTopUpWallet={handleTopUpWallet}
          tickets={tickets}
          onAddTicket={handleAddTicket}
          onToast={showToast}
        />
      )}

      <Footer
        view={view}
        onNavigateView={handleNavigateView}
        onOpenPanelTab={handleOpenPanelTab}
      />

      <MobileBottomNav
        view={view}
        panelTab={panelTab}
        cartCount={cart.reduce((sum, i) => sum + i.qty, 0)}
        wishlistCount={wishlistIds.length}
        onGoHome={() => handleNavigateView('home', 'top')}
        onOpenCategories={() => setMobileMenuOpen(true)}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => handleOpenPanelTab('wishlist')}
        onOpenAccount={() => {
          if (user) {
            handleOpenPanelTab('dashboard');
          } else {
            handleNavigateView('panel');
          }
        }}
      />

      {/* Modals */}
      <AuthModal
        open={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onAuthenticated={handleLogin}
        onToast={showToast}
      />
      <CityModal
        open={cityModalOpen}
        selectedCity={city}
        onSelectCity={(c) => {
          setCity(c);
          showToast(`شهر تحویل به ${c} تغییر یافت`);
        }}
        onClose={() => setCityModalOpen(false)}
      />
      <ProductDetailModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToCart={handleAddToCart}
        isWished={activeProduct ? wishlistIds.includes(activeProduct.id) : false}
        onToggleWishlist={handleToggleWishlist}
        isCompared={activeProduct ? compareIds.includes(activeProduct.id) : false}
        onToggleCompare={handleToggleCompare}
      />
      <ArticleModal article={activeArticle} onClose={() => setActiveArticle(null)} />
      <CheckoutModal
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        cart={cart}
        discountRate={discountRate}
        walletBalance={walletBalance}
        addresses={addresses}
        user={user}
        city={city}
        onConfirmOrder={handleConfirmOrder}
      />

      {/* Toast Notification */}
      {toastMsg && (
        <div
          role="status"
          className="fixed bottom-20 lg:bottom-6 left-4 right-4 lg:right-auto lg:left-6 z-50 bg-navy text-light-inverse-on-surface px-4 sm:px-5 py-3 rounded-md flex items-center gap-2.5 shadow-xl"
        >
          <CheckCircle2 className="w-5 h-5 text-light-inverse-primary shrink-0" />
          <span className="text-xs sm:text-sm font-semibold">{toastMsg}</span>
        </div>
      )}
    </div>
  );
}
