import { MapPin, X } from 'lucide-react';
import { CITIES } from '../data/catalog';

interface CityModalProps {
  open: boolean;
  selectedCity: string;
  onSelectCity: (city: string) => void;
  onClose: () => void;
}

export function CityModal({ open, selectedCity, onSelectCity, onClose }: CityModalProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="city-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-navy/50 backdrop-blur-[2px] flex items-end sm:items-center justify-center sm:p-4"
    >
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-t-2xl sm:rounded-md p-5 sm:p-6 pb-safe max-w-md w-full flex flex-col gap-4 shadow-2xl max-h-[85vh] overflow-y-auto">
        <div className="sm:hidden w-10 h-1 rounded-full bg-light-outline-variant mx-auto -mt-1" />
        <div className="flex items-center justify-between pb-3 border-b border-light-outline-variant">
          <h2 id="city-modal-title" className="text-base font-bold text-navy flex items-center gap-2">
            <MapPin className="w-5 h-5 text-light-primary" />
            انتخاب شهر تحویل سفارش
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن"
            className="w-8 h-8 rounded-full hover:bg-light-surface-container flex items-center justify-center text-light-on-surface-variant"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs text-light-on-surface-variant">
          با انتخاب شهر خود، زمان تحویل اکسپرس و هزینه ارسال دقیق‌تر نمایش داده می‌شود.
        </p>

        <div className="grid grid-cols-2 gap-2">
          {CITIES.map((city) => {
            const active = city === selectedCity;
            return (
              <button
                key={city}
                type="button"
                onClick={() => {
                  onSelectCity(city);
                  onClose();
                }}
                className={`py-2.5 px-3 rounded border text-sm font-medium transition-colors ${
                  active
                    ? 'border-light-primary bg-light-secondary-container text-light-primary font-semibold'
                    : 'border-light-outline-variant bg-light-surface-container-low text-navy hover:border-light-primary'
                }`}
              >
                {city}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
