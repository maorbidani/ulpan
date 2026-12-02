import { Check, Copy, ExternalLink, MessageCircle } from 'lucide-react';
import { FormEvent, useMemo, useState } from 'react';
import {
  LYRICS_OPTIONS,
  LyricsOption,
  PERFORMER_OPTIONS,
  PerformersOption,
  SERVICE_OPTIONS,
  STUDIO_WHATSAPP_NUMBER,
  ServiceOption,
} from '../data/studioData';

interface WhatsAppMatcherProps {
  selectedService: ServiceOption;
  onChangeService: (service: ServiceOption) => void;
}

export function WhatsAppMatcher({
  selectedService,
  onChangeService,
}: WhatsAppMatcherProps) {
  const [performers, setPerformers] = useState<PerformersOption>('סולו');
  const [lyricsStatus, setLyricsStatus] = useState<LyricsOption>('צריך עזרה בבחירת שיר');
  const [fullName, setFullName] = useState('');
  const [nameError, setNameError] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const summaryMessage = useMemo(() => {
    const cleanName = fullName.trim() || 'לקוח/ה';
    return [
      `היי עדי, אשמח להצעה והתאמת שיר ב-Adigal Studio!`,
      `שם מלא: ${cleanName}`,
      `סוג השירות: ${selectedService}`,
      `כמות מבצעים: ${performers}`,
      `מצב הטקסט: ${lyricsStatus}`,
    ].join('\n');
  }, [fullName, selectedService, performers, lyricsStatus]);

  const whatsappUrl = useMemo(() => {
    return `https://wa.me/${STUDIO_WHATSAPP_NUMBER}?text=${encodeURIComponent(summaryMessage)}`;
  }, [summaryMessage]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setNameError('אנא הזינו שם מלא כדי שנוכל לפנות אליכם בוואטסאפ.');
      setSubmittedUrl(null);
      return;
    }

    setNameError('');
    setSubmittedUrl(whatsappUrl);

    // Navigate cleanly via temporary anchor element (avoids window.open)
    const link = document.createElement('a');
    link.href = whatsappUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard may be restricted in some preview frames; link fallback remains visible
    }
  };

  return (
    <section id="matcher" className="border-b border-white/[0.06] bg-[#08070C] py-16 sm:py-22">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Left/Right Intro & Live Summary */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#E5B85C]">שאלון אפיון מהיר</p>
            <h2
              className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[#F7F4FA] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              בואו נתאים לכם שיר ב־30 שניות
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#B3ACC2]">
              סמנו את הפרטים הקצרים כאן, והמערכת תכין עבורכם הודעת וואטסאפ מסודרת
              ישירות לעדי בנימין — בלי לחכות ובלי שיחות התייעצות ארוכות.
            </p>

            {/* Live Message Preview */}
            <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#130F1D] p-5">
              <div className="flex items-center justify-between gap-2 border-b border-white/[0.07] pb-3">
                <span className="text-xs font-bold text-[#E5B85C]">תצוגה מקדימה להודעה</span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B3ACC2] transition-colors hover:text-[#F7F4FA]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#E5B85C]" />
                      <span>הועתק</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>העתק טקסט</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="mt-3 whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#E7E1F0]">
                {summaryMessage}
              </pre>
            </div>
          </div>

          {/* Interactive Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-white/[0.09] bg-[#130F1D] p-6 sm:p-8"
            >
              {/* 1. Service Type */}
              <fieldset>
                <legend className="font-display text-base font-bold text-[#F7F4FA]">
                  1. סוג השירות
                </legend>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {SERVICE_OPTIONS.map((option) => {
                    const active = selectedService === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => {
                          onChangeService(option);
                          setSubmittedUrl(null);
                        }}
                        aria-pressed={active}
                        className={`flex min-h-[46px] items-center justify-between rounded-xl border px-4 py-3 text-sm font-semibold whitespace-nowrap transition-all duration-150 ${
                          active
                            ? 'border-[#E5B85C] bg-[#E5B85C]/15 text-[#F7F4FA]'
                            : 'border-white/[0.08] bg-[#0B0912] text-[#B3ACC2] hover:border-white/20 hover:text-[#F7F4FA]'
                        }`}
                      >
                        <span>{option}</span>
                        {active && <Check className="h-4 w-4 text-[#E5B85C]" aria-hidden="true" />}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* 2. Number of Performers */}
              <fieldset className="mt-7">
                <legend className="font-display text-base font-bold text-[#F7F4FA]">
                  2. כמות מבצעים
                </legend>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {PERFORMER_OPTIONS.map((option) => {
                    const active = performers === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => {
                          setPerformers(option);
                          setSubmittedUrl(null);
                        }}
                        aria-pressed={active}
                        className={`flex min-h-[46px] items-center justify-between rounded-xl border px-4 py-3 text-sm font-semibold whitespace-nowrap transition-all duration-150 ${
                          active
                            ? 'border-[#E5B85C] bg-[#E5B85C]/15 text-[#F7F4FA]'
                            : 'border-white/[0.08] bg-[#0B0912] text-[#B3ACC2] hover:border-white/20 hover:text-[#F7F4FA]'
                        }`}
                      >
                        <span>{option}</span>
                        {active && <Check className="h-4 w-4 text-[#E5B85C]" aria-hidden="true" />}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* 3. Lyrics Status */}
              <fieldset className="mt-7">
                <legend className="font-display text-base font-bold text-[#F7F4FA]">
                  3. מצב הטקסט
                </legend>
                <div className="mt-3 grid grid-cols-1 gap-2.5">
                  {LYRICS_OPTIONS.map((option) => {
                    const active = lyricsStatus === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => {
                          setLyricsStatus(option);
                          setSubmittedUrl(null);
                        }}
                        aria-pressed={active}
                        className={`flex min-h-[46px] items-center justify-between rounded-xl border px-4 py-3 text-sm font-semibold transition-all duration-150 ${
                          active
                            ? 'border-[#E5B85C] bg-[#E5B85C]/15 text-[#F7F4FA]'
                            : 'border-white/[0.08] bg-[#0B0912] text-[#B3ACC2] hover:border-white/20 hover:text-[#F7F4FA]'
                        }`}
                      >
                        <span>{option}</span>
                        {active && <Check className="h-4 w-4 text-[#E5B85C]" aria-hidden="true" />}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* 4. Full Name */}
              <div className="mt-7">
                <label
                  htmlFor="matcher-fullname"
                  className="font-display block text-base font-bold text-[#F7F4FA]"
                >
                  4. שם מלא
                </label>
                <input
                  id="matcher-fullname"
                  type="text"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (nameError) setNameError('');
                    setSubmittedUrl(null);
                  }}
                  placeholder="לדוגמה: שירה כהן"
                  autoComplete="name"
                  className={`mt-2.5 w-full rounded-xl border bg-[#0B0912] px-4 py-3.5 text-base text-[#F7F4FA] placeholder-[#7B738C] transition-colors focus:outline-none ${
                    nameError
                      ? 'border-[#E84A8A] focus:border-[#E84A8A]'
                      : 'border-white/[0.12] focus:border-[#E5B85C]'
                  }`}
                />
                {nameError && (
                  <p role="alert" className="mt-2 text-sm font-medium text-[#F47AA8]">
                    {nameError}
                  </p>
                )}
              </div>

              {/* Submit Action */}
              <div className="mt-8">
                <button
                  type="submit"
                  className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#E5B85C] px-6 py-3.5 text-base font-extrabold text-[#08070C] transition-colors duration-150 hover:bg-[#F0C975]"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  <span>שלחו לי הצעה בוואטסאפ</span>
                </button>
              </div>

              {/* Confirmation / Direct Link Fallback */}
              {submittedUrl && (
                <div
                  role="status"
                  className="mt-5 flex flex-col items-start justify-between gap-3 rounded-xl border border-[#E5B85C]/40 bg-[#1B1526] p-4 sm:flex-row sm:items-center"
                >
                  <div className="text-sm text-[#F7F4FA]">
                    <p className="font-bold">ההודעה מוכנה לשליחה בוואטסאפ</p>
                    <p className="text-xs text-[#B3ACC2]">
                      אם החלון לא נפתח אוטומטית, לחצו על הקישור הישיר:
                    </p>
                  </div>
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-4 py-2.5 text-sm font-bold text-[#08070C] whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
                  >
                    <span>פתיחת וואטסאפ</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
