import { ArrowLeft, Headphones, Pause, Play } from 'lucide-react';
import { AUDIO_TRACKS } from '../data/studioData';
import { AudioState, audioEngine, formatTime } from '../utils/audioEngine';

interface HeroProps {
  onStartMatcher: () => void;
  audioState: AudioState;
}

export function Hero({ onStartMatcher, audioState }: HeroProps) {
  const featuredTrack = AUDIO_TRACKS[0];
  const isFeaturedActive = audioState.currentTrackId === featuredTrack.id;
  const isFeaturedPlaying = isFeaturedActive && audioState.isPlaying;
  const currentTime = isFeaturedActive ? audioState.currentTime : 0;
  const progressRatio = featuredTrack.durationSec > 0 ? currentTime / featuredTrack.durationSec : 0;

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/[0.06] bg-gradient-to-b from-[#140E21] via-[#0B0812] to-[#08070C]"
    >
      {/* Subtle studio ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-1/4 h-96 w-96 rounded-full bg-[#6E2C8B]/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-10 h-72 w-72 rounded-full bg-[#E5B85C]/10 blur-[110px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-22">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Text Column */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="mb-4 text-sm font-semibold tracking-wide text-[#E5B85C]">
              Adigal Studio · עדי בנימין · נתיבות
            </p>

            <h1
              className="font-display font-extrabold leading-[1.14] tracking-tight text-[#F7F4FA]"
              style={{
                fontSize: 'clamp(2.25rem, 4.4vw, 3.75rem)',
                textWrap: 'balance',
              }}
            >
              הופכים כל רגע מיוחד לשיר מהלב
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#B3ACC2] sm:text-lg">
              אולפן הקלטות מקצועי בנתיבות – הקלטת שירים לאירועים, בת ובר מצווה, חתנים, הפקות
              משפחתיות וכתיבת שירים למפעילות
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onStartMatcher}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-[#E5B85C] px-7 py-3.5 text-base font-bold text-[#08070C] whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#F0C975] active:scale-[0.99]"
              >
                <span>בואו נתאים לכם שיר</span>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#showcase"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-6 py-3.5 text-base font-semibold text-[#F7F4FA] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#E5B85C]/40 hover:bg-white/[0.06]"
              >
                <Headphones className="h-4 w-4 text-[#E5B85C]" aria-hidden="true" />
                <span>האזינו לדוגמאות</span>
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-white/[0.08] pt-6 text-sm text-[#B3ACC2]">
              <span>יחס אישי וסבלנות מלאה</span>
              <span aria-hidden="true" className="text-[#E5B85C]">·</span>
              <span>תיקוני זיופים וסאונד ברמה הגבוהה ביותר</span>
              <span aria-hidden="true" className="text-[#E5B85C]">·</span>
              <span>ציוד הקלטה מתקדם</span>
            </div>
          </div>

          {/* Visual Focal Carrier: Dark Luxury Studio Console & Live Preview */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-white/[0.1] bg-[#130F1D]/90 p-6 sm:p-7">
              <div className="flex items-center justify-between gap-4 border-b border-white/[0.07] pb-4">
                <div>
                  <p className="text-xs font-medium text-[#B3ACC2]">טעימה מהסאונד של האולפן</p>
                  <h2 className="font-display mt-0.5 text-lg font-bold text-[#F7F4FA]">
                    חדר ההקלטות — עדי בנימין
                  </h2>
                </div>
                <span className="font-mono-num text-xs text-[#E5B85C]">48kHz / 24bit</span>
              </div>

              {/* Custom Precision Condenser Mic & Acoustic Rings Visual */}
              <div className="my-6 flex flex-col items-center justify-center py-2">
                <div className="relative flex h-44 w-44 items-center justify-center">
                  {/* Subtle acoustic rings */}
                  <div
                    className={`absolute inset-0 rounded-full border border-[#E5B85C]/20 transition-transform duration-500 ${
                      audioState.isPlaying ? 'scale-105 border-[#E5B85C]/40' : 'scale-100'
                    }`}
                  />
                  <div
                    className={`absolute inset-4 rounded-full border border-[#E84A8A]/20 transition-transform duration-500 ${
                      audioState.isPlaying ? 'scale-105 border-[#E84A8A]/45' : 'scale-100'
                    }`}
                  />
                  <div className="flex h-28 w-28 items-center justify-center rounded-full border border-white/10 bg-gradient-to-b from-[#1E172E] to-[#100C18]">
                    {/* Inline Studio Condenser Microphone SVG */}
                    <svg
                      viewBox="0 0 64 64"
                      className="h-16 w-16"
                      fill="none"
                      aria-hidden="true"
                    >
                      <defs>
                        <linearGradient id="micGold" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#F5D387" />
                          <stop offset="100%" stopColor="#C98F2C" />
                        </linearGradient>
                      </defs>
                      <rect
                        x="23"
                        y="10"
                        width="18"
                        height="26"
                        rx="9"
                        stroke="url(#micGold)"
                        strokeWidth="2.2"
                        fill="#1A1426"
                      />
                      <line x1="26" y1="18" x2="38" y2="18" stroke="#E5B85C" strokeWidth="1.4" strokeOpacity="0.6" />
                      <line x1="25" y1="23" x2="39" y2="23" stroke="#E5B85C" strokeWidth="1.4" strokeOpacity="0.6" />
                      <line x1="26" y1="28" x2="38" y2="28" stroke="#E5B85C" strokeWidth="1.4" strokeOpacity="0.6" />
                      <path
                        d="M17 27C17 35.284 23.716 42 32 42C40.284 42 47 35.284 47 27"
                        stroke="#E84A8A"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />
                      <line x1="32" y1="42" x2="32" y2="52" stroke="url(#micGold)" strokeWidth="2.2" strokeLinecap="round" />
                      <line x1="22" y1="52" x2="42" y2="52" stroke="url(#micGold)" strokeWidth="2.4" strokeLinecap="round" />
                    </svg>
                  </div>
                </div>

                {/* Live Mini Spectrum */}
                <div className="mt-4 flex h-8 items-end justify-center gap-1" aria-hidden="true">
                  {featuredTrack.waveform.slice(0, 24).map((bar, idx) => {
                    const active = isFeaturedPlaying
                      ? Math.abs((idx / 24) - progressRatio) < 0.14
                      : idx % 3 === 0;
                    return (
                      <span
                        key={idx}
                        className={`w-1 rounded-full transition-all duration-150 ${
                          isFeaturedPlaying
                            ? active
                              ? 'bg-[#E84A8A]'
                              : 'bg-[#E5B85C]/80'
                            : 'bg-white/20'
                        }`}
                        style={{
                          height: `${Math.max(20, Math.round(bar * (isFeaturedPlaying ? 100 : 65)))}%`,
                        }}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Interactive Featured Track Bar */}
              <div className="rounded-xl border border-white/[0.08] bg-[#0B0912] p-4">
                <div className="flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => audioEngine.toggleTrack(featuredTrack)}
                    aria-label={isFeaturedPlaying ? `השהה ${featuredTrack.title}` : `נגן ${featuredTrack.title}`}
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E5B85C] text-[#08070C] transition-colors hover:bg-[#F0C975]"
                  >
                    {isFeaturedPlaying ? (
                      <Pause className="h-5 w-5 fill-current" />
                    ) : (
                      <Play className="h-5 w-5 fill-current translate-x-[1px]" />
                    )}
                  </button>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-[#F7F4FA]">
                      {featuredTrack.title}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-[#B3ACC2]">
                      {featuredTrack.performerLabel} · {featuredTrack.styleLabel}
                    </p>
                  </div>

                  <span className="font-mono-num shrink-0 text-xs text-[#B3ACC2]">
                    {formatTime(currentTime)} / {formatTime(featuredTrack.durationSec)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
