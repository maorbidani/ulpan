import { MessageCircle, Phone } from 'lucide-react';
import {
  STUDIO_PHONE_DISPLAY,
  STUDIO_TEL_HREF,
  STUDIO_WHATSAPP_NUMBER,
} from '../data/studioData';

export function FloatingContact() {
  return (
    <div className="fixed bottom-4 left-4 z-40 flex items-center gap-2 rounded-full border border-white/15 bg-[#130F1D]/95 p-1.5 shadow-lg backdrop-blur-md">
      <a
        href={STUDIO_TEL_HREF}
        aria-label={`חיוג לאולפן ${STUDIO_PHONE_DISPLAY}`}
        className="inline-flex h-10 items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 text-xs font-bold text-[#F7F4FA] whitespace-nowrap transition-colors hover:bg-white/[0.1]"
      >
        <Phone className="h-4 w-4 text-[#E5B85C]" aria-hidden="true" />
        <span className="font-mono-num hidden sm:inline" dir="ltr">
          {STUDIO_PHONE_DISPLAY}
        </span>
        <span className="sm:hidden">חייגו</span>
      </a>

      <a
        href={`https://wa.me/${STUDIO_WHATSAPP_NUMBER}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="וואטסאפ ישיר לעדי בנימין"
        className="inline-flex h-10 items-center gap-2 rounded-full bg-[#25D366] px-4 text-xs font-extrabold text-[#08070C] whitespace-nowrap transition-opacity hover:opacity-95"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        <span>וואטסאפ</span>
      </a>
    </div>
  );
}
