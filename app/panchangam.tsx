import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { supabase } from '../lib/supabase';
import { WEEKDAYS_TA_FULL, formatTime12, gowriNallaNeram, nokkuNaal, normalizePanchangamRow, soolam } from '../lib/panchangamTime';

type Panchangam = {
  calendar_date: string;
  sunrise: string | null;
  sunset: string | null;
  rahu_start: string | null;
  rahu_end: string | null;
  yama_start: string | null;
  yama_end: string | null;
  gulikai_start: string | null;
  gulikai_end: string | null;
  nalla_neram_morning_start: string | null;
  nalla_neram_morning_end: string | null;
  nalla_neram_evening_start: string | null;
  nalla_neram_evening_end: string | null;
  tithi_name: string | null;
  nakshatra_name: string | null;
  yoga_name: string | null;
  karana_name: string | null;
  notes: string | null;
};
type CalendarDay = { tamil_date_label: string | null; festival_summary: string | null; weekday_ta: string | null };
const pad = (n:number) => String(n).padStart(2,'0');
const keyFor = (d:Date) => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const fmt = (v?:string|null) => v ? formatTime12(v) : '—';
const WEEKDAYS = WEEKDAYS_TA_FULL;
const MONTHS = ['ஜனவரி','பிப்ரவரி','மார்ச்','ஏப்ரல்','மே','ஜூன்','ஜூலை','ஆகஸ்ட்','செப்டம்பர்','அக்டோபர்','நவம்பர்','டிசம்பர்'];

export default function Panchangam() {
  const [date,setDate] = useState(new Date(2027,0,1));
  const [data,setData] = useState<Panchangam|null>(null);
  const [day,setDay] = useState<CalendarDay|null>(null);
  const [loading,setLoading] = useState(true);
  const [error,setError] = useState('');

  const load = useCallback(async () => {
    if(!supabase){setError('Supabase connection is not configured.');setLoading(false);return;}
    setLoading(true);setError('');
    const key=keyFor(date);
    try {
      const [p,c] = await Promise.all([
        supabase.from('daily_panchangam').select('*').eq('calendar_date',key).eq('is_published',true).maybeSingle(),
        supabase.from('calendar_days').select('tamil_date_label,festival_summary,weekday_ta').eq('calendar_date',key).eq('is_published',true).maybeSingle(),
      ]);
      if(p.error) throw p.error;
      if(c.error) throw c.error;
      setData(p.data ? normalizePanchangamRow(p.data as Panchangam) : null);
      setDay(c.data as CalendarDay|null);
    } catch(e) {
      setError(e instanceof Error?e.message:'Unable to load Panchangam.');
      setData(null);setDay(null);
    } finally {setLoading(false);}
  },[date]);

  useEffect(()=>{load();},[load]);
  const move=(delta:number)=>setDate(current=>{const d=new Date(current);d.setDate(d.getDate()+delta);if(d.getFullYear()!==2027)return current;return d;});
  const heading=`${WEEKDAYS[date.getDay()]}, ${date.getDate()} ${MONTHS[date.getMonth()]} 2027`;
  const timing=(label:string,start?:string|null,end?:string|null)=>(
    <View style={s.row} key={label}><Text style={s.label}>{label}</Text><Text style={s.value}>{start?fmt(start):'—'}{end? ` – ${fmt(end)}`:''}</Text></View>
  );
  const textRow=(label:string,value?:string|null)=>(
    <View style={s.row} key={label}><Text style={s.label}>{label}</Text><Text style={s.value}>{value||'—'}</Text></View>
  );

  return <ScrollView style={s.page} contentContainerStyle={s.body}>
    <Pressable onPress={()=>router.replace('/')}><Text style={s.back}>← முகப்பு / Home</Text></Pressable>
    <Text style={s.title}>தினசரி பஞ்சாங்கம்</Text>
    <Text style={s.subtitle}>Daily Panchangam · சிவதேசம்</Text>
    <View style={s.dateCard}>
      <Pressable style={s.arrowButton} onPress={()=>move(-1)}><Text style={s.arrow}>‹</Text></Pressable>
      <View style={s.dateCenter}><Text style={s.dateText}>{heading}</Text><Text style={s.dateSub}>{day?.tamil_date_label||'தமிழ் தேதி'}</Text></View>
      <Pressable style={s.arrowButton} onPress={()=>move(1)}><Text style={s.arrow}>›</Text></Pressable>
    </View>
    {!!error&&<View style={s.error}><Text style={s.errorText}>{error}</Text><Pressable onPress={load}><Text style={s.retry}>மீண்டும் முயற்சி / Retry</Text></Pressable></View>}
    {loading?<View style={s.loading}><ActivityIndicator color="#B58A4A"/><Text style={s.muted}>பஞ்சாங்கம் ஏற்றப்படுகிறது…</Text></View>:!error&&!data?<View style={s.empty}><Text style={s.emptyTitle}>இந்த நாளுக்கான தரவு இல்லை</Text><Text style={s.muted}>Published Panchangam record was not found.</Text></View>:null}
    {!loading&&!error&&data&&<>
      {!!day?.festival_summary&&<View style={s.festival}><Text style={s.festivalLabel}>இன்றைய சிறப்பு நாள்</Text><Text style={s.festivalText}>{day.festival_summary}</Text></View>}
      <View style={s.card}><Text style={s.section}>சூரிய விவரங்கள் · Sun timings</Text>{timing('சூரிய உதயம் · Sunrise',data.sunrise)}{timing('சூரிய அஸ்தமனம் · Sunset',data.sunset)}</View>
      <View style={s.card}><Text style={s.section}>நேரங்கள் · Auspicious / Inauspicious periods</Text>{timing('ராகு காலம் · Rahu Kalam',data.rahu_start,data.rahu_end)}{timing('எமகண்டம் · Yamagandam',data.yama_start,data.yama_end)}{timing('குளிகை · Kuligai',data.gulikai_start,data.gulikai_end)}{timing('நல்ல நேரம் காலை · Nalla Neram AM',data.nalla_neram_morning_start,data.nalla_neram_morning_end)}{timing('நல்ல நேரம் மாலை · Nalla Neram PM',data.nalla_neram_evening_start,data.nalla_neram_evening_end)}{textRow('கௌரி நல்ல நேரம் காலை · Gowri Nalla Neram AM',gowriNallaNeram(date).am)}{textRow('கௌரி நல்ல நேரம் மாலை · Gowri Nalla Neram PM',gowriNallaNeram(date).pm)}</View>
      <View style={s.card}><Text style={s.section}>திதி & நட்சத்திரம் · Lunar details</Text>{textRow('திதி · Tithi',data.tithi_name)}{textRow('நட்சத்திரம் · Nakshatra',data.nakshatra_name)}{textRow('நோக்கு நாள் · Nokku Naal',nokkuNaal(data.nakshatra_name))}{textRow('சூலம் · Soolam',soolam(date))}{textRow('யோகம் · Yoga',data.yoga_name)}{textRow('கரணம் · Karana',data.karana_name)}</View>
    </>}
  </ScrollView>;
}

