import React, { useState } from 'react';
import { CheckCircle2, XCircle, AlertCircle, Users, Sparkles } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';
import { sanitizeInput } from '../services/weddingApi';
import { RoyalInteractiveCard } from './cards/RoyalCardSystem';
import { GoldDivider } from './RoyalOrnaments';

interface ConfirmedRsvp {
  guestName: string;
  guestsCount: number;
  status: 'attending' | 'declined';
  events: string[];
  notes: string;
}

export const RsvpSection: React.FC = () => {
  const [guestName, setGuestName] = useState('');
  const [guestsCount, setGuestsCount] = useState(1);
  const [attendingHenna, setAttendingHenna] = useState(true);
  const [attendingWedding, setAttendingWedding] = useState(true);
  const [notes, setNotes] = useState('');

  const [error, setError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<ConfirmedRsvp | null>(null);

  const handleRsvp = (status: 'attending' | 'declined') => {
    setError(null);

    const cleanName = sanitizeInput(guestName);
    if (cleanName.length < 2) {
      setError('يرجى إدخال اسمك الكريم أولاً.');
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

    const chosenEvents: string[] = [];
    if (status === 'attending') {
      if (attendingHenna) chosenEvents.push(weddingConfig.events.henna.title);
      if (attendingWedding) chosenEvents.push(weddingConfig.events.wedding.title);
    }

    setConfirmed({
      guestName: cleanName,
      guestsCount,
      status,
      events: chosenEvents,
      notes: sanitizeInput(notes),
    });
  };

  return (
    <section id="rsvp" aria-label="تأكيد الحضور" className="mx-auto w-full max-w-3xl px-4 py-12">
      <RoyalInteractiveCard
        header={
          <>
            <Users className="mx-auto h-7 w-7 text-antiqueGold" />
            <h2 className="mt-2 font-amiri text-3xl font-normal text-ivory sm:text-4xl">
              {weddingConfig.rsvpTitle}
            </h2>
          </>
        }
      >
        {confirmed ? (
          <div className="animate-cinematic relative rounded-2xl border border-antiqueGold/70 bg-gradient-to-b from-antiqueGold/15 via-royalGold/10 to-black/35 px-6 py-9 text-center backdrop-blur-md sm:px-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2 rounded-xl border border-antiqueGold/35"
            />
            <Sparkles className="mx-auto h-8 w-8 text-antiqueGold" />

            {confirmed.status === 'attending' ? (
              <>
                <p className="mt-3 font-tajawal text-xs tracking-[0.25em] text-antiqueGold">
                  تشرّفنا بحضوركم
                </p>
                <h3 className="mt-2 font-amiri text-3xl font-normal royal-gold-text sm:text-4xl">
                  أهلاً بك يا {confirmed.guestName}
                </h3>
                <GoldDivider className="my-5" />
                <p className="font-amiri text-xl leading-relaxed text-ivory sm:text-2xl">
                  بانتظار تشريفكم في{' '}
                  <span className="text-antiqueGold">{confirmed.events.join(' و ')}</span>
                  {' — '}بعدّد{' '}
                  <span className="text-antiqueGold">{confirmed.guestsCount}</span>{' '}
                  {confirmed.guestsCount === 1 ? 'فرد' : 'أفراد'}
                </p>
                {confirmed.notes && (
                  <p className="mt-3 font-cairo text-sm text-ivory/85">
                    ملاحظتك: « {confirmed.notes} »
                  </p>
                )}
                <p className="mt-4 font-cairo text-sm text-antiqueGold/95">
                  حضوركم يزيد فرحتنا بهجة وسروراً، نتطلع لرؤيتكم بكل حب
                </p>
              </>
            ) : (
              <>
                <p className="mt-3 font-tajawal text-xs tracking-[0.25em] text-antiqueGold">
                  شكراً لتواصلكم الكريم
                </p>
                <h3 className="mt-2 font-amiri text-3xl font-normal royal-gold-text sm:text-4xl">
                  عزيزنا {confirmed.guestName}
                </h3>
                <GoldDivider className="my-5" />
                <p className="font-amiri text-xl leading-relaxed text-ivory sm:text-2xl">
                  كان يسعدنا تشريفكم، ونتمنى لكم دوام الصحة والعافية وأن نلتقي بكم في أقرب مناسبة سعيدة
                </p>
              </>
            )}

            <button
              type="button"
              onClick={() => setConfirmed(null)}
              className="mt-6 rounded-full border border-antiqueGold/60 bg-black/30 px-6 py-2 font-tajawal text-xs font-semibold text-antiqueGold transition hover:bg-antiqueGold/15"
            >
              تعديل الرد
            </button>
          </div>
        ) : (
          <div className="space-y-5 text-right">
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
                  className="w-full rounded-xl border border-antiqueGold/45 bg-black/35 px-4 py-3 font-cairo text-sm text-ivory placeholder:text-ivory/45 outline-none focus:border-antiqueGold"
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
                  className="w-full rounded-xl border border-antiqueGold/45 bg-black/35 px-4 py-3 font-cairo text-sm text-ivory outline-none focus:border-antiqueGold"
                />
              </div>
            </div>

            <div>
              <p className="mb-2 font-cairo text-sm font-semibold text-antiqueGold">
                اختيار المناسبات
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-antiqueGold/40 bg-black/35 px-4 py-3 font-cairo text-sm text-ivory">
                  <input
                    type="checkbox"
                    checked={attendingHenna}
                    onChange={(e) => setAttendingHenna(e.target.checked)}
                    className="h-4 w-4 accent-royalGold"
                  />
                  <span>{weddingConfig.events.henna.title} ({weddingConfig.events.henna.dateDisplay})</span>
                </label>

                <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-antiqueGold/40 bg-black/35 px-4 py-3 font-cairo text-sm text-ivory">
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
                className="w-full resize-none rounded-xl border border-antiqueGold/45 bg-black/35 px-4 py-3 font-cairo text-sm text-ivory placeholder:text-ivory/45 outline-none focus:border-antiqueGold"
              />
            </div>

            {error && (
              <div role="alert" className="flex items-center gap-2 rounded-xl border border-antiqueGold/55 bg-black/45 px-4 py-3 font-cairo text-xs font-semibold text-antiqueGold">
                <AlertCircle className="h-4 w-4 shrink-0 text-antiqueGold" />
                <span>{error}</span>
              </div>
            )}

            <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => handleRsvp('attending')}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-royalGold via-antiqueGold to-royalGold px-6 py-3.5 font-cairo text-sm font-bold text-elegantBlack shadow-royal-gold transition hover:brightness-105"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>تأكيد الحضور</span>
              </button>

              <button
                type="button"
                onClick={() => handleRsvp('declined')}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-antiqueGold/55 bg-black/25 px-6 py-3.5 font-cairo text-sm font-semibold text-ivory transition hover:bg-antiqueGold/15"
              >
                <XCircle className="h-4 w-4 text-antiqueGold" />
                <span>نعتذر عن الحضور</span>
              </button>
            </div>
          </div>
        )}
      </RoyalInteractiveCard>
    </section>
  );
};
