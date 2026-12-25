import React, { useState } from 'react';
import { Send, Sparkles, AlertCircle, BookHeart } from 'lucide-react';
import { sanitizeInput } from '../services/weddingApi';
import { RoyalInteractiveCard } from './cards/RoyalCardSystem';
import { GoldDivider } from './RoyalOrnaments';

const MAX_NAME_LEN = 60;
const MAX_MSG_LEN = 400;

interface SubmittedWish {
  guestName: string;
  message: string;
}

export const GuestbookSection: React.FC = () => {
  const [guestName, setGuestName] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedWish, setSubmittedWish] = useState<SubmittedWish | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const cleanName = sanitizeInput(guestName);
    const cleanMsg = sanitizeInput(message);

    if (cleanName.length < 2) {
      setError('يرجى كتابة اسمك الكريم (حرفين على الأقل).');
      return;
    }
    if (cleanMsg.length < 4) {
      setError('يرجى كتابة تهنئة جميلة للعروسين.');
      return;
    }

    setSubmittedWish({ guestName: cleanName, message: cleanMsg });
    setGuestName('');
    setMessage('');
  };

  return (
    <section id="guestbook" aria-label="دفتر رسائل التهنئة" className="mx-auto w-full max-w-3xl px-4 py-12">
      <RoyalInteractiveCard
        header={
          <>
            <BookHeart className="mx-auto h-7 w-7 text-antiqueGold" />
            <h2 className="mt-2 font-amiri text-3xl font-normal text-ivory sm:text-4xl">
              دفتر رسائل التهنئة
            </h2>
            <p className="mt-1 font-cairo text-xs text-ivory/80 sm:text-sm">
              اترك كلمة طيبة وذكرى جميلة للعروسين
            </p>
          </>
        }
      >
        {submittedWish ? (
          <div className="animate-cinematic relative rounded-2xl border border-antiqueGold/70 bg-gradient-to-b from-antiqueGold/15 via-royalGold/10 to-black/35 px-6 py-9 text-center backdrop-blur-md sm:px-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2 rounded-xl border border-antiqueGold/35"
            />
            <Sparkles className="mx-auto h-7 w-7 text-antiqueGold" />
            <p className="mt-3 font-tajawal text-xs tracking-[0.25em] text-antiqueGold">
              شكراً من القلب
            </p>
            <h3 className="mt-2 font-amiri text-3xl font-normal royal-gold-text sm:text-4xl">
              شكراً لك يا {submittedWish.guestName}
            </h3>
            <GoldDivider className="my-5" />
            <p className="font-amiri text-xl leading-relaxed text-ivory sm:text-2xl">
              « {submittedWish.message} »
            </p>
            <p className="mt-5 font-cairo text-sm text-antiqueGold/95">
              كلماتك الرقيقة أسعدت قلوبنا، ودامت الأفراح في دياركم عامرة بالخير والمسرات
            </p>
            <button
              type="button"
              onClick={() => setSubmittedWish(null)}
              className="mt-6 rounded-full border border-antiqueGold/60 bg-black/30 px-6 py-2 font-tajawal text-xs font-semibold text-antiqueGold transition hover:bg-antiqueGold/15"
            >
              إرسال تهنئة أخرى
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-right" noValidate>
            <div>
              <label htmlFor="gb-name" className="mb-1.5 block font-cairo text-sm font-semibold text-antiqueGold">
                اسم الضيف
              </label>
              <input
                id="gb-name"
                type="text"
                maxLength={MAX_NAME_LEN}
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="اكتب اسمك الكريم"
                className="w-full rounded-xl border border-antiqueGold/45 bg-black/35 px-4 py-3 font-cairo text-sm text-ivory placeholder:text-ivory/45 outline-none transition focus:border-antiqueGold"
                required
              />
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label htmlFor="gb-msg" className="font-cairo text-sm font-semibold text-antiqueGold">
                  رسالة التهنئة
                </label>
                <span className="font-tajawal text-xs text-ivory/60">
                  {message.length}/{MAX_MSG_LEN}
                </span>
              </div>
              <textarea
                id="gb-msg"
                rows={4}
                maxLength={MAX_MSG_LEN}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="اكتب تهنئتك ودعواتك للعروسين..."
                className="w-full resize-none rounded-xl border border-antiqueGold/45 bg-black/35 px-4 py-3 font-cairo text-sm text-ivory placeholder:text-ivory/45 outline-none transition focus:border-antiqueGold"
                required
              />
            </div>

            {error && (
              <div role="alert" className="flex items-center gap-2 rounded-xl border border-antiqueGold/50 bg-black/45 px-4 py-3 font-cairo text-xs font-semibold text-antiqueGold">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-royalGold via-antiqueGold to-royalGold px-6 py-3.5 font-cairo text-sm font-bold text-elegantBlack shadow-royal-gold transition hover:brightness-105"
            >
              <Send className="h-4 w-4" />
              <span>أرسل تهنئتك للعروسين</span>
            </button>
          </form>
        )}
      </RoyalInteractiveCard>
    </section>
  );
};
