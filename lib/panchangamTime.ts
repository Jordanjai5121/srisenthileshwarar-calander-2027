import { YOGA_KARANA_2027 } from './yogaKarana2027';

// Full Tamil weekday names (Sunday first), for headings and detail cards.
export const WEEKDAYS_TA_FULL = ['ஞாயிறு', 'திங்கள்', 'செவ்வாய்', 'புதன்', 'வியாழன்', 'வெள்ளி', 'சனி'];

// Convert a stored 24-hour time ("18:09:48" or "18:09") to 12-hour AM/PM ("6:09 PM").
export function formatTime12(value?: string | null): string {
  if (!value) return '';
  const match = /^(\d{1,2}):(\d{2})/.exec(value.trim());
  if (!match) return value;
  const hour24 = Number(match[1]);
  const minute = match[2];
  const suffix = hour24 >= 12 ? 'PM' : 'AM';
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return `${hour12}:${minute} ${suffix}`;
}

export function formatTimeRange12(start?: string | null, end?: string | null): string {
  if (!start) return '—';
  return end ? `${formatTime12(start)} – ${formatTime12(end)}` : formatTime12(start);
}

// Gowri Nalla Neram: standard Tamil calendar weekday table (same method as
// the Nalla Neram weekday table already stored for this calendar).
// Index 0 = Sunday. Times are 24-hour "HH:MM" and formatted for display.
const GOWRI_NALLA_NERAM: { am: [string, string]; pm: [string, string] }[] = [
  { am: ['10:30', '11:30'], pm: ['13:30', '14:30'] }, // Sunday
  { am: ['09:30', '10:30'], pm: ['19:30', '20:30'] }, // Monday
  { am: ['10:30', '11:30'], pm: ['19:30', '20:30'] }, // Tuesday
  { am: ['10:30', '11:30'], pm: ['18:30', '19:30'] }, // Wednesday
  { am: ['12:00', '13:00'], pm: ['18:30', '19:30'] }, // Thursday
  { am: ['12:30', '13:30'], pm: ['18:30', '19:30'] }, // Friday
  { am: ['10:30', '11:30'], pm: ['21:30', '22:30'] }, // Saturday
];

export function gowriNallaNeram(date: Date): { am: string; pm: string } {
  const entry = GOWRI_NALLA_NERAM[date.getDay()];
  return {
    am: formatTimeRange12(entry.am[0], entry.am[1]),
    pm: formatTimeRange12(entry.pm[0], entry.pm[1]),
  };
}

// Nokku Naal: standard Tamil panchangam classification of the 27 nakshatras
// into Mel Nokku (upward), Keezh Nokku (downward) and Sama Nokku (level), 9 each.
const MEL_NOKKU = ['ரோகிணி', 'திருவாதிரை', 'பூசம்', 'உத்திரம்', 'உத்திராடம்', 'திருவோணம்', 'அவிட்டம்', 'சதயம்', 'உத்திரட்டாதி'];
const KEEZH_NOKKU = ['பரணி', 'கார்த்திகை', 'கிருத்திகை', 'ஆயில்யம்', 'மகம்', 'பூரம்', 'விசாகம்', 'மூலம்', 'பூராடம்', 'பூரட்டாதி'];
const SAMA_NOKKU = ['அசுவினி', 'அஸ்வினி', 'மிருகசீரிடம்', 'மிருகசீரிஷம்', 'புனர்பூசம்', 'அஸ்தம்', 'ஹஸ்தம்', 'சித்திரை', 'சுவாதி', 'அனுஷம்', 'கேட்டை', 'ரேவதி'];

export function nokkuNaal(nakshatraName?: string | null): string {
  if (!nakshatraName) return '—';
  const name = nakshatraName.trim();
  // Check Keezh/Sama before Mel so பூரம் etc. never match பூசம்-style prefixes.
  if (KEEZH_NOKKU.some(n => name.includes(n))) return 'கீழ் நோக்கு நாள்';
  if (SAMA_NOKKU.some(n => name.includes(n))) return 'சம நோக்கு நாள்';
  if (MEL_NOKKU.some(n => name.includes(n))) return 'மேல் நோக்கு நாள்';
  return '—';
}

// Soolam: standard Tamil panchangam weekday direction (Sunday first).
const SOOLAM = [
  'மேற்கு (West)',    // Sunday
  'கிழக்கு (East)',  // Monday
  'வடக்கு (North)',  // Tuesday
  'வடக்கு (North)',  // Wednesday
  'தெற்கு (South)',  // Thursday
  'மேற்கு (West)',    // Friday
  'கிழக்கு (East)',  // Saturday
];

export function soolam(date: Date): string {
  return SOOLAM[date.getDay()];
}

// Stored-data repair: in daily_panchangam, every Pournami row of 2027 was
// saved with the tithi word split across two fields (tithi_name = 'பௌ',
// nakshatra_name = 'ர்ணமி'), overwriting the real nakshatra. The true
// nakshatra for each such date is recovered below; each value matches both
// the neighbouring days' nakshatra sequence and the first token of that
// date's festival_summary in calendar_days. If the database rows are later
// corrected, this normalization becomes a no-op.
const POURNAMI_NAKSHATRA_2027: Record<string, string> = {
  '2027-01-22': 'புனர்பூசம்',
  '2027-03-22': 'உத்திரம்',
  '2027-04-20': 'சித்திரை',
  '2027-05-20': 'விசாகம்',
  '2027-06-18': 'கேட்டை',
  '2027-06-19': 'மூலம்',
  '2027-07-18': 'பூராடம்',
  '2027-08-17': 'அவிட்டம்',
  '2027-09-15': 'சதயம்',
  '2027-10-15': 'ரேவதி',
  '2027-11-14': 'பரணி',
  '2027-12-13': 'ரோகிணி',
};

export function normalizePanchangamRow<T extends { calendar_date: string; tithi_name?: string | null; nakshatra_name?: string | null; yoga_name?: string | null; karana_name?: string | null }>(row: T): T {
  let fixed = row;
  if (row.tithi_name?.trim() === 'பௌ' && row.nakshatra_name?.trim() === 'ர்ணமி') {
    fixed = {
      ...fixed,
      tithi_name: 'பௌர்ணமி',
      nakshatra_name: POURNAMI_NAKSHATRA_2027[row.calendar_date] ?? row.nakshatra_name,
    };
  }
  // yoga_name / karana_name are empty in daily_panchangam for all of 2027;
  // fill from the computed sunrise values (see lib/yogaKarana2027.ts).
  if (!fixed.yoga_name || !fixed.karana_name) {
    const computed = YOGA_KARANA_2027[row.calendar_date];
    if (computed) {
      fixed = {
        ...fixed,
        yoga_name: fixed.yoga_name || computed[0],
        karana_name: fixed.karana_name || computed[1],
      };
    }
  }
  return fixed;
}
