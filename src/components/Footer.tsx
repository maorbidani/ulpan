import { MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  STUDIO_PHONE_DISPLAY,
  STUDIO_TEL_HREF,
  STUDIO_WHATSAPP_NUMBER,
} from '../data/studioData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-[#060509] pb-20 pt-14 sm:pb-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 border-b border-white/[0.08] pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-extrabold text-[#F7F4FA]">
              Adigal Studio — עדי בנימין
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#B3ACC2]">
              אולפן הקלטות מקצועי בנתיבות. הופכים כל רגע מיוחד לשיר מהלב — הפקות אירועים,
              בת ובר מצווה, חתנים, משפחות וכתיבה והלחנת שירים למפעילות וריתמיקאיות.
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-bold text-[#E5B85C]">פרטי התקשרות</h3>
            <ul className="mt-4 space-y-3 text-sm text-[#E7E1F0]">
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#E5B85C]" aria-hidden="true" />
                <span>נתיבות (אולפן בתיאום מראש)</span>
              </li>
              <li>
                <a
                  href={STUDIO_TEL_HREF}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#E5B85C]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#E5B85C]" aria-hidden="true" />
                  <span className="font-mono-num" dir="ltr">
                    {STUDIO_PHONE_DISPLAY}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${STUDIO_WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#E5B85C]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#E5B85C]" aria-hidden="true" />
                  <span>שליחת הודעה בוואטסאפ</span>
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-bold text-[#E5B85C]">ניווט מהיר</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#B3ACC2]">
              <li>
                <a href="#showcase" className="transition-colors hover:text-[#F7F4FA]">
                  דוגמאות שמע
                </a>
              </li>
              <li>
                <a href="#services" className="transition-colors hover:text-[#F7F4FA]">
                  מסלולים ושירותים
                </a>
              </li>
              <li>
                <a href="#matcher" className="transition-colors hover:text-[#F7F4FA]">
                  שאלון התאמת שיר
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 text-xs text-[#8A829B] sm:flex-row sm:items-center">
          <p>© {currentYear} Adigal Studio — עדי בנימין. כל הזכויות שמורות.</p>
          <p>נתיבות · כי כל רגע שלך שיר מהלב</p>
        </div>
      </div>
    </footer>
  );
}
