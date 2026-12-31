// Tamil Nadu government public holidays 2027.
// Source: G.O.(Ms.) No. 613, Public (Miscellaneous) Department, Govt of Tamil Nadu,
// dated 6 October 2026 (24 entries; 1 April is banks-only and is not marked here).
export const GOVT_HOLIDAYS_2027: Record<string, string> = {
  '2027-01-01': 'ஆங்கிலப் புத்தாண்டு · New Year’s Day',
  '2027-01-15': 'பொங்கல் · Pongal',
  '2027-01-16': 'திருவள்ளுவர் நாள் · Thiruvalluvar Day',
  '2027-01-17': 'உழவர் திருநாள் · Uzhavar Thirunal',
  '2027-01-22': 'தைப்பூசம் · Thai Poosam',
  '2027-01-26': 'குடியரசு நாள் · Republic Day',
  '2027-03-10': 'ரம்ஜான் · Ramzan (Idul Fitr)',
  '2027-03-26': 'புனித வெள்ளி · Good Friday',
  '2027-04-07': 'தெலுங்கு வருடப் பிறப்பு · Telugu New Year’s Day',
  '2027-04-14': 'தமிழ் வருடப் பிறப்பு / அம்பேத்கர் பிறந்த நாள் · Tamil New Year / Ambedkar Birthday',
  '2027-04-19': 'மகாவீர் ஜெயந்தி · Mahaveer Jayanthi',
  '2027-05-01': 'மே தினம் · May Day',
  '2027-05-17': 'பக்ரீத் · Bakrid (Idul Zuha)',
  '2027-06-15': 'முஹர்ரம் · Muharram',
  '2027-08-15': 'சுதந்திர தினம் / மீலாது நபி · Independence Day / Milad-un-Nabi',
  '2027-08-25': 'கிருஷ்ண ஜெயந்தி · Krishna Jayanthi',
  '2027-09-04': 'விநாயகர் சதுர்த்தி · Vinayakar Chathurthi',
  '2027-10-02': 'காந்தி ஜெயந்தி · Gandhi Jayanthi',
  '2027-10-08': 'ஆயுத பூஜை · Ayutha Pooja',
  '2027-10-09': 'விஜயதசமி · Vijaya Dasami',
  '2027-10-28': 'தீபாவளி · Deepavali',
  '2027-12-25': 'கிறிஸ்துமஸ் · Christmas',
};

// Festival days that are not government public holidays.
export const FESTIVAL_DAYS_2027: Record<string, string> = {
  '2027-01-14': 'போகி · Bhogi',
};

export type SpecialDay = { names: string[]; isGovtHoliday: boolean };

// Combine govt holiday, festival, existing festival note and Pournami/Amavasai
// (derived from the day's tithi name already stored in the panchangam data).
export function specialDayFor(
  dateKey: string,
  tithiName?: string | null,
  festivalSummary?: string | null,
): SpecialDay {
  const names: string[] = [];
  const govt = GOVT_HOLIDAYS_2027[dateKey];
  if (govt) names.push(`${govt} — அரசு விடுமுறை`);
  const festival = FESTIVAL_DAYS_2027[dateKey];
  if (festival) names.push(festival);
  if (tithiName?.includes('பௌர்ணமி')) names.push('பௌர்ணமி · Pournami');
  if (tithiName?.includes('அமாவாசை')) names.push('அமாவாசை · Amavasai');
  if (festivalSummary && !names.some(n => n.includes(festivalSummary) || festivalSummary.includes(n.split(' · ')[0]))) {
    names.push(festivalSummary);
  }
  return { names, isGovtHoliday: !!govt };
}
