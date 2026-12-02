export type CategoryId = 'mitzvah' | 'grooms_family' | 'operators';

export type ServiceOption =
  | 'בת / בר מצווה'
  | 'אירוע משפחתי'
  | 'חתונה / שיר חתן'
  | 'ריתמיקאית / מפעילה';

export type PerformersOption = 'סולו' | 'דואט' | 'קבוצה / משפחה';

export type LyricsOption =
  | 'יש לי כבר שיר ומילים'
  | 'צריך עזרה בבחירת שיר'
  | 'צריך כתיבת מילים מאפס';

export interface AudioTrack {
  id: string;
  category: CategoryId;
  title: string;
  performerLabel: string;
  styleLabel: string;
  description: string;
  durationSec: number;
  bpm: number;
  hasBeat: boolean;
  mood: 'warm' | 'celebration' | 'playful';
  chords: number[][];
  melody: { step: number; freq: number; len: number }[];
  waveform: number[];
  suggestedService: ServiceOption;
}

export interface CategoryTab {
  id: CategoryId;
  label: string;
  subtitle: string;
}

export const STUDIO_PHONE_DISPLAY = '053-2452877';
export const STUDIO_WHATSAPP_NUMBER = '972532452877';
export const STUDIO_TEL_HREF = 'tel:0532452877';

export const CATEGORY_TABS: CategoryTab[] = [
  {
    id: 'mitzvah',
    label: 'בת / בר מצווה',
    subtitle: 'עיבודים סוחפים ומרגשים לכניסה לאולם, קליפים ושיר תודה להורים',
  },
  {
    id: 'grooms_family',
    label: 'חתנים ומשפחה',
    subtitle: 'שירי חופה וקידושין, שיר חתן מרגש, דואט אחיות והפקות משפחתיות',
  },
  {
    id: 'operators',
    label: 'שירים למפעילות וריתמיקאיות',
    subtitle: 'כתיבה והלחנה בהתאמה אישית לפעילות, דיקלומים קצביים ושירים לגני ילדים',
  },
];

// Deterministic organic waveform generator per track
function buildWaveform(seed: number, energy: number): number[] {
  const bars: number[] = [];
  for (let i = 0; i < 48; i++) {
    const waveA = Math.sin(i * 0.42 + seed) * 0.28;
    const waveB = Math.cos(i * 0.88 + seed * 1.7) * 0.2;
    const envelope = Math.sin((i / 47) * Math.PI) * 0.35 + 0.55;
    const raw = (0.42 + waveA + waveB) * envelope * energy;
    const clamped = Math.max(0.18, Math.min(0.98, Number(raw.toFixed(2))));
    bars.push(clamped);
  }
  return bars;
}

