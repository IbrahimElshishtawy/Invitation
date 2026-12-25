import React from 'react';
import { MapPin, Navigation, AlertCircle } from 'lucide-react';
import { weddingConfig, WeddingEventConfig } from '../data/weddingConfig';
import { RoyalGlassCard } from './cards/RoyalCardSystem';
import { GoldDivider } from './RoyalOrnaments';

const LocationCard: React.FC<{ event: WeddingEventConfig }> = ({ event }) => {
  const hasMapLink = Boolean(event.googleMapsUrl.trim());

  const openMap = () => {
    if (hasMapLink) {
      window.open(event.googleMapsUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <RoyalGlassCard
      onClick={hasMapLink ? openMap : undefined}
      ariaLabel={hasMapLink ? `فتح موقع ${event.venueName} على الخريطة` : undefined}
      className="flex flex-col justify-between p-6 text-right sm:p-7"
    >
      <div>
        <span className="inline-block rounded-full border border-antiqueGold/50 bg-antiqueGold/15 px-3.5 py-1 font-tajawal text-xs font-semibold text-antiqueGold">
          {event.title}
        </span>

        <h3 className="mt-3.5 flex items-center gap-2 font-amiri text-2xl font-bold text-ivory sm:text-3xl">
          <MapPin className="h-5 w-5 shrink-0 text-antiqueGold" />
          <span>{event.venueName}</span>
        </h3>

        <p className="mt-2 font-cairo text-sm font-medium text-ivory/90">{event.address}</p>
        <p className="mt-1 font-tajawal text-xs text-antiqueGold">
          {event.dateDisplay} — {event.timeDisplay}
        </p>
      </div>

      {event.embedMapUrl && (
        <div className="mt-4 overflow-hidden rounded-xl border border-antiqueGold/35">
          <iframe
            title={`خريطة ${event.venueName}`}
            src={event.embedMapUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-44 w-full border-0"
          />
        </div>
      )}

      <div className="mt-6">
        {hasMapLink ? (
          <div className="flex flex-wrap gap-2.5">
            <a
              href={event.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-royalGold px-4 py-2.5 font-cairo text-xs font-bold text-elegantBlack transition hover:bg-antiqueGold"
            >
              <MapPin className="h-4 w-4" />
              <span>افتح الموقع على Google Maps</span>
            </a>
            <a
              href={event.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-antiqueGold/55 px-4 py-2.5 font-cairo text-xs font-semibold text-ivory transition hover:bg-white/10"
            >
              <Navigation className="h-3.5 w-3.5 text-antiqueGold" />
              <span>تطبيق الخرائط</span>
            </a>
          </div>
        ) : (
          <div className="flex items-start gap-2 rounded-xl border border-antiqueGold/35 bg-elegantBlack/75 p-3.5 text-right font-tajawal text-xs text-ivory/85">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-antiqueGold" />
            <span>
              رابط Google Maps الدقيق لهذه القاعة بانتظار إضافته في ملف الإعدادات (
              <code className="text-antiqueGold">weddingConfig.ts</code>) قبل النشر النهائي.
            </span>
          </div>
        )}
      </div>
    </RoyalGlassCard>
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
