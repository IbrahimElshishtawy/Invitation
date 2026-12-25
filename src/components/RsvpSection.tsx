import React, { useState } from 'react';
import { CheckCircle2, XCircle, AlertCircle, Users } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';
import { isBackendConfigured, sanitizeInput, submitRsvp } from '../services/weddingApi';
import { GoldDivider } from './RoyalOrnaments';

export const RsvpSection: React.FC = () => {
  const [guestName, setGuestName] = useState('');
  const [guestsCount, setGuestsCount] = useState(1);
  const [attendingHenna, setAttendingHenna] = useState(true);
  const [attendingWedding, setAttendingWedding] = useState(true);
  const [notes, setNotes] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmedSummary, setConfirmedSummary] = useState<{
    status: 'attending' | 'declined';
    events: string[];
  } | null>(null);

  const backendReady = isBackendConfigured();

  const handleRsvp = async (status: 'attending' | 'declined') => {
    setError(null);
    setConfirmedSummary(null);

    const cleanName = sanitizeInput(guestName);
    if (cleanName.length < 2) {
      setError('يرجى إدخال اسم الضيف الكريم.');
      return;
    }

    if (status === 'attending') {
      if (guestsCount < 1 || guestsCount > 15) {
        setError('يرجى تحديد عدد حضور صحيح (بين 1 و 15).');
        return;
      }
      if (!attendingHenna && !attendingWedding) {
        setError('يرجى اختيار مناسبة واحدة على الأقل (الحناء أو الزفاف).');
        return;
      }
    }

    setSubmitting(true);
    const res = await submitRsvp({
      guestName: cleanName,
      guestsCount: status === 'attending' ? guestsCount : 0,
      status,
      attendingHenna: status === 'attending' ? attendingHenna : false,
      attendingWedding: status === 'attending' ? attendingWedding : false,
      notes: sanitizeInput(notes),
    });
    setSubmitting(false);

    if (!res.ok) {
      setError(res.error || 'تعذر حفظ ردك حالياً.');
      return;
    }

    const chosenEvents: string[] = [];
    if (status === 'attending') {
      if (attendingHenna) chosenEvents.push(weddingConfig.events.henna.title);
      if (attendingWedding) chosenEvents.push(weddingConfig.events.wedding.title);
    }

    setConfirmedSummary({ status, events: chosenEvents });
  };

  return (
    <section id="rsvp" aria-label="تأكيد الحضور" className="mx-auto w-full max-w-3xl px-4 py-12">
      <div className="royal-glass-dark rounded-3xl px-6 py-10 text-right shadow-royal-card sm:px-10 sm:py-12">
        <div className="text-center">
          <Users className="mx-auto h-7 w-7 text-antiqueGold" />
          <h2 className="mt-2 font-amiri text-3xl font-bold text-ivory sm:text-4xl">
            {weddingConfig.rsvpTitle}
          </h2>
          <GoldDivider className="my-5" />
        </div>

        {!backendReady && (
          <div className="mb-6 flex items-start gap-2.5 rounded-2xl border border-antiqueGold/40 bg-elegantBlack/60 p-4 font-tajawal text-xs text-ivory/85">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-antiqueGold" />
            <span>
              نظام تأكيد الحضور جاهز ومتصل بـ API، ويتطلب ضبط{' '}
              <code className="font-semibold text-antiqueGold">VITE_API_BASE_URL</code> لحفظ
              ردود الضيوف فعلياً ومنع التكرار في قاعدة البيانات.
            </span>
          </div>
        )}

        {confirmedSummary ? (
          <div className="rounded-2xl border border-antiqueGold/50 bg-burgundy/40 p-6 text-center text-ivory">
            <CheckCircle2 className="mx-auto h-10 w-10 text-antiqueGold" />
            <h3 className="mt-3 font-amiri text-2xl font-bold text-antiqueGold">
              {confirmedSummary.status === 'attending'
                ? 'شكراً لتأكيد حضوركم، بانتظاركم بكل سرور!'
                : 'شكراً لتواصلكم، نتمنى لكم كل الخير والعافية'}
            </h3>
            {confirmedSummary.status === 'attending' && confirmedSummary.events.length > 0 && (
              <p className="mt-2 font-cairo text-sm text-ivory/90">
                المناسبات المختارة: {confirmedSummary.events.join(' و ')} ({guestsCount} فرد)
              </p>
            )}
          </div>
        ) : (
          <div className="space-y-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="sm:col-span-2">
                <label htmlFor="rsvp-name" className="mb-1.5 block font-cairo text-sm font-semibold text-antiqueGold">
                  اسم الضيف
                </label>
                <input
                  id="rsvp-name"
                  type="text"
                  maxLength={60}
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="الاسم الثلاثي"
                  className="w-full rounded-xl border border-antiqueGold/40 bg-elegantBlack/60 px-4 py-3 font-cairo text-sm text-ivory placeholder:text-ivory/40 outline-none focus:border-antiqueGold"
                />
              </div>

              <div>
                <label htmlFor="rsvp-count" className="mb-1.5 block font-cairo text-sm font-semibold text-antiqueGold">
                  عدد الحضور
                </label>
                <input
                  id="rsvp-count"
                  type="number"
                  min={1}
                  max={15}
                  value={guestsCount}
                  onChange={(e) => setGuestsCount(Number(e.target.value))}
                  className="w-full rounded-xl border border-antiqueGold/40 bg-elegantBlack/60 px-4 py-3 font-cairo text-sm text-ivory outline-none focus:border-antiqueGold"
                />
              </div>
            </div>

            <div>
              <p className="mb-2 font-cairo text-sm font-semibold text-antiqueGold">
                اختيار المناسبات
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-antiqueGold/35 bg-elegantBlack/50 px-4 py-3 font-cairo text-sm text-ivory">
                  <input
                    type="checkbox"
                    checked={attendingHenna}
                    onChange={(e) => setAttendingHenna(e.target.checked)}
                    className="h-4 w-4 accent-royalGold"
                  />
                  <span>{weddingConfig.events.henna.title} ({weddingConfig.events.henna.dateDisplay})</span>
                </label>

                <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-antiqueGold/35 bg-elegantBlack/50 px-4 py-3 font-cairo text-sm text-ivory">
                  <input
                    type="checkbox"
                    checked={attendingWedding}
                    onChange={(e) => setAttendingWedding(e.target.checked)}
                    className="h-4 w-4 accent-royalGold"
                  />
                  <span>{weddingConfig.events.wedding.title} ({weddingConfig.events.wedding.dateDisplay})</span>
                </label>
              </div>
            </div>

            <div>
              <label htmlFor="rsvp-notes" className="mb-1.5 block font-cairo text-sm font-semibold text-antiqueGold">
                ملاحظات اختيارية
              </label>
              <textarea
                id="rsvp-notes"
                rows={2}
                maxLength={250}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="أي ملاحظات إضافية..."
                className="w-full resize-none rounded-xl border border-antiqueGold/40 bg-elegantBlack/60 px-4 py-3 font-cairo text-sm text-ivory placeholder:text-ivory/40 outline-none focus:border-antiqueGold"
              />
            </div>

            {error && (
              <div role="alert" className="flex items-center gap-2 rounded-xl border border-deepRed/60 bg-deepRed/25 px-4 py-3 font-cairo text-xs font-semibold text-ivory">
                <AlertCircle className="h-4 w-4 shrink-0 text-antiqueGold" />
                <span>{error}</span>
              </div>
            )}

            <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
              <button
                type="button"
                disabled={submitting}
                onClick={() => handleRsvp('attending')}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-royalGold px-6 py-3.5 font-cairo text-sm font-bold text-elegantBlack transition hover:bg-antiqueGold disabled:opacity-60"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>{submitting ? 'جاري الحفظ...' : 'تأكيد الحضور'}</span>
              </button>

              <button
                type="button"
                disabled={submitting}
                onClick={() => handleRsvp('declined')}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-antiqueGold/50 bg-transparent px-6 py-3.5 font-cairo text-sm font-semibold text-ivory transition hover:bg-white/10 disabled:opacity-60"
              >
                <XCircle className="h-4 w-4 text-antiqueGold" />
                <span>نعتذر عن الحضور</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