const s=StyleSheet.create({
  page:{flex:1,backgroundColor:'#FFF9EF'},body:{padding:20,paddingTop:54,paddingBottom:42},back:{color:'#8B6B3D',fontWeight:'800',marginBottom:18},title:{fontSize:26,fontWeight:'900',color:'#243A32'},subtitle:{fontSize:13,color:'#A27A3F',marginTop:5,marginBottom:20},
  dateCard:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',backgroundColor:'#243A32',borderRadius:16,padding:12},arrowButton:{width:40,height:40,borderRadius:12,backgroundColor:'#385346',alignItems:'center',justifyContent:'center'},arrow:{fontSize:29,color:'#F4D99C',lineHeight:33},dateCenter:{flex:1,alignItems:'center',paddingHorizontal:5},dateText:{fontSize:14,fontWeight:'900',color:'#FFF4DE',textAlign:'center'},dateSub:{fontSize:12,color:'#E8C77F',marginTop:5},
  card:{backgroundColor:'#FFF',borderRadius:16,padding:16,marginTop:14,borderWidth:1,borderColor:'#EFE4D2'},section:{fontSize:15,fontWeight:'900',color:'#243A32',marginBottom:7},row:{flexDirection:'row',justifyContent:'space-between',gap:10,paddingVertical:10,borderBottomWidth:1,borderBottomColor:'#F0E9DD'},label:{fontSize:12,color:'#766D5F',flex:1.15},value:{fontSize:13,color:'#263D34',fontWeight:'900',textAlign:'right',flex:1},
  loading:{padding:28,alignItems:'center',gap:10},muted:{fontSize:12,color:'#887D6D'},empty:{padding:24,marginTop:14,backgroundColor:'#FFF',borderRadius:14,alignItems:'center'},emptyTitle:{fontWeight:'900',color:'#243A32',marginBottom:6},
  festival:{backgroundColor:'#F7F0DF',borderRadius:13,padding:14,marginTop:14},festivalLabel:{fontSize:10,fontWeight:'900',color:'#987544'},festivalText:{fontSize:15,fontWeight:'900',color:'#5B3825',marginTop:4},
  notice:{backgroundColor:'#F7F0DF',borderRadius:13,padding:14,marginTop:14},noticeTitle:{fontSize:12,fontWeight:'900',color:'#745B30',marginBottom:6},noticeText:{fontSize:11,color:'#745B30',lineHeight:18},source:{fontSize:10,color:'#9A8B76',lineHeight:16,marginTop:12},
  error:{backgroundColor:'#FBE8E3',padding:14,borderRadius:12,marginTop:14},errorText:{fontSize:12,color:'#79463E'},retry:{fontWeight:'900',color:'#8B4B25',marginTop:8},
});
