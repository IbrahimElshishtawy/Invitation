export interface GuestbookMessage {
  id: string;
  guestName: string;
  message: string;
  createdAt: string;
}

export interface RsvpPayload {
  guestName: string;
  guestsCount: number;
  status: 'attending' | 'declined';
  attendingHenna: boolean;
  attendingWedding: boolean;
  notes?: string;
}

export interface ApiResult<T> {
  ok: boolean;
  data?: T;
  error?: string;
  backendConfigured: boolean;
}

const API_BASE = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '') || '';

export const isBackendConfigured = (): boolean => Boolean(API_BASE);

/**
 * تنظيف المدخلات من أي وسوم HTML/XSS قبل الإرسال
 */
export const sanitizeInput = (value: string): string =>
  value
    .replace(/[<>]/g, '')
    .replace(/javascript:/gi, '')
    .replace(/on\w+=/gi, '')
    .trim();

export async function fetchGuestbookMessages(): Promise<ApiResult<GuestbookMessage[]>> {
  if (!API_BASE) {
    return {
      ok: false,
      backendConfigured: false,
      error: 'لم يتم ربط خادم حفظ الرسائل (VITE_API_BASE_URL) بعد.',
    };
  }

  try {
    const res = await fetch(`${API_BASE}/api/guestbook`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });

    if (!res.ok) {
      return {
        ok: false,
        backendConfigured: true,
        error: 'تعذر تحميل رسائل التهنئة حالياً. يرجى المحاولة لاحقاً.',
      };
    }

    const data = (await res.json()) as GuestbookMessage[];
    return { ok: true, data, backendConfigured: true };
  } catch {
    return {
      ok: false,
      backendConfigured: true,
      error: 'حدث خطأ في الاتصال بالخادم أثناء تحميل الرسائل.',
    };
  }
}

export async function submitGuestbookMessage(
  guestName: string,
  message: string
): Promise<ApiResult<GuestbookMessage>> {
  if (!API_BASE) {
    return {
      ok: false,
      backendConfigured: false,
      error:
        'خدمة حفظ التهاني تتطلب ربط الخادم الخلفي (VITE_API_BASE_URL) لتخزين الرسائل فعلياً.',
    };
  }

  try {
    const res = await fetch(`${API_BASE}/api/guestbook`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        guestName: sanitizeInput(guestName),
        message: sanitizeInput(message),
      }),
    });

    if (!res.ok) {
      const body = await res.json().catch(() => null);
      return {
        ok: false,
        backendConfigured: true,
        error: body?.message || 'لم يتم حفظ الرسالة. يرجى المحاولة مرة أخرى.',
      };
    }

    const saved = (await res.json()) as GuestbookMessage;
    return { ok: true, data: saved, backendConfigured: true };
  } catch {
    return {
      ok: false,
      backendConfigured: true,
      error: 'تعذر الاتصال بالخادم. تأكد من اتصالك بالإنترنت وحاول مجدداً.',
    };
  }
}

export async function submitRsvp(payload: RsvpPayload): Promise<ApiResult<{ id: string }>> {
  if (!API_BASE) {
    return {
      ok: false,
      backendConfigured: false,
      error:
        'خدمة تأكيد الحضور تتطلب ربط الخادم الخلفي (VITE_API_BASE_URL) لحفظ الردود بشكل دائم وآمن.',
    };
  }

  try {
    const res = await fetch(`${API_BASE}/api/rsvp`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        ...payload,
        guestName: sanitizeInput(payload.guestName),
        notes: payload.notes ? sanitizeInput(payload.notes) : '',
      }),
    });

    if (!res.ok) {
      const body = await res.json().catch(() => null);
      return {
        ok: false,
        backendConfigured: true,
        error: body?.message || 'تعذر حفظ تأكيد الحضور حالياً. يرجى المحاولة لاحقاً.',
      };
    }

    const saved = (await res.json()) as { id: string };
    return { ok: true, data: saved, backendConfigured: true };
  } catch {
    return {
      ok: false,
      backendConfigured: true,
      error: 'تعذر الاتصال بالخادم أثناء إرسال ردك. يرجى المحاولة لاحقاً.',
    };
  }
}
