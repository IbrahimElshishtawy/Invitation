export interface WeddingEventConfig {
  id: 'henna' | 'wedding';
  title: string;
  subtitle: string;
  dateDisplay: string;
  isoDate: string; // Africa/Cairo (+02:00)
  timeDisplay: string;
  venueName: string;
  address: string;
  /**
   * ضع رابط Google Maps الدقيق هنا قبل النشر النهائي.
   * اتركه فارغاً "" إذا لم يتوفر الرابط الدقيق بعد (لن يتم اختراع إحداثيات).
   */
  googleMapsUrl: string;
  /**
   * رابط تضمين الخريطة اختياري (Google Maps Embed URL)
   */
  embedMapUrl: string;
}

export const weddingConfig = {
  monogram: 'N & A',
  timezone: 'Africa/Cairo',
  opening: {
    badge: 'لديك دعوة زفاف خاصة',
    cta: 'اضغط لفتح الدعوة',
    skipLabel: 'تخطي',
  },
  families: {
    title: 'أفراح عائلات الشيخ وأبوشعيشع',
    hosts: [
      'الحاج / محمد الشيخ',
      'الحاج / ماهر شعيشع',
    ],
    invitationText: 'يتشرفان بدعوة سيادتكم والعائلة الكريمة لحضور حفل زفاف نجليهما',
  },
  /**
   * ملاحظة: أسماء العروسين قابلة للتعديل بسهولة من هنا بعد التأكيد النهائي من صاحب الدعوة.
   */
  couple: {
    first: 'أحمد',
    second: 'N',
  },
  events: {
    henna: {
      id: 'henna',
      title: 'حفل الحناء',
      subtitle: 'ليلة الحناء السعيدة',
      dateDisplay: 'الأربعاء 30/12/2026',
      isoDate: '2026-12-30T19:00:00+02:00',
      timeDisplay: 'الساعة 7 مساءً',
      venueName: 'قاعة أتلانتس الذهبية',
      address: 'طريق شركة النصر',
      googleMapsUrl: 'https://maps.app.goo.gl/bEGhU427qRNLMtFM8',
      embedMapUrl:
        'https://maps.google.com/maps?q=%D9%82%D8%A7%D8%B9%D8%A9+%D8%A7%D8%B7%D9%84%D9%86%D8%AA%D8%B3+%D8%A7%D9%84%D8%B0%D9%87%D8%A8%D9%8A%D8%A9+%D8%A7%D9%84%D9%85%D8%AD%D9%84%D8%A9+%D8%A7%D9%84%D9%83%D8%A8%D8%B1%D9%89&t=&z=16&ie=UTF8&iwloc=&output=embed',
    } as WeddingEventConfig,
    wedding: {
      id: 'wedding',
      title: 'حفل الزفاف',
      subtitle: 'ليلة العمر السعيدة',
      dateDisplay: 'الجمعة 1/1/2027',
      isoDate: '2027-01-01T19:00:00+02:00',
      timeDisplay: 'الساعة 7 مساءً',
      venueName: 'قاعة جرين جولد',
      address: 'طريق المحلة - طنطا',
      googleMapsUrl: 'https://maps.app.goo.gl/YYfVLy1b4qptKUra8',
      embedMapUrl:
        'https://maps.google.com/maps?q=30.9269524,31.1300664&t=&z=16&ie=UTF8&iwloc=&output=embed',
    } as WeddingEventConfig,
  },
  rsvpTitle: 'يسعدنا معرفة مشاركتكم فرحتنا',
  closingMessage: 'وبحضوركم تكتمل فرحتنا وسرورنا والعاقبة لديكم في المسرات',
  media: {
    openingVideo: './assets/video/video1.mp4',
    backgroundVideo: './assets/video/video2.mp4',
    backgroundMusic: './assets/audio/M1.mpeg',
  },
};
