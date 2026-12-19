import '@fontsource/vazirmatn/400.css';
import '@fontsource/vazirmatn/500.css';
import '@fontsource/vazirmatn/600.css';
import '@fontsource/vazirmatn/700.css';
import '@fontsource/vazirmatn/800.css';
import { Component, type ErrorInfo, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

interface ErrorBoundaryState {
  hasError: boolean;
}

class AppErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Handled gracefully by fallback UI
  }

  handleReset = () => {
    try {
      Object.keys(localStorage)
        .filter((k) => k.startsWith('amir_mobile_'))
        .forEach((k) => localStorage.removeItem(k));
    } catch {
      // ignore storage errors
    }
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          dir="rtl"
          className="min-h-screen flex items-center justify-center bg-light-background px-4 text-center"
        >
          <div className="max-w-md w-full bg-light-surface border border-light-outline-variant rounded-xl p-6 shadow-sm space-y-4">
            <h1 className="text-lg font-bold text-light-on-surface">
              خطایی در نمایش صفحه رخ داد
            </h1>
            <p className="text-sm text-light-on-surface-variant leading-relaxed">
              ممکن است اطلاعات ذخیره‌شده مرورگر قدیمی یا ناسازگار باشد. با دکمه زیر می‌توانید
              صفحه را مجدداً بارگذاری کنید.
            </p>
            <button
              type="button"
              onClick={this.handleReset}
              className="w-full py-2.5 px-4 rounded-lg bg-light-primary text-light-on-primary text-sm font-semibold hover:bg-light-primary-container transition-colors"
            >
              پاک‌سازی حافظه موقت و بارگذاری مجدد
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

const rootElement = document.getElementById('root');
if (rootElement) {
  createRoot(rootElement).render(
    <AppErrorBoundary>
      <App />
    </AppErrorBoundary>
  );
}
