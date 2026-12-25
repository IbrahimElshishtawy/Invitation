import React from 'react';
import { Calendar, Clock, MapPin, CalendarPlus } from 'lucide-react';
import { weddingConfig, WeddingEvent } from '../data/weddingConfig';

const downloadIcs = (event: WeddingEvent) => {
  const start = new Date(event.isoDate);
  const end = new Date(start.getTime() + 4 * 60 * 60 * 1000);

  const formatUtc = (date: Date) =>
    date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Wedding Invitation N&A//AR',
    'BEGIN:VEVENT',
    `DTSTART:${formatUtc(start)}`,
    `DTEND:${formatUtc(end)}`,
    `SUMMARY:${event.title} - ${weddingConfig.couple.groom} & ${weddingConfig.couple.bride}`,
    `LOCATION:${event.venue}`,
    `DESCRIPTION:${weddingConfig.families.title} - ${weddingConfig.closingMessage}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${event.id}-invitation.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const EventTimeline: React.FC = () => {
  return (
    <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
      {weddingConfig.events.map((event) => (
        <div
          key={event.id}
          className="flex flex-col justify-between rounded-2xl border border-gold/40 bg-gradient-to-b from-white/90 to-ivory-warm/80 p-5 text-right shadow-sm transition-shadow hover:shadow-md"
        >
          <div>
            <div className="mb-3 flex items-center justify-between border-b border-gold/25 pb-2.5">
              <h3 className="font-amiri text-xl font-bold text-crimson">
                {event.title}
              </h3>
              <span className="inline-flex items-center gap-1 rounded-full bg-crimson/10 px-2.5 py-1 font-tajawal text-xs font-semibold text-crimson">
                <Clock className="h-3.5 w-3.5" />
                {event.time}
              </span>
            </div>

            <div className="space-y-2.5 font-cairo text-sm text-espresso/90">
              <p className="flex items-center gap-2">
                <Calendar className="h-4 w-4 shrink-0 text-gold-dark" />
                <span className="font-semibold">{event.date}</span>
              </p>
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                <span className="leading-relaxed">{event.venue}</span>
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <a
              href={event.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-crimson px-3.5 py-2.5 font-cairo text-xs font-semibold text-ivory transition hover:bg-crimson-light"
            >
              <MapPin className="h-3.5 w-3.5" />
              <span>لوكيشن القاعة</span>
            </a>

            <button
              type="button"
              onClick={() => downloadIcs(event)}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-gold/60 bg-ivory px-3 py-2.5 font-cairo text-xs font-semibold text-espresso transition hover:bg-gold/15"
              title="حفظ في التقويم"
            >
              <CalendarPlus className="h-3.5 w-3.5 text-gold-dark" />
              <span>التقويم</span>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