export const AUDIO_TRACKS: AudioTrack[] = [
  // Category 1: בת / בר מצווה
  {
    id: 'mitzvah-entrance',
    category: 'mitzvah',
    title: 'בראשית הדרך — שיר כניסה לבת מצווה',
    performerLabel: 'סולו מרגש',
    styleLabel: 'בלדת פופ אקוסטית',
    description: 'פתיחה רכה בפסנתר שנפתחת לפזמון עוצמתי עם ליווי קולות והרמוניות.',
    durationSec: 24,
    bpm: 92,
    hasBeat: true,
    mood: 'warm',
    // Fmaj7 - Dm7 - Bbmaj7 - Csus4
    chords: [
      [174.61, 220.0, 261.63, 329.63],
      [146.83, 220.0, 261.63, 349.23],
      [233.08, 293.66, 349.23, 440.0],
      [261.63, 349.23, 392.0, 440.0],
    ],
    melody: [
      { step: 0, freq: 523.25, len: 2 },
      { step: 2, freq: 587.33, len: 2 },
      { step: 4, freq: 659.25, len: 3 },
      { step: 7, freq: 523.25, len: 1 },
      { step: 8, freq: 587.33, len: 2 },
      { step: 10, freq: 523.25, len: 2 },
      { step: 12, freq: 440.0, len: 4 },
      { step: 16, freq: 466.16, len: 2 },
      { step: 18, freq: 523.25, len: 2 },
      { step: 20, freq: 587.33, len: 3 },
      { step: 23, freq: 659.25, len: 1 },
      { step: 24, freq: 698.46, len: 2 },
      { step: 26, freq: 659.25, len: 2 },
      { step: 28, freq: 587.33, len: 2 },
      { step: 30, freq: 523.25, len: 2 },
    ],
    waveform: buildWaveform(1.3, 0.92),
    suggestedService: 'בת / בר מצווה',
  },
  {
    id: 'mitzvah-bar',
    category: 'mitzvah',
    title: 'רגע של אור — שיר בר מצווה קצבי',
    performerLabel: 'סולו בנים',
    styleLabel: 'פופ ישראלי שמח',
    description: 'קצב שמח ומודרני שסוחף את הרחבה עם הפקה עשירה ותיקון קול טבעי.',
    durationSec: 22,
    bpm: 112,
    hasBeat: true,
    mood: 'celebration',
    // C - G - Am - F
    chords: [
      [261.63, 329.63, 392.0],
      [196.0, 246.94, 293.66],
      [220.0, 261.63, 329.63],
      [174.61, 220.0, 261.63],
    ],
    melody: [
      { step: 0, freq: 523.25, len: 1.5 },
      { step: 2, freq: 659.25, len: 1.5 },
      { step: 4, freq: 783.99, len: 2 },
      { step: 6, freq: 659.25, len: 2 },
      { step: 8, freq: 587.33, len: 2 },
      { step: 10, freq: 659.25, len: 2 },
      { step: 12, freq: 587.33, len: 2 },
      { step: 14, freq: 493.88, len: 2 },
      { step: 16, freq: 523.25, len: 2 },
      { step: 18, freq: 659.25, len: 2 },
      { step: 20, freq: 880.0, len: 2 },
      { step: 22, freq: 783.99, len: 2 },
      { step: 24, freq: 698.46, len: 2 },
      { step: 26, freq: 659.25, len: 2 },
      { step: 28, freq: 587.33, len: 2 },
      { step: 30, freq: 523.25, len: 2 },
    ],
    waveform: buildWaveform(2.7, 1.0),
    suggestedService: 'בת / בר מצווה',
  },
  {
    id: 'mitzvah-sisters',
    category: 'mitzvah',
    title: 'שיר לאחות — דואט מרגש מהלב',
    performerLabel: 'דואט אחיות',
    styleLabel: 'בלדת הרמוניות',
    description: 'שילוב קולות עדין של שתי אחיות עם עיבוד חם שנשאר כמזכרת לכל החיים.',
    durationSec: 24,
    bpm: 84,
    hasBeat: false,
    mood: 'warm',
    // G - D/F# - Em7 - Cmaj7
    chords: [
      [196.0, 246.94, 293.66, 392.0],
      [185.0, 220.0, 293.66, 369.99],
      [164.81, 246.94, 293.66, 392.0],
      [130.81, 246.94, 261.63, 329.63],
    ],
    melody: [
      { step: 0, freq: 587.33, len: 2 },
      { step: 2, freq: 659.25, len: 2 },
      { step: 4, freq: 783.99, len: 4 },
      { step: 8, freq: 739.99, len: 2 },
      { step: 10, freq: 659.25, len: 2 },
      { step: 12, freq: 587.33, len: 4 },
      { step: 16, freq: 493.88, len: 2 },
      { step: 18, freq: 587.33, len: 2 },
      { step: 20, freq: 659.25, len: 2 },
      { step: 22, freq: 783.99, len: 2 },
      { step: 24, freq: 659.25, len: 3 },
      { step: 27, freq: 587.33, len: 1 },
      { step: 28, freq: 523.25, len: 4 },
    ],
    waveform: buildWaveform(4.1, 0.85),
    suggestedService: 'בת / בר מצווה',
  },

  // Category 2: חתנים ומשפחה
  {
    id: 'groom-chuppah',
    category: 'grooms_family',
    title: 'שבועה בלב — שיר חתן מרגש לחופה',
    performerLabel: 'סולו חתן',
    styleLabel: 'חופה סימפונית',
    description: 'סאונד קולנועי חם עם פסנתר ומיתרים שמעניק ביטחון ורוך ברגע המרגש ביותר.',
    durationSec: 26,
    bpm: 78,
    hasBeat: false,
    mood: 'warm',
    // Am - F - C - G
    chords: [
      [220.0, 261.63, 329.63, 440.0],
      [174.61, 220.0, 261.63, 349.23],
      [196.0, 261.63, 329.63, 392.0],
      [196.0, 246.94, 293.66, 392.0],
    ],
    melody: [
      { step: 0, freq: 440.0, len: 2 },
      { step: 2, freq: 523.25, len: 2 },
      { step: 4, freq: 659.25, len: 4 },
      { step: 8, freq: 587.33, len: 2 },
      { step: 10, freq: 523.25, len: 2 },
      { step: 12, freq: 440.0, len: 4 },
      { step: 16, freq: 523.25, len: 2 },
      { step: 18, freq: 587.33, len: 2 },
      { step: 20, freq: 659.25, len: 2 },
      { step: 22, freq: 783.99, len: 2 },
      { step: 24, freq: 587.33, len: 4 },
      { step: 28, freq: 493.88, len: 4 },
    ],
    waveform: buildWaveform(5.5, 0.88),
    suggestedService: 'חתונה / שיר חתן',
  },
  {
    id: 'family-celebration',
    category: 'grooms_family',
    title: 'כולנו יחד — הפקה משפחתית שמחה',
    performerLabel: 'קבוצה ומשפחה',
    styleLabel: 'גרוב משפחתי חם',
    description: 'הקלטת קבוצה באווירה משוחררת וסבלנית עם איזון קולות מלא לכל בני הבית.',
    durationSec: 22,
    bpm: 108,
    hasBeat: true,
    mood: 'celebration',
    // D - A - Bm - G
    chords: [
      [146.83, 220.0, 293.66, 369.99],
      [220.0, 277.18, 329.63],
      [246.94, 293.66, 369.99],
      [196.0, 246.94, 293.66],
    ],
    melody: [
      { step: 0, freq: 587.33, len: 2 },
      { step: 2, freq: 739.99, len: 2 },
      { step: 4, freq: 880.0, len: 2 },
      { step: 6, freq: 739.99, len: 2 },
      { step: 8, freq: 659.25, len: 2 },
      { step: 10, freq: 739.99, len: 2 },
      { step: 12, freq: 659.25, len: 4 },
      { step: 16, freq: 587.33, len: 2 },
      { step: 18, freq: 659.25, len: 2 },
      { step: 20, freq: 739.99, len: 2 },
      { step: 22, freq: 587.33, len: 2 },
      { step: 24, freq: 783.99, len: 2 },
      { step: 26, freq: 739.99, len: 2 },
      { step: 28, freq: 659.25, len: 2 },
      { step: 30, freq: 587.33, len: 2 },
    ],
    waveform: buildWaveform(6.8, 0.96),
    suggestedService: 'אירוע משפחתי',
  },
  {
    id: 'family-birthday',
    category: 'grooms_family',
    title: 'מתנה לאמא — שיר יום הולדת מהילדים',
    performerLabel: 'דואט / משפחה',
    styleLabel: 'אקוסטי מלטף',
    description: 'מילים אישיות על לחן מוכר או מקורי, בהפקה עדינה שמביאה דמעות של אושר.',
    durationSec: 24,
    bpm: 88,
    hasBeat: true,
    mood: 'warm',
    // C - Em - F - G
    chords: [
      [130.81, 261.63, 329.63, 392.0],
      [164.81, 246.94, 329.63, 392.0],
      [174.61, 220.0, 261.63, 349.23],
      [196.0, 246.94, 293.66, 392.0],
    ],
    melody: [
      { step: 0, freq: 659.25, len: 2 },
      { step: 2, freq: 587.33, len: 2 },
      { step: 4, freq: 523.25, len: 4 },
      { step: 8, freq: 493.88, len: 2 },
      { step: 10, freq: 523.25, len: 2 },
      { step: 12, freq: 659.25, len: 4 },
      { step: 16, freq: 698.46, len: 2 },
      { step: 18, freq: 659.25, len: 2 },
      { step: 20, freq: 587.33, len: 2 },
      { step: 22, freq: 523.25, len: 2 },
      { step: 24, freq: 587.33, len: 4 },
      { step: 28, freq: 783.99, len: 4 },
    ],
    waveform: buildWaveform(8.2, 0.89),
    suggestedService: 'אירוע משפחתי',
  },

  // Category 3: שירים למפעילות וריתמיקאיות
  {
    id: 'operator-circle',
    category: 'operators',
    title: 'בוקר טוב במעגל — שיר פתיחה לריתמיקה',
    performerLabel: 'קול ברור ודיקלום',
    styleLabel: 'קצבי למפגש בוקר',
    description: 'מקצב מדויק וקליט להפעלת ילדים עם עצירות מתוזמנות למחיאות כפיים ותנועה.',
    durationSec: 20,
    bpm: 118,
    hasBeat: true,
    mood: 'playful',
    // C - F - G - C
    chords: [
      [261.63, 329.63, 392.0],
      [174.61, 220.0, 261.63],
      [196.0, 246.94, 293.66],
      [261.63, 329.63, 392.0],
    ],
    melody: [
      { step: 0, freq: 523.25, len: 1 },
      { step: 1, freq: 523.25, len: 1 },
      { step: 2, freq: 659.25, len: 2 },
      { step: 4, freq: 783.99, len: 2 },
      { step: 6, freq: 659.25, len: 2 },
      { step: 8, freq: 698.46, len: 1.5 },
      { step: 10, freq: 880.0, len: 1.5 },
      { step: 12, freq: 698.46, len: 2 },
      { step: 14, freq: 587.33, len: 2 },
      { step: 16, freq: 587.33, len: 1 },
      { step: 17, freq: 659.25, len: 1 },
      { step: 18, freq: 783.99, len: 2 },
      { step: 20, freq: 659.25, len: 2 },
      { step: 22, freq: 587.33, len: 2 },
      { step: 24, freq: 523.25, len: 2 },
      { step: 26, freq: 659.25, len: 2 },
      { step: 28, freq: 783.99, len: 2 },
      { step: 30, freq: 523.25, len: 2 },
    ],
    waveform: buildWaveform(9.4, 0.98),
    suggestedService: 'ריתמיקאית / מפעילה',
  },
  {
    id: 'operator-rhyme',
    category: 'operators',
    title: 'דיקלום עונות השנה — שיר נושא לגן',
    performerLabel: 'כתיבה והלחנה מקורית',
    styleLabel: 'דיקלום מוזיקלי',
    description: 'מעברים חדים וברורים בין בתים לפזמון, מותאם במיוחד לפעילות גנים והצגות.',
    durationSec: 21,
    bpm: 110,
    hasBeat: true,
    mood: 'playful',
    // F - Bb - C7 - F
    chords: [
      [174.61, 220.0, 261.63],
      [233.08, 293.66, 349.23],
      [261.63, 329.63, 392.0, 466.16],
      [174.61, 220.0, 261.63],
    ],
    melody: [
      { step: 0, freq: 698.46, len: 2 },
      { step: 2, freq: 659.25, len: 1 },
      { step: 3, freq: 587.33, len: 1 },
      { step: 4, freq: 523.25, len: 2 },
      { step: 6, freq: 698.46, len: 2 },
      { step: 8, freq: 587.33, len: 2 },
      { step: 10, freq: 698.46, len: 2 },
      { step: 12, freq: 783.99, len: 2 },
      { step: 14, freq: 587.33, len: 2 },
      { step: 16, freq: 523.25, len: 1.5 },
      { step: 18, freq: 587.33, len: 1.5 },
      { step: 20, freq: 659.25, len: 2 },
      { step: 22, freq: 783.99, len: 2 },
      { step: 24, freq: 698.46, len: 2 },
      { step: 26, freq: 659.25, len: 2 },
      { step: 28, freq: 587.33, len: 2 },
      { step: 30, freq: 698.46, len: 2 },
    ],
    waveform: buildWaveform(11.1, 0.94),
    suggestedService: 'ריתמיקאית / מפעילה',
  },
  {
    id: 'operator-movement',
    category: 'operators',
    title: 'קופצים לגובה — שיר תנועה ואביזרים',
    performerLabel: 'פלייבק + שירה נקייה',
    styleLabel: 'אנרגטי להפעלה',
    description: 'מנגינה מדבקת לשימוש עם מטפחות, חישוקים או כדורים — בדיוק לפעילות שלך.',
    durationSec: 20,
    bpm: 124,
    hasBeat: true,
    mood: 'playful',
    // G - C - D - G
    chords: [
      [196.0, 246.94, 293.66],
      [261.63, 329.63, 392.0],
      [293.66, 369.99, 440.0],
      [196.0, 246.94, 293.66],
    ],
    melody: [
      { step: 0, freq: 783.99, len: 1 },
      { step: 1, freq: 783.99, len: 1 },
      { step: 2, freq: 880.0, len: 2 },
      { step: 4, freq: 987.77, len: 2 },
      { step: 6, freq: 783.99, len: 2 },
      { step: 8, freq: 1046.5, len: 2 },
      { step: 10, freq: 987.77, len: 2 },
      { step: 12, freq: 880.0, len: 2 },
      { step: 14, freq: 783.99, len: 2 },
      { step: 16, freq: 587.33, len: 2 },
      { step: 18, freq: 739.99, len: 2 },
      { step: 20, freq: 880.0, len: 2 },
      { step: 22, freq: 739.99, len: 2 },
      { step: 24, freq: 783.99, len: 2 },
      { step: 26, freq: 880.0, len: 2 },
      { step: 28, freq: 987.77, len: 2 },
      { step: 30, freq: 783.99, len: 2 },
    ],
    waveform: buildWaveform(13.6, 0.99),
    suggestedService: 'ריתמיקאית / מפעילה',
  },
];

export const SERVICE_OPTIONS: ServiceOption[] = [
  'בת / בר מצווה',
  'אירוע משפחתי',
  'חתונה / שיר חתן',
  'ריתמיקאית / מפעילה',
];

export const PERFORMER_OPTIONS: PerformersOption[] = [
  'סולו',
  'דואט',
  'קבוצה / משפחה',
];

export const LYRICS_OPTIONS: LyricsOption[] = [
  'יש לי כבר שיר ומילים',
  'צריך עזרה בבחירת שיר',
  'צריך כתיבת מילים מאפס',
];
