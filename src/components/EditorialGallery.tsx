import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Maximize2, X, Sparkles } from 'lucide-react';
import { GalleryItemConfig, weddingConfig } from '../data/weddingConfig';
import { EditorialCard } from './cards/RoyalCardSystem';
import { GoldDivider } from './RoyalOrnaments';

export const EditorialGallery: React.FC = () => {
  const [selected, setSelected] = useState<GalleryItemConfig | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected]);

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="gallery" aria-label="معرض الصور والذكريات" className="mx-auto w-full max-w-5xl px-4 py-14">
      <div className="mb-10 text-center">
        <p className="font-tajawal text-xs font-semibold tracking-[0.22em] text-antiqueGold">
          MEMORIES &amp; MOMENTS
        </p>
        <h2 className="mt-2 font-amiri text-3xl font-bold text-ivory sm:text-4xl">
          معرض الصور والذكريات
        </h2>
        <GoldDivider className="mt-4" />
      </div>

      {/* Asymmetric Luxury Editorial Grid (12-column) */}
      <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-12">
        {weddingConfig.gallery.map((item, idx) => {
          const isFeature = idx === 0;
          const colClass = isFeature
            ? 'md:col-span-7'
            : idx === 1
              ? 'md:col-span-5 md:mt-10'
              : 'md:col-span-5 md:col-start-8 md:-mt-4';

          const aspectClass = isFeature
            ? 'aspect-[4/5]'
            : item.aspect === 'wide'
              ? 'aspect-[16/11]'
              : 'aspect-square';

          const hasFailed = Boolean(failedImages[item.id]);

          return (
            <div key={item.id} className={colClass}>
              <EditorialCard
                onClick={() => setSelected(item)}
                ariaLabel={`عرض ${item.titleAr} بالحجم الكامل`}
              >
                <div className={`relative w-full overflow-hidden rounded-lg bg-[#211314] ${aspectClass}`}>
                  {!hasFailed ? (
                    <img
                      src={item.imageUrl}
                      alt={item.titleAr}
                      loading="lazy"
                      onError={() => markImageFailed(item.id)}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-burgundy via-[#331115] to-elegantBlack p-6 text-center text-ivory">
                      <Sparkles className="h-7 w-7 text-antiqueGold/80" />
                      <span dir="ltr" className="mt-3 font-amiri text-2xl font-bold text-antiqueGold">
                        {weddingConfig.monogram}
                      </span>
                      <span className="mt-2 font-tajawal text-xs text-ivory/75">
                        أضف الصورة في {item.imageUrl}
                      </span>
                    </div>
                  )}

                  <span className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-antiqueGold/50 bg-elegantBlack/65 text-antiqueGold opacity-85 backdrop-blur-sm transition group-hover:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5" />
                  </span>
                </div>

                <figcaption className="flex items-baseline justify-between px-1 pb-1 pt-3.5">
                  <span className="font-amiri text-xl font-bold text-burgundy">
                    {item.titleAr}
                  </span>
                  <span dir="ltr" className="font-amiri text-xs tracking-widest text-royalGold">
                    {item.subtitleEn}
                  </span>
                </figcaption>
              </EditorialCard>
            </div>
          );
        })}
      </div>

      {/* Full-Size Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            key="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selected.titleAr}
            className="fixed inset-0 z-50 flex items-center justify-center bg-elegantBlack/92 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-antiqueGold/60 bg-ivory p-3 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="إغلاق الصورة"
                className="absolute left-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-antiqueGold/60 bg-elegantBlack/80 text-ivory transition hover:bg-burgundy"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="max-h-[76vh] w-full overflow-hidden rounded-xl bg-elegantBlack">
                {!failedImages[selected.id] ? (
                  <img
                    src={selected.imageUrl}
                    alt={selected.titleAr}
                    className="max-h-[76vh] w-full object-contain"
                  />
                ) : (
                  <div className="flex h-80 flex-col items-center justify-center bg-gradient-to-br from-burgundy to-elegantBlack p-8 text-center text-ivory">
                    <span dir="ltr" className="font-amiri text-4xl font-bold text-antiqueGold">
                      {weddingConfig.monogram}
                    </span>
                    <p className="mt-3 font-cairo text-sm text-ivory/80">
                      لم يتم إضافة ملف الصورة ({selected.imageUrl}) بعد.
                    </p>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between px-2 pb-1 pt-3 text-elegantBlack">
                <span className="font-amiri text-2xl font-bold text-burgundy">
                  {selected.titleAr}
                </span>
                <span dir="ltr" className="font-amiri text-sm tracking-widest text-royalGold">
                  {selected.subtitleEn}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
