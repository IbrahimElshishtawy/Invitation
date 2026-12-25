import React, { useEffect, useState } from 'react';
import { weddingConfig } from '../data/weddingConfig';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const calculateTimeLeft = (targetIso: string): TimeLeft => {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / 1000 / 60) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
};

export const CountdownTimer: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    calculateTimeLeft(weddingConfig.weddingDateIso)
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft(weddingConfig.weddingDateIso));
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const units = [
    { label: 'يوم', value: timeLeft.days },
    { label: 'ساعة', value: timeLeft.hours },
    { label: 'دقيقة', value: timeLeft.minutes },
    { label: 'ثانية', value: timeLeft.seconds },
  ];

  return (
    <div className="w-full py-2">
      <p className="mb-3 text-center font-tajawal text-xs font-medium text-crimson/80">
        العد التنازلي ليوم الفرح
      </p>
      <div className="grid grid-cols-4 gap-2 sm:gap-3">
        {units.map((unit) => (
          <div
            key={unit.label}
            className="flex flex-col items-center justify-center rounded-xl border border-gold/35 bg-white/75 px-2 py-3 shadow-sm backdrop-blur-sm"
          >
            <span className="font-amiri text-2xl font-bold leading-none text-crimson sm:text-3xl">
              {String(unit.value).padStart(2, '0')}
            </span>
            <span className="mt-1.5 font-tajawal text-[11px] font-medium text-espresso/75">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
