import { useCallback, useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { supabase } from '../lib/supabase';
import { WEEKDAYS_TA_FULL, formatTime12, gowriNallaNeram, nokkuNaal, normalizePanchangamRow, soolam } from '../lib/panchangamTime';
import { specialDayFor } from '../lib/specialDays';

type CalendarDay = {
  calendar_date: string;
  weekday_ta: string | null;
  tamil_month: string | null;
  tamil_day: number | null;
  tamil_date_label: string | null;
  festival_summary: string | null;
  is_government_holiday: boolean;
  holiday_name: string | null;
};
type PanchangamDay = {
  calendar_date: string;
  sunrise: string | null;
  sunset: string | null;
  rahu_start: string | null;
  rahu_end: string | null;
  yama_start: string | null;
  yama_end: string | null;
  gulikai_start: string | null;
  gulikai_end: string | null;
  tithi_name: string | null;
  nakshatra_name: string | null;
  yoga_name: string | null;
  karana_name: string | null;
  notes: string | null;
};
type DayInfo = CalendarDay & Partial<PanchangamDay>;

const MONTHS_EN = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const MONTHS_TA = ['தை','மாசி','பங்குனி','சித்திரை','வைகாசி','ஆனி','ஆடி','ஆவணி','புரட்டாசி','ஐப்பசி','கார்த்திகை','மார்கழி'];
const WEEKDAYS_TA = ['ஞா','தி','செ','பு','வி','வெ','ச'];
const WEEKDAYS_EN = ['Su','Mo','Tu','We','Th','Fr','Sa'];
const pad = (n: number) => String(n).padStart(2, '0');
const dateKey = (year: number, month: number, day: number) => `${year}-${pad(month + 1)}-${pad(day)}`;
const time = formatTime12;

export default function Calendar() {
  const [month, setMonth] = useState(0);
  const [selected, setSelected] = useState('2027-01-01');
  const [days, setDays] = useState<Record<string, DayInfo>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadMonth = useCallback(async () => {
    if (!supabase) {
      setError('Supabase connection is not configured. Check the app environment.');
      setLoading(false);
      return;
    }
    setLoading(true);
    setError('');
    const from = dateKey(2027, month, 1);
    const to = dateKey(2027, month, new Date(2027, month + 1, 0).getDate());
    try {
      const [calendarResult, panchangamResult] = await Promise.all([
        supabase.from('calendar_days').select('*').eq('is_published', true).gte('calendar_date', from).lte('calendar_date', to).order('calendar_date'),
        supabase.from('daily_panchangam').select('*').eq('is_published', true).gte('calendar_date', from).lte('calendar_date', to).order('calendar_date'),
      ]);
      if (calendarResult.error) throw calendarResult.error;
      if (panchangamResult.error) throw panchangamResult.error;
      const merged: Record<string, DayInfo> = {};
      (calendarResult.data ?? []).forEach((row: any) => { merged[row.calendar_date] = row as CalendarDay; });
      (panchangamResult.data ?? []).forEach((row: any) => { const fixed = normalizePanchangamRow(row); merged[fixed.calendar_date] = { ...merged[fixed.calendar_date], ...fixed } as DayInfo; });
      setDays(merged);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unable to load calendar data.');
      setDays({});
    } finally {
      setLoading(false);
    }
  }, [month]);

  useEffect(() => { loadMonth(); }, [loadMonth]);

  const selectedDay = days[selected];
  const firstWeekday = new Date(2027, month, 1).getDay();
  const totalDays = new Date(2027, month + 1, 0).getDate();
  const cells = useMemo(() => [
    ...Array.from({ length: firstWeekday }, (_, i) => ({ key: `blank-${i}`, blank: true as const })),
    ...Array.from({ length: totalDays }, (_, i) => ({ key: dateKey(2027, month, i + 1), blank: false as const, day: i + 1 })),
  ], [firstWeekday, month, totalDays]);

  const changeMonth = (next: number) => {
    const normalized = (next + 12) % 12;
    setMonth(normalized);
    setSelected(dateKey(2027, normalized, 1));
  };

  const selectedDate = new Date(`${selected}T00:00:00`);
  const dateText = `${selectedDate.getDate()} ${MONTHS_EN[selectedDate.getMonth()]} 2027 · ${WEEKDAYS_TA_FULL[selectedDate.getDay()]}`;

  return (
    <ScrollView style={s.page} contentContainerStyle={s.body}>
      <Pressable onPress={() => router.replace('/')}><Text style={s.back}>← முகப்பு / Home</Text></Pressable>
      <Text style={s.title}>2027 நாள்காட்டி</Text>
      <Text style={s.subtitle}>Tamil & English Calendar · சிவதேசம்</Text>

      <View style={s.monthBar}>
        <Pressable style={s.monthButton} onPress={() => changeMonth(month - 1)}><Text style={s.monthArrow}>‹</Text></Pressable>
        <View style={s.monthHeading}><Text style={s.monthTa}>{MONTHS_TA[month]} 2027</Text><Text style={s.monthEn}>{MONTHS_EN[month]} 2027</Text></View>
        <Pressable style={s.monthButton} onPress={() => changeMonth(month + 1)}><Text style={s.monthArrow}>›</Text></Pressable>
      </View>

      <View style={s.weekRow}>
        {WEEKDAYS_TA.map((d, i) => <View key={d} style={s.weekCell}><Text style={[s.weekTa, i === 0 && s.sunday]}>{d}</Text><Text style={s.weekEn}>{WEEKDAYS_EN[i]}</Text></View>)}
      </View>
      <View style={s.grid}>
        {cells.map(cell => cell.blank
          ? <View key={cell.key} style={s.blankCell} />
          : (() => { const special = specialDayFor(cell.key, days[cell.key]?.tithi_name, days[cell.key]?.festival_summary); return <Pressable key={cell.key} style={[s.dayCell, selected === cell.key && s.daySelected]} onPress={() => setSelected(cell.key)}>
              <Text style={[s.dayNumber, special.isGovtHoliday && s.holidayNumber, selected === cell.key && s.selectedText]}>{cell.day}</Text>
              {!!days[cell.key]?.tamil_day && <Text numberOfLines={1} style={[s.tamilDay, selected === cell.key && s.selectedSub]}>{days[cell.key]?.tamil_day}</Text>}
              {special.names.length > 0 && <View style={[s.dot, special.isGovtHoliday && s.dotHoliday, selected === cell.key && s.dotSelected]} />}
            </Pressable>; })()
        )}
      </View>

      {loading ? <View style={s.loading}><ActivityIndicator color="#B58A4A" /><Text style={s.muted}>நாள்காட்டி தரவு ஏற்றப்படுகிறது…</Text></View> : null}
      {!!error && <View style={s.error}><Text style={s.errorTitle}>தரவைப் பெற முடியவில்லை</Text><Text style={s.errorText}>{error}</Text><Pressable onPress={loadMonth}><Text style={s.retry}>மீண்டும் முயற்சி / Retry</Text></Pressable></View>}

      {!loading && !error && <View style={s.detail}>
        <Text style={s.detailEyebrow}>SELECTED DATE · தேர்ந்தெடுத்த நாள்</Text>
        <Text style={s.detailDate}>{dateText}</Text>
        <Text style={s.tamilDate}>{selectedDay?.tamil_date_label || 'தமிழ் தேதி பதிவு செய்யப்படவில்லை'}</Text>
        {(() => { const special = specialDayFor(selected, selectedDay?.tithi_name, selectedDay?.festival_summary); const names = [...special.names]; if (selectedDay?.is_government_holiday && selectedDay.holiday_name && !names.some(n => n.includes(selectedDay.holiday_name!))) names.push(`அரசு விடுமுறை · ${selectedDay.holiday_name}`); return names.length > 0 ? <View style={s.festival}><Text style={s.festivalLabel}>சிறப்பு நாள் / Special Day</Text>{names.map(n => <Text key={n} style={s.festivalText}>{n}</Text>)}</View> : null; })()}
        <Text style={s.section}>பஞ்சாங்க விவரங்கள் · Panchangam</Text>
        <View style={s.infoRow}><Text style={s.infoLabel}>திதி · Tithi</Text><Text style={s.infoValue}>{selectedDay?.tithi_name || '—'}</Text></View>
        <View style={s.infoRow}><Text style={s.infoLabel}>நட்சத்திரம் · Nakshatra</Text><Text style={s.infoValue}>{selectedDay?.nakshatra_name || '—'}</Text></View>
        <View style={s.infoRow}><Text style={s.infoLabel}>நோக்கு நாள் · Nokku Naal</Text><Text style={s.infoValue}>{nokkuNaal(selectedDay?.nakshatra_name)}</Text></View>
        <View style={s.infoRow}><Text style={s.infoLabel}>சூலம் · Soolam</Text><Text style={s.infoValue}>{soolam(selectedDate)}</Text></View>
        <View style={s.infoRow}><Text style={s.infoLabel}>யோகம் · Yoga</Text><Text style={s.infoValue}>{selectedDay?.yoga_name || '—'}</Text></View>
        <View style={s.infoRow}><Text style={s.infoLabel}>கரணம் · Karana</Text><Text style={s.infoValue}>{selectedDay?.karana_name || '—'}</Text></View>
        <View style={s.infoRow}><Text style={s.infoLabel}>சூரிய உதயம் · Sunrise</Text><Text style={s.infoValue}>{time(selectedDay?.sunrise) || '—'}</Text></View>
        <View style={s.infoRow}><Text style={s.infoLabel}>சூரிய அஸ்தமனம் · Sunset</Text><Text style={s.infoValue}>{time(selectedDay?.sunset) || '—'}</Text></View>
        <View style={s.infoRow}><Text style={s.infoLabel}>ராகு காலம் · Rahu Kalam</Text><Text style={s.infoValue}>{time(selectedDay?.rahu_start)}{selectedDay?.rahu_end ? ` – ${time(selectedDay.rahu_end)}` : ''}</Text></View>
        <View style={s.infoRow}><Text style={s.infoLabel}>எமகண்டம் · Yamagandam</Text><Text style={s.infoValue}>{time(selectedDay?.yama_start)}{selectedDay?.yama_end ? ` – ${time(selectedDay.yama_end)}` : ''}</Text></View>
        <View style={s.infoRow}><Text style={s.infoLabel}>குளிகை · Kuligai</Text><Text style={s.infoValue}>{time(selectedDay?.gulikai_start)}{selectedDay?.gulikai_end ? ` – ${time(selectedDay.gulikai_end)}` : ''}</Text></View>
        <View style={s.infoRow}><Text style={s.infoLabel}>நல்ல நேரம் காலை · Nalla Neram AM</Text><Text style={s.infoValue}>{time(selectedDay?.nalla_neram_morning_start)}{selectedDay?.nalla_neram_morning_end ? ` – ${time(selectedDay.nalla_neram_morning_end)}` : ''}</Text></View>
        <View style={s.infoRow}><Text style={s.infoLabel}>நல்ல நேரம் மாலை · Nalla Neram PM</Text><Text style={s.infoValue}>{time(selectedDay?.nalla_neram_evening_start)}{selectedDay?.nalla_neram_evening_end ? ` – ${time(selectedDay.nalla_neram_evening_end)}` : ''}</Text></View>
        <View style={s.infoRow}><Text style={s.infoLabel}>கௌரி நல்ல நேரம் காலை · Gowri Nalla Neram AM</Text><Text style={s.infoValue}>{gowriNallaNeram(selectedDate).am}</Text></View>
        <View style={s.infoRow}><Text style={s.infoLabel}>கௌரி நல்ல நேரம் மாலை · Gowri Nalla Neram PM</Text><Text style={s.infoValue}>{gowriNallaNeram(selectedDate).pm}</Text></View>
      </View>}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  page:{flex:1,backgroundColor:'#FFF9EF'}, body:{padding:18,paddingTop:54,paddingBottom:42},
  back:{color:'#8B6B3D',fontWeight:'800',marginBottom:18}, title:{fontSize:26,fontWeight:'900',color:'#243A32'}, subtitle:{fontSize:13,color:'#A27A3F',marginTop:5,marginBottom:20},
  monthBar:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',backgroundColor:'#243A32',borderRadius:16,padding:10,marginBottom:12},
  monthButton:{width:42,height:42,alignItems:'center',justifyContent:'center',backgroundColor:'#385346',borderRadius:12},monthArrow:{fontSize:30,color:'#F4D99C',lineHeight:34},
  monthHeading:{alignItems:'center'},monthTa:{fontSize:18,fontWeight:'900',color:'#FFF4DE'},monthEn:{fontSize:11,color:'#D8C8A7',marginTop:2},
  weekRow:{flexDirection:'row',marginBottom:5},weekCell:{width:'14.2857%',alignItems:'center',paddingVertical:5},weekTa:{fontSize:12,fontWeight:'900',color:'#8B6B3D'},weekEn:{fontSize:9,color:'#9A8B76'},sunday:{color:'#B45A4C'},
  grid:{flexDirection:'row',flexWrap:'wrap'},blankCell:{width:'14.2857%',height:61},dayCell:{width:'14.2857%',height:61,marginBottom:3,borderWidth:1,borderColor:'#EFE4D2',borderRadius:8,alignItems:'center',justifyContent:'center',backgroundColor:'#FFF',position:'relative'},daySelected:{backgroundColor:'#243A32',borderColor:'#243A32'},dayNumber:{fontSize:15,fontWeight:'800',color:'#293D34'},selectedText:{color:'#FFF4DE'},tamilDay:{fontSize:9,color:'#A27A3F',marginTop:1},selectedSub:{color:'#E8C77F'},dot:{position:'absolute',bottom:4,width:5,height:5,borderRadius:4,backgroundColor:'#B58A4A'},dotSelected:{backgroundColor:'#F4D99C'},holidayNumber:{color:'#B03A2E'},dotHoliday:{backgroundColor:'#B03A2E'},
  loading:{padding:22,alignItems:'center',gap:9},muted:{color:'#887D6D',fontSize:12},error:{padding:16,backgroundColor:'#FBE8E3',borderRadius:12,marginTop:14},errorTitle:{fontWeight:'900',color:'#9B3D32'},errorText:{color:'#79463E',fontSize:12,marginTop:5},retry:{color:'#8B4B25',fontWeight:'900',marginTop:10},
  detail:{backgroundColor:'#FFF',borderRadius:18,padding:17,marginTop:16,borderWidth:1,borderColor:'#EFE4D2'},detailEyebrow:{fontSize:9,fontWeight:'900',letterSpacing:1.3,color:'#A27A3F'},detailDate:{fontSize:20,fontWeight:'900',color:'#243A32',marginTop:8},tamilDate:{fontSize:16,fontWeight:'800',color:'#A27A3F',marginTop:4},festival:{backgroundColor:'#F7F0DF',borderRadius:11,padding:12,marginTop:13},festivalLabel:{fontSize:10,fontWeight:'900',color:'#987544'},festivalText:{fontSize:14,fontWeight:'800',color:'#5B3825',marginTop:4},holiday:{color:'#9B3D32',fontWeight:'800',marginTop:10},section:{fontSize:15,fontWeight:'900',color:'#243A32',marginTop:18,marginBottom:7},infoRow:{flexDirection:'row',justifyContent:'space-between',gap:12,paddingVertical:9,borderBottomWidth:1,borderBottomColor:'#F0E9DD'},infoLabel:{fontSize:12,color:'#766D5F',flex:1.15},infoValue:{fontSize:12,color:'#263D34',fontWeight:'800',textAlign:'right',flex:1},caution:{backgroundColor:'#F7F0DF',padding:12,borderRadius:10,marginTop:14},cautionText:{fontSize:11,lineHeight:18,color:'#745B30'},source:{fontSize:10,color:'#9A8B76',lineHeight:16,marginTop:14},
});
