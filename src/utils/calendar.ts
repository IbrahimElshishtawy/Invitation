import { weddingConfig, WeddingEventConfig } from '../data/weddingConfig';

export const downloadEventIcs = (event: WeddingEventConfig): void => {
  const start = new Date(event.isoDate);
  const end = new Date(start.getTime() + 4 * 60 * 60 * 1000);

  const formatUtc = (date: Date) =>
    date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Royal Wedding N&A//AR',
    'BEGIN:VEVENT',
    `DTSTART:${formatUtc(start)}`,
    `DTEND:${formatUtc(end)}`,
    `SUMMARY:${event.title} - ${weddingConfig.couple.first} & ${weddingConfig.couple.second}`,
    `LOCATION:${event.venueName} - ${event.address}`,
    `DESCRIPTION:${weddingConfig.families.title} - ${weddingConfig.closingMessage}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${event.id}-wedding.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
