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

        <p className="font-tajawal text-xs font-semibold tracking-widest text-royalGold">
          {event.subtitle}
        </p>

        <h2 className="mt-2 font-amiri text-3xl font-bold text-burgundy sm:text-4xl">
          {event.title}
        </h2>

        <GoldDivider className="my-5" />

        <div className="mx-auto max-w-md space-y-4 font-cairo text-base text-elegantBlack">
          <div className="flex items-center justify-center gap-2.5 text-lg font-bold text-burgundy">
            <Calendar className="h-5 w-5 shrink-0 text-royalGold" />
            <span>{event.dateDisplay}</span>
          </div>

          <div className="flex items-center justify-center gap-2.5 text-sm font-semibold text-elegantBlack/85">
            <Clock className="h-4 w-4 shrink-0 text-royalGold" />
            <span>{event.timeDisplay}</span>
          </div>

          <div className="rounded-2xl border border-royalGold/35 bg-white/75 px-4 py-4">
            <div className="flex items-center justify-center gap-2 font-amiri text-xl font-bold text-burgundy">
              <MapPin className="h-5 w-5 shrink-0 text-deepRed" />
              <span>{event.venueName}</span>
            </div>
            <p className="mt-1 font-cairo text-sm text-elegantBlack/80">{event.address}</p>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          {event.googleMapsUrl ? (
            <a
              href={event.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-burgundy px-6 py-2.5 font-cairo text-sm font-semibold text-ivory transition hover:bg-deepRed"
            >
              <MapPin className="h-4 w-4" />
              <span>عرض الموقع</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={scrollToLocations}
              className="inline-flex items-center gap-2 rounded-full bg-burgundy px-6 py-2.5 font-cairo text-sm font-semibold text-ivory transition hover:bg-deepRed"
            >
              <MapPin className="h-4 w-4" />
              <span>تفاصيل الموقع</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => downloadEventIcs(event)}
            className="inline-flex items-center gap-2 rounded-full border border-royalGold bg-ivory px-6 py-2.5 font-cairo text-sm font-semibold text-elegantBlack transition hover:bg-royalGold/15"
          >
            <CalendarPlus className="h-4 w-4 text-royalGold" />
            <span>إضافة إلى التقويم</span>
          </button>
        </div>
      </article>
    </section>
  );
};
