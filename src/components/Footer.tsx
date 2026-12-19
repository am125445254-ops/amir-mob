import { Award, ShieldCheck, Smartphone } from 'lucide-react';
import type { AppView, PanelTab } from '../types/store';

interface FooterProps {
  view: AppView;
  onNavigateView: (view: AppView, anchorId?: string) => void;
  onOpenPanelTab: (tab: PanelTab) => void;
}

export function Footer({ view, onNavigateView, onOpenPanelTab }: FooterProps) {
  if (view === 'panel') {
    return (
      <footer className="bg-light-surface-container-lowest border-t border-light-outline-variant mt-10 pb-20 lg:pb-0">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-6 flex flex-wrap items-center justify-between gap-2 text-xs text-light-on-surface-variant">
          <span>تمامی حقوق مادی و معنوی این وب‌سایت متعلق به فروشگاه تخصصی AMIR MOBILE | امیر موبایل است.</span>
          <span className="font-mono text-xs">AMIR MOBILE</span>
        </div>
      </footer>
    );
  }

  return (
    <footer className="bg-light-surface-container-lowest border-t border-light-outline-variant mt-10 pb-20 lg:pb-0">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-light-outline-variant">
          <div className="md:col-span-4 flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-md bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
                <Smartphone className="w-5 h-5" />
              </div>
              <span className="font-headline text-lg font-bold text-light-primary">
                AMIR MOBILE | امیر موبایل
              </span>
            </div>
            <p className="text-xs leading-relaxed text-light-on-surface-variant">
              فروشگاه تخصصی گوشی‌های هوشمند با تضمین اصالت کالا، رجیستری قانونی همتا، گارانتی معتبر شرکتی و ارسال سریع به سراسر ایران.
            </p>
            <p className="text-xs text-navy">
              تلفن پشتیبانی: ۰۲۱-۸۸۰۰۴۵۰۰ | ایمیل: support@amirmobile.ir
            </p>
          </div>

          <div className="md:col-span-2 flex flex-col gap-2">
            <h4 className="text-sm font-semibold text-navy mb-1">با امیر موبایل</h4>
            <button
              type="button"
              onClick={() => onNavigateView('home', 'top')}
              className="text-right text-xs text-light-on-surface-variant hover:text-light-primary"
            >
              درباره ما
            </button>
            <button
              type="button"
              onClick={() => onOpenPanelTab('tickets')}
              className="text-right text-xs text-light-on-surface-variant hover:text-light-primary"
            >
              تماس با ما
            </button>
            <button
              type="button"
              onClick={() => onNavigateView('home', 'top')}
              className="text-right text-xs text-light-on-surface-variant hover:text-light-primary"
            >
              قوانین و مقررات
            </button>
            <button
              type="button"
              onClick={() => onNavigateView('home', 'articles')}
              className="text-right text-xs text-light-on-surface-variant hover:text-light-primary"
            >
              مجله و نقد و بررسی
            </button>
          </div>

          <div className="md:col-span-3 flex flex-col gap-2">
            <h4 className="text-sm font-semibold text-navy mb-1">خدمات مشتریان</h4>
            <button
              type="button"
              onClick={() => onNavigateView('home', 'top')}
              className="text-right text-xs text-light-on-surface-variant hover:text-light-primary"
            >
              شرایط بازگشت کالا (۷ روزه)
            </button>
            <button
              type="button"
              onClick={() => onNavigateView('home', 'articles')}
              className="text-right text-xs text-light-on-surface-variant hover:text-light-primary"
            >
              راهنمای خرید و رجیستری
            </button>
            <button
              type="button"
              onClick={() => onOpenPanelTab('questions')}
              className="text-right text-xs text-light-on-surface-variant hover:text-light-primary"
            >
              سوالات متداول
            </button>
            <button
              type="button"
              onClick={() => onOpenPanelTab('orders')}
              className="text-right text-xs text-light-on-surface-variant hover:text-light-primary"
            >
              پیگیری سفارش
            </button>
          </div>

          <div className="md:col-span-3 flex flex-col gap-3">
            <h4 className="text-sm font-semibold text-navy">نمادهای اعتماد و شبکه‌ها</h4>
            <div className="flex items-center gap-2.5">
              <div className="w-20 h-20 rounded-md border border-light-outline-variant bg-light-surface-container-low flex flex-col items-center justify-center p-2 text-center gap-1">
                <ShieldCheck className="w-6 h-6 text-light-primary" />
                <span className="text-[11px] font-medium text-navy">نماد اعتماد</span>
              </div>
              <div className="w-20 h-20 rounded-md border border-light-outline-variant bg-light-surface-container-low flex flex-col items-center justify-center p-2 text-center gap-1">
                <Award className="w-6 h-6 text-light-primary" />
                <span className="text-[11px] font-medium text-navy">ساماندهی</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-light-on-surface-variant">
          <span>تمامی حقوق مادی و معنوی این وب‌سایت متعلق به فروشگاه تخصصی AMIR MOBILE | امیر موبایل است.</span>
          <span className="font-mono text-xs">AMIR MOBILE</span>
        </div>
      </div>
    </footer>
  );
}
