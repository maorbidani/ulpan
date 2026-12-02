import { ArrowLeft, Pause, Play, Volume2 } from 'lucide-react';
import { useState } from 'react';
import {
  AUDIO_TRACKS,
  AudioTrack,
  CATEGORY_TABS,
  CategoryId,
  ServiceOption,
} from '../data/studioData';
import { AudioState, audioEngine, formatTime } from '../utils/audioEngine';

interface AudioShowcaseProps {
  audioState: AudioState;
  onSelectServiceForTrack: (service: ServiceOption) => void;
}

export function AudioShowcase({
  audioState,
  onSelectServiceForTrack,
}: AudioShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('mitzvah');

  const activeTabMeta = CATEGORY_TABS.find((t) => t.id === activeCategory)!;
  const visibleTracks = AUDIO_TRACKS.filter((track) => track.category === activeCategory);

  const handleWaveformClick = (
    e: React.MouseEvent<HTMLDivElement>,
    track: AudioTrack
  ) => {
    const rect = e.currentTarget.getBoundingClientRect();
    // In RTL, clicking right-to-left or left-to-right: calculate visual ratio from right edge in RTL
    const isRtl = document.documentElement.dir === 'rtl';
    const clickX = isRtl ? rect.right - e.clientX : e.clientX - rect.left;
    const ratio = Math.max(0, Math.min(1, clickX / rect.width));
    audioEngine.seek(track, ratio * track.durationSec);
  };

  return (
    <section id="showcase" className="border-b border-white/[0.06] bg-[#08070C] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold text-[#E5B85C]">נגן דוגמאות שמע</p>
            <h2
              className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[#F7F4FA] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              הקשיבו לסאונד ולאווירה של האולפן
            </h2>
            <p className="mt-2 max-w-xl text-base text-[#B3ACC2]">
              בחרו קטגוריה ולחצו Play להאזנה לדוגמאות עיבוד והלחנה מהפקות האולפן.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-[#B3ACC2]">
            <Volume2 className="h-4 w-4 text-[#E5B85C]" aria-hidden="true" />
            <span>לחצו על גל הקול כדי לקפוץ לכל נקודה בשיר</span>
          </div>
        </div>

        {/* Category Segmented Tabs */}
        <div
          role="tablist"
          aria-label="קטגוריות דוגמאות שמע"
          className="mt-8 flex flex-wrap gap-2 rounded-xl border border-white/[0.08] bg-[#110D19] p-1.5"
        >
          {CATEGORY_TABS.map((tab) => {
            const isActive = tab.id === activeCategory;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(tab.id)}
                className={`flex-1 min-w-[160px] rounded-lg px-4 py-2.5 text-sm font-bold whitespace-nowrap shrink-0 transition-all duration-150 ${
                  isActive
                    ? 'bg-[#E5B85C] text-[#08070C]'
                    : 'text-[#B3ACC2] hover:bg-white/[0.05] hover:text-[#F7F4FA]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <p className="mt-4 text-sm text-[#B3ACC2]">{activeTabMeta.subtitle}</p>

        {/* Track Cards */}
        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {visibleTracks.map((track) => {
            const isCurrent = audioState.currentTrackId === track.id;
            const isPlaying = isCurrent && audioState.isPlaying;
            const currentTime = isCurrent ? audioState.currentTime : 0;
            const progress = track.durationSec > 0 ? currentTime / track.durationSec : 0;

            return (
              <article
                key={track.id}
                className={`flex flex-col justify-between rounded-2xl border p-5 transition-colors duration-150 ${
                  isCurrent
                    ? 'border-[#E5B85C]/50 bg-[#171224]'
                    : 'border-white/[0.08] bg-[#130F1D] hover:border-white/[0.16]'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => audioEngine.toggleTrack(track)}
                      aria-label={isPlaying ? `השהה ${track.title}` : `נגן ${track.title}`}
                      className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full transition-transform duration-150 active:scale-95 ${
                        isPlaying
                          ? 'bg-[#E84A8A] text-white'
                          : 'bg-[#E5B85C] text-[#08070C] hover:bg-[#F0C975]'
                      }`}
                    >
                      {isPlaying ? (
                        <Pause className="h-5 w-5 fill-current" />
                      ) : (
                        <Play className="h-5 w-5 fill-current translate-x-[1px]" />
                      )}
                    </button>

                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-base font-bold leading-snug text-[#F7F4FA]">
                        {track.title}
                      </h3>
                      {/* Unboxed clean metadata (zero pills) */}
                      <p className="mt-1 text-xs text-[#B3ACC2]">
                        {track.performerLabel} · {track.styleLabel}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#B3ACC2]">
                    {track.description}
                  </p>
                </div>

                {/* Interactive Waveform & Time */}
                <div className="mt-6">
                  <div
                    role="slider"
                    tabIndex={0}
                    aria-label={`התקדמות השיר ${track.title}`}
                    aria-valuemin={0}
                    aria-valuemax={track.durationSec}
                    aria-valuenow={Math.round(currentTime)}
                    onClick={(e) => handleWaveformClick(e, track)}
                    onKeyDown={(e) => {
                      if (e.key === 'ArrowLeft') {
                        audioEngine.seek(track, currentTime + 2);
                      } else if (e.key === 'ArrowRight') {
                        audioEngine.seek(track, currentTime - 2);
                      }
                    }}
                    className="group flex h-12 cursor-pointer items-center gap-[3px] py-2"
                  >
                    {track.waveform.map((heightVal, index) => {
                      const barRatio = index / track.waveform.length;
                      const isPassed = barRatio <= progress;
                      const pulseBoost =
                        isPlaying && Math.abs(barRatio - progress) < 0.06 ? 1.15 : 1;
                      const barHeight = Math.min(100, Math.round(heightVal * 100 * pulseBoost));

                      return (
                        <span
                          key={index}
                          className={`flex-1 rounded-full transition-colors duration-100 ${
                            isPassed
                              ? isPlaying
                                ? 'bg-gradient-to-t from-[#E5B85C] to-[#E84A8A]'
                                : 'bg-[#E5B85C]'
                              : 'bg-white/[0.16] group-hover:bg-white/[0.28]'
                          }`}
                          style={{ height: `${Math.max(18, barHeight)}%` }}
                        />
                      );
                    })}
                  </div>

                  <div className="mt-2 flex items-center justify-between border-t border-white/[0.06] pt-3">
                    <span className="font-mono-num text-xs text-[#B3ACC2]">
                      {formatTime(currentTime)} / {formatTime(track.durationSec)}
                    </span>

                    <button
                      type="button"
                      onClick={() => onSelectServiceForTrack(track.suggestedService)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E5B85C] whitespace-nowrap shrink-0 transition-colors hover:text-[#F0C975]"
                    >
                      <span>רוצים שיר בסגנון הזה</span>
                      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
