import { ArrowLeft, Expand, X } from 'lucide-react';
import { useState } from 'react';
import { ServiceOption } from '../data/studioData';

interface ServicesSectionProps {
  onSelectService: (service: ServiceOption) => void;
}

const PRIVATE_EVENT_ITEMS = [
  {
    title: 'שיר לבת ובר מצווה',
    detail: 'שירי כניסה מרגשים, קליפים ושיר תודה למשפחה עם ליווי צמוד.',
  },
  {
    title: 'שיר חתן ורגעי חופה',
    detail: 'ביצוע חם ומדויק שמעניק ביטחון מלא ברגע הגדול בחופה.',
  },
  {
    title: 'שיר לאחות, דואטים והפקות משפחתיות',
    detail: 'שילוב קולות והרמוניות לכל המשפחה באווירה סבלנית ומשוחררת.',
  },
  {
    title: 'תיקוני זיופים וסאונד ברמה הגבוהה ביותר',
    detail: 'ליווי מוזיקלי אישי, עריכת קול טבעית, מיקס ומאסטרינג מקצועי.',
  },
];

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string } | null>(null);
  const [imgErrorEvents, setImgErrorEvents] = useState(false);
  const [imgErrorOperators, setImgErrorOperators] = useState(false);

  return (
    <section id="services" className="border-b border-white/[0.06] bg-[#0B0912] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#E5B85C]">מסלולים ושירותים</p>
          <h2
            className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[#F7F4FA] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            שני מסלולי הפקה ייעודיים — למשפחות ולמפעילות
          </h2>
          <p className="mt-3 text-base text-[#B3ACC2]">
            בין אם אתם מתכוננים לאירוע משפחתי חד-פעמי ובין אם את מחפשת שיר מקורי ומדויק
            לפעילות עם ילדים — בנינו עבורכם תהליך קצר, אישי ומקצועי.
          </p>
        </div>

        {/* Track 01: Private Events */}
        <div className="mt-10 rounded-2xl border border-white/[0.08] bg-[#130F1D] p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <p className="text-sm font-bold text-[#E5B85C]">01. מסלול אירועים פרטיים</p>
                <h3
                  className="font-display mt-2 text-2xl font-extrabold text-[#F7F4FA] sm:text-3xl"
                  style={{ textWrap: 'balance' }}
                >
                  הקלטת שירים לאירועים באווירה נעימה וסבלנות מלאה
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#B3ACC2]">
                  גם אם זו הפעם הראשונה שלכם מול מיקרופון אולפן, עדי מלווה אתכם צעד אחר
                  צעד עם הדרכה קולית, ליווי מוזיקלי, תיקוני זיופים מדויקים ותוצאה שנשמעת
                  כמו הפקת אולפן אמיתית.
                </p>

                <div className="mt-7 grid grid-cols-1 gap-x-6 gap-y-5 border-t border-white/[0.08] pt-6 sm:grid-cols-2">
                  {PRIVATE_EVENT_ITEMS.map((item) => (
                    <div key={item.title}>
                      <h4 className="font-display text-base font-bold text-[#F7F4FA]">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-sm leading-relaxed text-[#B3ACC2]">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onSelectService('בת / בר מצווה')}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#E5B85C] px-6 py-3 text-sm font-bold text-[#08070C] whitespace-nowrap shrink-0 transition-colors hover:bg-[#F0C975]"
                >
                  <span>התאמת שיר לאירוע</span>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="text-xs text-[#B3ACC2]">
                  יחס אישי · הקלטות בנתיבות · מתאים גם לחסרי ניסיון בשירה
                </span>
              </div>
            </div>

            {/* Authentic Studio Flyer Preview */}
            <div className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0B0912] p-3">
                {!imgErrorEvents ? (
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxImage({
                        src: '/assets/aistudio/Screenshot_20261202_135356_WhatsAppBusiness_06861601.jpg',
                        alt: 'אולפן הקלטות Adigal Studio בנתיבות - הקלטת שירים לאירועים מיוחדים',
                      })
                    }
                    className="group relative block h-full min-h-[320px] w-full overflow-hidden rounded-lg text-right"
                    aria-label="הגדל תמונת גלוית האולפן"
                  >
                    <img
                      src="/assets/aistudio/Screenshot_20261202_135356_WhatsAppBusiness_06861601.jpg"
                      alt="אולפן הקלטות Adigal Studio בנתיבות - הקלטת שירים לאירועים, בת מצווה, בר מצווה, חתנים ומשפחה"
                      referrerPolicy="no-referrer"
                      onError={() => setImgErrorEvents(true)}
                      className="h-full max-h-[430px] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-4">
                      <div>
                        <p className="text-sm font-bold text-[#F7F4FA]">מתוך הפקות האולפן בנתיבות</p>
                        <p className="text-xs text-[#E5B85C]">לחצו להגדלה</p>
                      </div>
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-black/60 text-[#F7F4FA]">
                        <Expand className="h-4 w-4" />
                      </span>
                    </div>
                  </button>
                ) : (
                  <div className="flex min-h-[320px] flex-col items-center justify-center rounded-lg bg-gradient-to-br from-[#1B1429] to-[#0E0A16] p-6 text-center">
                    <p className="font-display text-lg font-bold text-[#E5B85C]">Adigal Studio</p>
                    <p className="mt-2 text-sm text-[#B3ACC2]">
                      הקלטת שירים לבת ובר מצווה, חתנים והפקות משפחתיות בנתיבות
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Track 02: Prominent Dedicated Banner for Operators & Rhythmic Teachers */}
        <div className="mt-8 rounded-2xl border border-[#E84A8A]/35 bg-gradient-to-bl from-[#241129] via-[#170F22] to-[#120D1A] p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <p className="text-sm font-bold text-[#E84A8A]">
                  02. מסלול ייעודי למפעילות וריתמיקאיות
                </p>
                <h3
                  className="font-display mt-2 text-2xl font-extrabold text-[#F7F4FA] sm:text-3xl"
                  style={{ textWrap: 'balance' }}
                >
                  ריתמיקאית? מפעילה? צריכה דיקלום או שיר לפעילות?
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#E3DCEA]">
                  במקום להסתפק בשירים כלליים שלא יושבים בדיוק על המפגש שלך — אנחנו
                  כותבים ומלחינים שירים ודיקלומים מותאמים אישית לנושא, לקצב ולגיל הילדים
                  בפעילות שלך.
                </p>

                {/* Highlighted Price Block */}
                <div className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-2 rounded-xl border border-[#E5B85C]/30 bg-[#0B0812]/80 px-5 py-4">
                  <span className="text-sm font-medium text-[#B3ACC2]">מחיר מיוחד למפעילות וריתמיקאיות:</span>
                  <span className="font-display text-2xl font-extrabold text-[#E5B85C] tabular-nums sm:text-3xl">
                    40 עד 50 ₪ לשיר
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-4 text-sm text-[#B3ACC2] sm:grid-cols-2">
                  <div className="border-t border-white/[0.08] pt-3">
                    <p className="font-bold text-[#F7F4FA]">כתיבה והלחנה מאפס</p>
                    <p className="mt-1">דיקלומים קצביים, שירי נושא, חגים, תנועה והפעלות.</p>
                  </div>
                  <div className="border-t border-white/[0.08] pt-3">
                    <p className="font-bold text-[#F7F4FA]">אספקה מהירה ומוכנה להפעלה</p>
                    <p className="mt-1">קובץ שמע חד וברור שנשמע מצוין בכל מערכת הגברה.</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onSelectService('ריתמיקאית / מפעילה')}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#E84A8A] px-6 py-3 text-sm font-bold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#F25D99]"
                >
                  <span>הזמנת שיר לפעילות</span>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="text-xs text-[#B3ACC2]">
                  שיר מדויק בשבילך · משלוח מהיר
                </span>
              </div>
            </div>

            {/* Authentic Operators Flyer Preview */}
            <div className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0B0912] p-3">
                {!imgErrorOperators ? (
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxImage({
                        src: '/assets/aistudio/Screenshot_20261202_135412_WhatsAppBusiness_9a372597.jpg',
                        alt: 'כתיבת והלחנת שירים למפעילות וריתמיקאיות - 40 עד 50 ש״ח לשיר - עדי בנימין',
                      })
                    }
                    className="group relative block h-full min-h-[320px] w-full overflow-hidden rounded-lg text-right"
                    aria-label="הגדל מודעת שירים לריתמיקאיות ומפעילות"
                  >
                    <img
                      src="/assets/aistudio/Screenshot_20261202_135412_WhatsAppBusiness_9a372597.jpg"
                      alt="ריתמיקאית? מפעילה? כתיבת והלחנת שירים לפעילות במחיר 40 עד 50 ש״ח לשיר - עדי בנימין"
                      referrerPolicy="no-referrer"
                      onError={() => setImgErrorOperators(true)}
                      className="h-full max-h-[430px] w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-4">
                      <div>
                        <p className="text-sm font-bold text-[#F7F4FA]">מסלול ריתמיקאיות ומפעילות</p>
                        <p className="text-xs text-[#E84A8A]">לחצו להגדלה</p>
                      </div>
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-black/60 text-[#F7F4FA]">
                        <Expand className="h-4 w-4" />
                      </span>
                    </div>
                  </button>
                ) : (
                  <div className="flex min-h-[320px] flex-col items-center justify-center rounded-lg bg-gradient-to-br from-[#28112D] to-[#110918] p-6 text-center">
                    <p className="font-display text-lg font-bold text-[#E84A8A]">
                      שירים מדויקים לפעילות שלך
                    </p>
                    <p className="mt-2 text-sm text-[#B3ACC2]">40 עד 50 ₪ לשיר · עדי בנימין</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.alt}
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] max-w-2xl overflow-hidden rounded-2xl border border-white/15 bg-[#120E1B] p-2"
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              aria-label="סגור תצוגה מוגדלת"
              className="absolute top-4 left-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/75 text-white transition-colors hover:bg-black"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={lightboxImage.src}
              alt={lightboxImage.alt}
              referrerPolicy="no-referrer"
              className="max-h-[84vh] w-auto rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
