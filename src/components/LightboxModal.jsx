import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function LightboxModal({ items, currentIndex, onClose, onChangeIndex }) {
  useEffect(() => {
    if (currentIndex === null || !items.length) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((currentIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onChangeIndex((currentIndex - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [currentIndex, items.length, onClose, onChangeIndex]);

  if (currentIndex === null || !items[currentIndex]) return null;
  const currentItem = items[currentIndex];

  return (
    <div
      className="fixed inset-0 z-50 bg-emerald-950/90 backdrop-blur-md flex items-center justify-center p-4 no-print"
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-amber-300/50"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Tutup"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-emerald-950/80 hover:bg-emerald-900 text-white p-2.5 rounded-full transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="relative bg-slate-950 flex items-center justify-center max-h-[72vh] overflow-hidden">
          <img
            src={currentItem.foto}
            alt={currentItem.judul}
            className="max-h-[72vh] w-auto object-contain"
          />
          {items.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Foto Sebelumnya"
                onClick={() => onChangeIndex((currentIndex - 1 + items.length) % items.length)}
                className="absolute left-3 top-1/2 -translate-y-1/2 bg-emerald-950/75 hover:bg-emerald-900 text-amber-200 p-2.5 rounded-full transition"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                aria-label="Foto Berikutnya"
                onClick={() => onChangeIndex((currentIndex + 1) % items.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-emerald-950/75 hover:bg-emerald-900 text-amber-200 p-2.5 rounded-full transition"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}
        </div>

        <div className="p-5 sm:p-6 flex flex-wrap items-center justify-between gap-2 bg-white">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest bg-amber-100 text-amber-900 px-3 py-1 rounded-full">
              {currentItem.kategori}
            </span>
            <h4 className="font-serif font-bold text-lg text-emerald-950 mt-1">{currentItem.judul}</h4>
          </div>
          <span className="text-xs font-semibold text-slate-500">
            {currentIndex + 1} / {items.length}
          </span>
        </div>
      </div>
    </div>
  );
}
