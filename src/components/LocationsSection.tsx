import React from 'react';
import { MapPin, Navigation, AlertCircle } from 'lucide-react';
import { weddingConfig, WeddingEventConfig } from '../data/weddingConfig';
import { GoldDivider } from './RoyalOrnaments';

const LocationCard: React.FC<{ event: WeddingEventConfig }> = ({ event }) => {
  const hasMapLink = Boolean(event.googleMapsUrl.trim());

  return (
    <div className="royal-glass-dark flex flex-col justify-between rounded-2xl p-6 text-right shadow-royal-card">
      <div>
        <span className="inline-block rounded-full border border-antiqueGold/40 bg-burgundy/50 px-3 py-1 font-tajawal text-xs text-antiqueGold">
          {event.title}
        </span>

        <h3 className="mt-3 flex items-center gap-2 font-amiri text-2xl font-bold text-ivory">
          <MapPin className="h-5 w-5 shrink-0 text-antiqueGold" />
          <span>{event.venueName}</span>
        </h3>

        <p className="mt-1.5 font-cairo text-sm text-ivory/80">{event.address}</p>
        <p className="mt-1 font-tajawal text-xs text-antiqueGold/90">
          {event.dateDisplay} — {event.timeDisplay}
        </p>
      </div>

      {event.embedMapUrl && (
        <div className="mt-4 overflow-hidden rounded-xl border border-antiqueGold/30">
          <iframe
            title={`خريطة ${event.venueName}`}
            src={event.embedMapUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-44 w-full border-0"
          />
        </div>
      )}

      <div className="mt-5">
        {hasMapLink ? (
          <div className="flex flex-wrap gap-2.5">
            <a
              href={event.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-royalGold px-4 py-2.5 font-cairo text-xs font-bold text-elegantBlack transition hover:bg-antiqueGold"
            >
              <MapPin className="h-4 w-4" />
              <span>افتح الموقع على Google Maps</span>
            </a>
            <a
              href={event.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-antiqueGold/50 px-4 py-2.5 font-cairo text-xs font-semibold text-ivory transition hover:bg-white/10"
            >
              <Navigation className="h-3.5 w-3.5 text-antiqueGold" />
              <span>تطبيق الخرائط</span>
            </a>
          </div>
        ) : (
          <div className="flex items-start gap-2 rounded-xl border border-antiqueGold/35 bg-elegantBlack/60 p-3 text-right font-tajawal text-xs text-ivory/80">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-antiqueGold" />
            <span>
              رابط Google Maps الدقيق لهذه القاعة بانتظار إضافته في ملف الإعدادات (
              <code className="text-antiqueGold">weddingConfig.ts</code>) قبل النشر النهائي.
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export const LocationsSection: React.FC = () => {
  return (
    <section id="locations" aria-label="مواقع القاعات" className="mx-auto w-full max-w-4xl px-4 py-12">
      <div className="mb-8 text-center">
        <p className="font-tajawal text-xs tracking-widest text-antiqueGold">الاتجاهات والموقع</p>
        <h2 className="mt-1 font-amiri text-3xl font-bold text-ivory sm:text-4xl">
          مواقع قاعات الاحتفال
        </h2>
        <GoldDivider className="mt-4" />
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <LocationCard event={weddingConfig.events.henna} />
        <LocationCard event={weddingConfig.events.wedding} />
      </div>
    </section>
  );
};
