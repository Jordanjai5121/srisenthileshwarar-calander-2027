import { useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { supabase } from '../lib/supabase';
import { SEED_SONGS, type DevotionalSong } from '../lib/devotionalSongs';

export default function Songs() {
  const [songs, setSongs] = useState<DevotionalSong[]>(SEED_SONGS);
  const [loading, setLoading] = useState(true);
  const [openId, setOpenId] = useState<string | null>(SEED_SONGS[0]?.id ?? null);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const audioRef = useRef<any>(null);

  const load = useCallback(async () => {
    if (!supabase) { setLoading(false); return; }
    try {
      const { data, error } = await supabase
        .from('devotional_songs')
        .select('id,title_ta,lyrics_ta,meaning_ta,author_ta,work_name_ta,thirumurai_number,display_order')
        .eq('is_published', true)
        .order('display_order');
      if (!error && data?.length) {
        const dbTitles = new Set(data.map((d: any) => d.title_ta));
        const merged = [
          ...(data as DevotionalSong[]),
          ...SEED_SONGS.filter((s) => !dbTitles.has(s.title_ta)),
        ].sort((a, b) => (a.display_order ?? 99) - (b.display_order ?? 99));
        setSongs(merged);
      }
    } catch { /* seed songs remain */ }
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);
  useEffect(() => () => { audioRef.current?.pause?.(); }, []);

  const toggleAudio = (song: DevotionalSong) => {
    if (Platform.OS !== 'web' || !song.audio_url) return;
    if (playingId === song.id) {
      audioRef.current?.pause?.();
      setPlayingId(null);
      return;
    }
    audioRef.current?.pause?.();
    const audio = new (globalThis as any).Audio(song.audio_url);
    audio.loop = true;
    audio.onended = () => setPlayingId(null);
    audioRef.current = audio;
    audio.play().then(() => setPlayingId(song.id)).catch(() => setPlayingId(null));
  };

  return (
    <ScrollView style={s.page} contentContainerStyle={s.content}>
      <Pressable onPress={() => router.replace('/')}>
        <Text style={s.home}>← முகப்பு / Home</Text>
      </Pressable>
      <Text style={s.title}>சிவன் பாடல்கள்</Text>
      <Text style={s.sub}>Shivan Songs · தேவாரம் · திருவாசகம் · சிவபுராணம்</Text>
      {loading ? <ActivityIndicator color="#243A32" style={{ marginTop: 24 }} /> : null}
      {songs.map((song) => {
        const open = openId === song.id;
        return (
          <View key={song.id} style={s.card}>
            <Pressable onPress={() => setOpenId(open ? null : song.id)}>
              <Text style={s.songTitle}>{song.title_ta}</Text>
              <Text style={s.meta}>
                {[song.author_ta, song.work_name_ta,
                  song.thirumurai_number ? `திருமுறை ${song.thirumurai_number}` : null]
                  .filter(Boolean).join(' · ')}
              </Text>
            </Pressable>
            {song.audio_url ? (
              <Pressable style={s.playBtn} onPress={() => toggleAudio(song)}>
                <Text style={s.playText}>
                  {playingId === song.id ? '⏸ நிறுத்து · Pause' : '🎧 கேளுங்கள் · Listen'}
                </Text>
              </Pressable>
            ) : null}
            {open ? (
              <View style={s.body}>
                <Text style={s.lyrics}>{song.lyrics_ta}</Text>
                {song.meaning_ta ? (
                  <>
                    <Text style={s.meaningHead}>பொருள் · Meaning</Text>
                    <Text style={s.meaning}>{song.meaning_ta}</Text>
                  </>
                ) : null}
                {song.audio_credit ? <Text style={s.credit}>{song.audio_credit}</Text> : null}
              </View>
            ) : (
              <Text style={s.tapHint}>பாடல் வரிகள் பார்க்க தொடவும் · Tap for lyrics</Text>
            )}
          </View>
        );
      })}
      <Text style={s.footer}>நமச்சிவாய · சிவதேசம், வேலூர்-2</Text>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#FFF9EF' },
  content: { padding: 20, paddingTop: 56, paddingBottom: 48, maxWidth: 720, width: '100%', alignSelf: 'center' },
  home: { color: '#A27A3F', fontWeight: '800', fontSize: 15, marginBottom: 14 },
  title: { fontSize: 28, fontWeight: '900', color: '#243A32' },
  sub: { fontSize: 14, color: '#A27A3F', marginTop: 6, marginBottom: 20, fontWeight: '700' },
  card: {
    backgroundColor: '#FFFFFF', borderRadius: 16, padding: 18, marginBottom: 14,
    borderWidth: 1, borderColor: '#EFE4D2',
    shadowColor: '#243A32', shadowOpacity: 0.06, shadowRadius: 8, shadowOffset: { width: 0, height: 2 },
  },
  songTitle: { fontSize: 19, fontWeight: '900', color: '#243A32' },
  meta: { fontSize: 13, color: '#9A8B76', marginTop: 5, fontWeight: '700' },
  playBtn: {
    marginTop: 12, backgroundColor: '#243A32', paddingVertical: 11, paddingHorizontal: 16,
    borderRadius: 999, alignSelf: 'flex-start',
  },
  playText: { color: '#FFF4DE', fontWeight: '800', fontSize: 14 },
  body: { marginTop: 14, borderTopWidth: 1, borderTopColor: '#F7F0DF', paddingTop: 14 },
  lyrics: { fontSize: 16, lineHeight: 27, color: '#243A32', fontWeight: '600' },
  meaningHead: { fontSize: 13, fontWeight: '900', color: '#A27A3F', marginTop: 16, marginBottom: 6 },
  meaning: { fontSize: 14, lineHeight: 22, color: '#746A5A' },
  credit: { fontSize: 11, lineHeight: 16, color: '#9A8B76', marginTop: 12 },
  tapHint: { fontSize: 12, color: '#B58A4A', marginTop: 10, fontWeight: '700' },
  footer: { textAlign: 'center', color: '#9A8B76', fontSize: 13, marginTop: 18, fontWeight: '700' },
});
