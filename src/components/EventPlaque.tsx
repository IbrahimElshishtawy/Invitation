import React from 'react';
import { Calendar, Clock, MapPin, CalendarPlus } from 'lucide-react';
import { WeddingEventConfig } from '../data/weddingConfig';
import { downloadEventIcs } from '../utils/calendar';
import { CornerRoseOrnament, GoldDivider } from './RoyalOrnaments';

interface EventPlaqueProps {
  event: WeddingEventConfig;
  sectionId: string;
}

export const EventPlaque: React.FC<EventPlaqueProps> = ({ event, sectionId }) => {
  const scrollToLocations = () => {
    document.getElementById('locations')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id={sectionId} aria-label={event.title} className="mx-auto w-full max-w-3xl px-4 py-10">
      <article className="royal-ivory-card relative overflow-hidden rounded-3xl px-6 py-10 text-center text-elegantBlack sm:px-12 sm:py-12">
        <CornerRoseOrnament className="absolute right-1 top-1 h-20 w-20 sm:h-24 sm:w-24" />
        <CornerRoseOrnament className="absolute left-1 top-1 h-20 w-20 -scale-x-100 sm:h-24 sm:w-24" />

        <span className="inline-block rounded-full border border-royalGold/40 bg-royalGold/10 px-4 py-1 font-tajawal text-xs font-bold tracking-wider text-burgundy">
          {event.subtitle}
        </span>

        <h2 className="mt-3 font-amiri text-4xl font-bold text-burgundy sm:text-5xl">
          {event.title}
        </h2>

        <GoldDivider className="my-6" />

        {/* Structured Info Grid for Maximum Clarity */}
        <div className="mx-auto grid max-w-xl grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col items-center justify-center rounded-2xl border border-royalGold/40 bg-white px-5 py-4 shadow-sm">
            <Calendar className="h-6 w-6 text-royalGold" />
            <span className="mt-2 font-tajawal text-xs font-semibold text-elegantBlack/60">
              التاريخ
            </span>
            <span className="mt-1 font-cairo text-lg font-bold text-burgundy">
              {event.dateDisplay}
            </span>
          </div>

          <div className="flex flex-col items-center justify-center rounded-2xl border border-royalGold/40 bg-white px-5 py-4 shadow-sm">
            <Clock className="h-6 w-6 text-royalGold" />
            <span className="mt-2 font-tajawal text-xs font-semibold text-elegantBlack/60">
              الموعد
            </span>
            <span className="mt-1 font-cairo text-lg font-bold text-burgundy">
              {event.timeDisplay}
            </span>
          </div>
        </div>

        {/* Venue Box */}
        <div className="mx-auto mt-4 max-w-xl rounded-2xl border border-royalGold/45 bg-white px-6 py-5 shadow-sm">
          <div className="flex items-center justify-center gap-2 font-amiri text-2xl font-bold text-burgundy">
            <MapPin className="h-5 w-5 shrink-0 text-deepRed" />
            <span>{event.venueName}</span>
          </div>
          <p className="mt-1.5 font-cairo text-base font-semibold text-elegantBlack/85">
            {event.address}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {event.googleMapsUrl ? (
            <a
              href={event.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-burgundy px-7 py-3 font-cairo text-sm font-bold text-ivory shadow-md transition hover:bg-deepRed"
            >
              <MapPin className="h-4 w-4" />
              <span>عرض الموقع على الخريطة</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={scrollToLocations}
              className="inline-flex items-center gap-2 rounded-full bg-burgundy px-7 py-3 font-cairo text-sm font-bold text-ivory shadow-md transition hover:bg-deepRed"
            >
              <MapPin className="h-4 w-4" />
              <span>تفاصيل الموقع</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => downloadEventIcs(event)}
            className="inline-flex items-center gap-2 rounded-full border-2 border-royalGold bg-white px-7 py-3 font-cairo text-sm font-bold text-elegantBlack transition hover:bg-royalGold/15"
          >
            <CalendarPlus className="h-4 w-4 text-royalGold" />
            <span>إضافة إلى التقويم</span>
          </button>
        </div>
      </article>
    </section>
  );
};
