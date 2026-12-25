import React, { useEffect, useRef, useState } from 'react';
import { Send, CheckCircle2, AlertCircle, BookHeart } from 'lucide-react';
import {
  fetchGuestbookMessages,
  GuestbookMessage,
  isBackendConfigured,
  sanitizeInput,
  submitGuestbookMessage,
} from '../services/weddingApi';
import { CornerRoseOrnament, GoldDivider } from './RoyalOrnaments';

const MAX_NAME_LEN = 60;
const MAX_MSG_LEN = 400;
const RATE_LIMIT_MS = 15000;

export const GuestbookSection: React.FC = () => {
  const [guestName, setGuestName] = useState('');
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<GuestbookMessage[]>([]);
  const [loadingList, setLoadingList] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const lastSubmitRef = useRef<number>(0);
  const backendReady = isBackendConfigured();

  useEffect(() => {
    if (!backendReady) return;
    let active = true;
    setLoadingList(true);
    fetchGuestbookMessages().then((res) => {
      if (!active) return;
      setLoadingList(false);
      if (res.ok && res.data) {
        setMessages(res.data);
      }
    });
    return () => {
      active = false;
    };
  }, [backendReady]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    const cleanName = sanitizeInput(guestName);
    const cleanMsg = sanitizeInput(message);

    if (cleanName.length < 2) {
      setError('يرجى كتابة اسم الضيف (حرفين على الأقل).');
      return;
    }
    if (cleanName.length > MAX_NAME_LEN) {
      setError(`الاسم يجب ألا يتجاوز ${MAX_NAME_LEN} حرفاً.`);
      return;
    }
    if (cleanMsg.length < 5) {
      setError('يرجى كتابة رسالة تهنئة لا تقل عن 5 أحرف.');
      return;
    }
    if (cleanMsg.length > MAX_MSG_LEN) {
      setError(`الرسالة يجب ألا تتجاوز ${MAX_MSG_LEN} حرفاً.`);
      return;
    }

    const now = Date.now();
    if (now - lastSubmitRef.current < RATE_LIMIT_MS) {
      setError('يرجى الانتظار بضع ثوانٍ قبل إرسال تهنئة أخرى.');
      return;
    }

    setSubmitting(true);
    const res = await submitGuestbookMessage(cleanName, cleanMsg);
    setSubmitting(false);

    if (!res.ok) {
      setError(res.error || 'تعذر حفظ التهنئة حالياً.');
      return;
    }

    lastSubmitRef.current = now;
    if (res.data) {
      setMessages((prev) => [res.data!, ...prev]);
    }
    setGuestName('');
    setMessage('');
    setSuccess('تم حفظ تهنئتك بنجاح، شكراً لمشاركتنا فرحتنا!');
  };

  return (
    <section id="guestbook" aria-label="دفتر رسائل التهنئة" className="mx-auto w-full max-w-3xl px-4 py-12">
      <div className="royal-ivory-card relative overflow-hidden rounded-3xl px-6 py-10 text-elegantBlack sm:px-10 sm:py-12">
        <CornerRoseOrnament className="absolute right-1 top-1 h-20 w-20" />
        <CornerRoseOrnament className="absolute left-1 top-1 h-20 w-20 -scale-x-100" />

        <div className="text-center">
          <BookHeart className="mx-auto h-7 w-7 text-burgundy" />
          <h2 className="mt-2 font-amiri text-3xl font-bold text-burgundy sm:text-4xl">
            دفتر رسائل التهنئة
          </h2>
          <p className="mt-1 font-cairo text-sm text-elegantBlack/75">
            اترك كلمة طيبة وذكرى جميلة للعروسين
          </p>
          <GoldDivider className="my-5" />
        </div>

        {!backendReady && (
          <div className="mb-6 flex items-start gap-2.5 rounded-2xl border border-royalGold/50 bg-royalGold/10 p-4 text-right font-tajawal text-xs text-elegantBlack/85">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-burgundy" />
            <span>
              واجهة دفتر التهاني جاهزة ومتصلة بـ API، وتحتاج فقط لضبط متغير البيئة{' '}
              <code className="font-semibold text-burgundy">VITE_API_BASE_URL</code> لربط الخادم
              وحفظ الرسائل بشكل فعلي ودائم.
            </span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 text-right" noValidate>
          <div>
            <label htmlFor="gb-name" className="mb-1.5 block font-cairo text-sm font-semibold text-burgundy">
              اسم الضيف
            </label>
            <input
              id="gb-name"
              type="text"
              maxLength={MAX_NAME_LEN}
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder="اكتب اسمك الكريم"
              className="w-full rounded-xl border border-royalGold/45 bg-white/85 px-4 py-3 font-cairo text-sm text-elegantBlack outline-none transition focus:border-burgundy focus:ring-2 focus:ring-royalGold/30"
              required
            />
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label htmlFor="gb-msg" className="font-cairo text-sm font-semibold text-burgundy">
                رسالة التهنئة
              </label>
              <span className="font-tajawal text-xs text-elegantBlack/55">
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
              className="w-full resize-none rounded-xl border border-royalGold/45 bg-white/85 px-4 py-3 font-cairo text-sm text-elegantBlack outline-none transition focus:border-burgundy focus:ring-2 focus:ring-royalGold/30"
              required
            />
          </div>

          {error && (
            <div role="alert" className="flex items-center gap-2 rounded-xl bg-deepRed/10 px-4 py-3 font-cairo text-xs font-semibold text-deepRed">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div role="status" className="flex items-center gap-2 rounded-xl bg-emerald-900/10 px-4 py-3 font-cairo text-xs font-semibold text-emerald-900">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{success}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-burgundy px-6 py-3.5 font-cairo text-sm font-bold text-ivory shadow-md transition hover:bg-deepRed disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Send className="h-4 w-4" />
            <span>{submitting ? 'جاري إرسال التهنئة...' : 'أرسل تهنئتك للعروسين'}</span>
          </button>
        </form>

        {/* Published Messages */}
        {backendReady && (
          <div className="mt-8 border-t border-royalGold/30 pt-6">
            <h3 className="mb-4 text-right font-amiri text-xl font-bold text-burgundy">
              أحدث التهاني
            </h3>
            {loadingList ? (
              <p className="text-center font-cairo text-xs text-elegantBlack/65">
                جاري تحميل رسائل التهنئة...
              </p>
            ) : messages.length === 0 ? (
              <p className="text-center font-cairo text-xs text-elegantBlack/65">
                كن أول من يكتب تهنئة للعروسين.
              </p>
            ) : (
              <div className="space-y-3">
                {messages.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-2xl border border-royalGold/35 bg-white/80 p-4 text-right shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-amiri text-lg font-bold text-burgundy">
                        {item.guestName}
                      </span>
                      <span className="font-tajawal text-[11px] text-elegantBlack/55">
                        {new Date(item.createdAt).toLocaleDateString('ar-EG')}
                      </span>
                    </div>
                    <p className="mt-1.5 font-cairo text-sm leading-relaxed text-elegantBlack/90">
                      {item.message}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
