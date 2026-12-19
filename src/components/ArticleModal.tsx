import { BookOpen, CheckCircle2, X } from 'lucide-react';
import type { Article } from '../types/store';

interface ArticleModalProps {
  article: Article | null;
  onClose: () => void;
}

export function ArticleModal({ article, onClose }: ArticleModalProps) {
  if (!article) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-navy/50 backdrop-blur-[2px] flex items-end sm:items-center justify-center sm:p-4"
    >
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-t-2xl sm:rounded-lg max-w-2xl w-full p-5 sm:p-8 pb-safe relative shadow-2xl max-h-[90vh] overflow-y-auto flex flex-col gap-4">
        <div className="sm:hidden w-10 h-1 rounded-full bg-light-outline-variant mx-auto -mt-1" />
        <button
          type="button"
          onClick={onClose}
          aria-label="بستن مقاله"
          className="absolute top-4 left-4 w-9 h-9 rounded-full hover:bg-light-surface-container flex items-center justify-center text-light-on-surface-variant"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 text-xs text-light-on-surface-variant pl-10">
          <span className="font-semibold text-light-primary">{article.category}</span>
          <span>·</span>
          <span>{article.date}</span>
          <span>·</span>
          <span className="flex items-center gap-1">
            <BookOpen className="w-3.5 h-3.5" />
            {article.readTime}
          </span>
        </div>

        <h2 id="article-modal-title" className="text-xl sm:text-2xl font-bold text-navy leading-snug">
          {article.title}
        </h2>

        <div className="flex flex-col gap-3 text-sm leading-relaxed text-light-on-surface-variant border-t border-light-outline-variant pt-4">
          {article.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-4 flex flex-col gap-2">
          <h3 className="text-sm font-semibold text-navy">جمع‌بندی و توصیه کارشناسی</h3>
          <ul className="flex flex-col gap-1.5">
            {article.takeaways.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs text-navy leading-relaxed">
                <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
