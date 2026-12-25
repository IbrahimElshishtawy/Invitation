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

export interface GalleryItemConfig {
  id: string;
  titleAr: string;
  subtitleEn: string;
  imageUrl: string;
  aspect: 'tall' | 'wide' | 'square';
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
    second: 'ماهر',
  },
  events: {
    henna: {
      id: 'henna',
      title: 'حفل الحناء',
      subtitle: 'ليلة الحناء السعيدة',
      dateDisplay: 'الأربعاء 30/12/2026',
      isoDate: '2026-12-30T19:00:00+02:00',
      timeDisplay: 'الساعة 7 مساءً',
      venueName: 'قاعة أطلس',
      address: 'طريق شركة النصر',
      googleMapsUrl: '',
      embedMapUrl: '',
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
      googleMapsUrl: '',
      embedMapUrl: '',
    } as WeddingEventConfig,
  },
  rsvpTitle: 'يسعدنا معرفة مشاركتكم فرحتنا',
  closingMessage: 'وبحضوركم تكتمل فرحتنا وسرورنا والعاقبة لديكم في المسرات',
  media: {
    openingVideo: './assets/video/video1.mp4',
    backgroundVideo: './assets/video/video2.mp4',
  },
  /**
   * معرض الذكريات — أضف مسارات الصور داخل public/assets/images/ لتظهر تلقائياً بالحجم الكامل عند الضغط.
   */
  gallery: [
    {
      id: 'mem-1',
      titleAr: 'بداية الحكاية',
      subtitleEn: 'The Beginning',
      imageUrl: './assets/images/memory-1.jpg',
      aspect: 'tall',
    },
    {
      id: 'mem-2',
      titleAr: 'ليلة الحناء',
      subtitleEn: 'Henna Eve',
      imageUrl: './assets/images/memory-2.jpg',
      aspect: 'wide',
    },
    {
      id: 'mem-3',
      titleAr: 'عهد المودة والرحمة',
      subtitleEn: 'Forever Promise',
      imageUrl: './assets/images/memory-3.jpg',
      aspect: 'square',
    },
  ] as GalleryItemConfig[],
};
