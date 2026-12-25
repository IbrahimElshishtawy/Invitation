export interface WeddingEvent {
  id: string;
  title: string;
  date: string;
  isoDate: string;
  venue: string;
  time: string;
  mapUrl: string;
}

export const weddingConfig = {
  monogram: "N & A",
  bismillah: "بسم الله الرحمن الرحيم",
  quranVerse:
    "﴿ وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ﴾",
  quranReference: "سورة الروم - آية ٢١",
  families: {
    title: "أفراح عائلات الشيخ وأبوشعيشع",
    invitationLine: "يتشرف كلٌ من",
    groomFather: "الحاج / محمد الشيخ",
    brideFather: "الحاج / ماهر شعيشع",
    subLine: "بدعوة سيادتكم لحضور حفل زفاف نجليهما",
  },
  couple: {
    groom: "الأستاذ / أحمد",
    bride: "الآنسة / N",
  },
  weddingDateIso: "2027-01-01T19:00:00+02:00",
  events: [
    {
      id: "henna",
      title: "حفل الحناء",
      date: "الأربعاء ٢٠٢٦/١٢/٣٠",
      isoDate: "2026-12-30T19:00:00+02:00",
      venue: "قاعة أطلس - طريق شركة النصر",
      time: "7 مساءً",
      mapUrl: "https://maps.google.com/?q=قاعة+أطلس+طريق+شركة+النصر",
    },
    {
      id: "wedding",
      title: "حفل الزفاف",
      date: "الجمعة ٢٠٢٧/١/١",
      isoDate: "2027-01-01T19:00:00+02:00",
      venue: "قاعة جرين جولد - طريق المحلة طنطا",
      time: "7 مساءً",
      mapUrl: "https://maps.google.com/?q=قاعة+جرين+جولد+طريق+المحلة+طنطا",
    },
  ] as WeddingEvent[],
  closingMessage:
    "وبحضوركم تكتمل فرحتنا وسرورنا والعاقبة لديكم في المسرات",
  media: {
    doorVideo: "./assets/video/door-open.mp4",
    weddingMusic: "./assets/audio/wedding-music.mp3",
    cardBgRoses: "./assets/images/card-bg-roses.png",
  },
};
