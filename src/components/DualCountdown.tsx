import React, { useEffect, useState } from 'react';
import { weddingConfig, WeddingEventConfig } from '../data/weddingConfig';
import { RoyalGlassCard } from './cards/RoyalCardSystem';
import { GoldDivider } from './RoyalOrnaments';

interface RemainingTime {
  ended: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const getRemainingTime = (isoDate: string): RemainingTime => {
  const target = new Date(isoDate).getTime();
  const diff = target - Date.now();

  if (diff <= 0) {
    return { ended: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    ended: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
};

const SingleCountdownCard: React.FC<{ event: WeddingEventConfig }> = ({ event }) => {
  const [time, setTime] = useState<RemainingTime>(() => getRemainingTime(event.isoDate));

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTime(getRemainingTime(event.isoDate));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [event.isoDate]);

  const units = [
    { label: 'يوم', value: time.days },
    { label: 'ساعة', value: time.hours },
    { label: 'دقيقة', value: time.minutes },
    { label: 'ثانية', value: time.seconds },
  ];

  return (
    <RoyalGlassCard className="p-6 text-center sm:p-8">
      <h3 className="font-amiri text-2xl font-bold text-antiqueGold sm:text-3xl">{event.title}</h3>
      <p className="mt-1 font-tajawal text-xs text-ivory/80">
        {event.dateDisplay} — {event.timeDisplay}
      </p>

      {time.ended ? (
        <div className="mt-5 rounded-xl border border-antiqueGold/45 bg-burgundy/50 px-4 py-4 font-cairo text-sm font-semibold text-ivory">
          تمت هذه المناسبة السعيدة بحمد الله — نسأل الله لهما دوام السعادة
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-4 gap-2.5 sm:gap-3">
          {units.map((u) => (
            <div
              key={u.label}
              className="flex flex-col items-center justify-center rounded-xl border border-antiqueGold/35 bg-elegantBlack/70 py-3.5"
            >
              <span className="font-amiri text-2xl font-bold leading-none text-antiqueGold sm:text-3xl">
                {String(u.value).padStart(2, '0')}
              </span>
              <span className="mt-1.5 font-tajawal text-[11px] text-ivory/85">{u.label}</span>
            </div>
          ))}
        </div>
      )}
    </RoyalGlassCard>
  );
};

export const DualCountdown: React.FC = () => {
  return (
    <section id="countdown" aria-label="العد التنازلي للمناسبات" className="mx-auto w-full max-w-4xl px-4 py-12">
      <div className="mb-8 text-center">
        <p className="font-tajawal text-xs tracking-widest text-antiqueGold">
          بتوقيت القاهرة ({weddingConfig.timezone})
        </p>
        <h2 className="mt-1 font-amiri text-3xl font-bold text-ivory sm:text-4xl">
          العد التنازلي للفرحة
        </h2>
        <GoldDivider className="mt-4" />
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <SingleCountdownCard event={weddingConfig.events.henna} />
        <SingleCountdownCard event={weddingConfig.events.wedding} />
      </div>
    </section>
  );
};
