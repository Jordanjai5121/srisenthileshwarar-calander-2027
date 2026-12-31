// Starter Shiva / Thevaram songs shown on the public songs page.
// Lyrics are ancient public-domain Thirumurai texts (first verse each).
// Audio only from freely-licensed Wikimedia Commons recordings, with attribution.
// Admin-added songs in Supabase `devotional_songs` are merged on top of these.
export type DevotionalSong = {
  id: string;
  title_ta: string;
  lyrics_ta: string;
  meaning_ta: string;
  author_ta: string;
  work_name_ta: string;
  thirumurai_number?: number | null;
  audio_url?: string | null;
  audio_credit?: string | null;
  display_order: number;
};

export const SEED_SONGS: DevotionalSong[] = [
  {
    id: 'seed-thodudaiya',
    title_ta: 'தோடுடைய செவியன்',
    lyrics_ta:
      'தோடுடைய செவியன் விடையேறி ஓர்\nதூவெண் மதிசூடிக்\nகாடுடைய சுடலைப் பொடிபூசி என்\nஉள்ளங் கவர்கள்வன்\nஏடுடைய மலரான் முனைநாட் பணிந்\nதேத்த அருள்செய்த\nபீடுடைய பிரமா புரமேவிய\nபெம்மான் இவனன்றே',
    meaning_ta:
      'காதில் தோடும், தலையில் வெண்மதியும் சூடி, இடப வாகனத்தில் வந்து, சுடுகாட்டுச் சாம்பலைப் பூசி என் உள்ளத்தைக் கவர்ந்தவன்; பிரமன் வணங்கிப் போற்ற அருள் செய்து, பிரமபுரத்தில் (சீர்காழி) எழுந்தருளிய பெருமான் இவனே.',
    author_ta: 'திருஞானசம்பந்தர்',
    work_name_ta: 'தேவாரம் · திருப்பிரமபுரம்',
    thirumurai_number: 1,
    display_order: 1,
  },
  {
    id: 'seed-maadhar-pirai',
    title_ta: 'மாதர் பிறை கண்ணியானை',
    lyrics_ta:
      'மாதர் பிறை கண்ணியானை மலையான் மகளொடும் பாடி\nபோதொடு நீர் சுமந்தேத்திப் புகுவார் அவர் பின் புகுவேன்\nயாதும் சுவடு படாமல் ஐயாறு அடைகின்ற போது\nகாதல் மடப்பிடியோடும் களிறு வருவன கண்டேன்\nகண்டேன் அவர் திருப்பாதம் கண்டறியாதன கண்டேன்',
    meaning_ta:
      'பிறை சூடிய சிவனை உமையொடும் பாடி, மலரும் நீரும் சுமந்து செல்லும் அடியார் பின் சென்றேன். திருவையாறு அடைந்தபோது, பிடியோடு களிறு வருவதுபோல் உமையொடு இறைவன் காட்சி தந்தான்; அவர் திருப்பாதம் கண்டேன், காணாதன எல்லாம் கண்டேன்.',
    author_ta: 'திருநாவுக்கரசர் (அப்பர்)',
    work_name_ta: 'தேவாரம் · திருவையாறு',
    thirumurai_number: 4,
    display_order: 2,
  },
  {
    id: 'seed-pithaa',
    title_ta: 'பித்தா பிறை சூடி',
    lyrics_ta:
      'பித்தா பிறைசூடி பெருமானே அருளாளா\nஎத்தால் மறவாதே நினைக்கின்றேன் மனத்துன்னை\nவைத்தாய் பெண்ணைத் தென்பால் வெண்ணெய்நல்லூர் அருட்டுறையுள்\nஅத்தா உனக்காளாய் இனியல்லேன் எனலாமே',
    meaning_ta:
      'பித்தனே, பிறை சூடிய பெருமானே, அருளாளனே! எப்போதும் மறவாமல் உன்னை மனத்தில் நினைக்கிறேன். திருவெண்ணெய்நல்லூர் அருட்டுறையில் உமையை இடப்பாகம் வைத்த அத்தனே, உனக்கு ஆளான நான் இனி ஆள் அல்லேன் எனலாமோ?',
    author_ta: 'சுந்தரர்',
    work_name_ta: 'தேவாரம் · திருவெண்ணெய்நல்லூர்',
    thirumurai_number: 7,
    display_order: 3,
  },
  {
    id: 'seed-kaadhalaagi',
    title_ta: 'காதலாகிக் கசிந்து',
    lyrics_ta:
      'காதலாகிக் கசிந்து கண்ணீர் மல்கி\nஓதுவார் தமை நன்னெறிக் குய்ப்பது\nவேத நான்கினும் மெய்ப்பொருள் ஆவது\nநாதன் நாமம் நமச்சிவாயவே',
    meaning_ta:
      'அன்பால் கசிந்து கண்ணீர் மல்கி ஓதுவோரை நன்னெறியில் செலுத்துவதும், நான்கு வேதங்களின் மெய்ப்பொருளும் ஆவது, நாதன் நாமமாகிய நமச்சிவாய என்னும் திருவைந்தெழுத்தே.',
    author_ta: 'திருநாவுக்கரசர் (அப்பர்)',
    work_name_ta: 'தேவாரம் · திருவைந்தெழுத்து',
    thirumurai_number: 4,
    display_order: 4,
  },
  {
    id: 'seed-sivapuranam',
    title_ta: 'சிவபுராணம் · நமச்சிவாய வாழ்க',
    lyrics_ta:
      'நமச்சிவாய வாழ்க நாதன் தாள் வாழ்க\nஇமைப்பொழுதும் என்நெஞ்சில் நீங்காதான் தாள் வாழ்க\nகோகழி ஆண்ட குருமணிதன் தாள் வாழ்க\nஆகமம் ஆகிநின்று அண்ணிப்பான் தாள் வாழ்க\nஏகன் அநேகன் இறைவன் அடிவாழ்க',
    meaning_ta:
      'நமச்சிவாய வாழ்க, நாதன் திருவடி வாழ்க. இமைப்பொழுதும் என் நெஞ்சை விட்டு நீங்காதவன் தாள் வாழ்க. திருப்பெருந்துறையில் (கோகழி) ஆட்கொண்ட குருமணியின் தாள் வாழ்க. ஆகமமாகி நின்று அண்மையில் இருப்பவன் தாள் வாழ்க. ஒருவனும் பலவுமாகிய இறைவன் அடி வாழ்க.',
    author_ta: 'மாணிக்கவாசகர்',
    work_name_ta: 'திருவாசகம் · சிவபுராணம்',
    thirumurai_number: 8,
    display_order: 5,
  },
  {
    id: 'seed-panchaksharam',
    title_ta: 'ஓம் நமசிவாய · திருவைந்தெழுத்து',
    lyrics_ta: 'ஓம் நமசிவாய\nநமசிவாய நமசிவாய\nசிவாய நம ஓம்',
    meaning_ta:
      'ந-ம-சி-வா-ய என்னும் ஐந்தெழுத்து மந்திரம்: ந = நிலம், ம = நீர், சி = நெருப்பு, வா = காற்று, ய = ஆகாயம். ஐம்பூதங்களின் தலைவனாகிய சிவனை வணங்கும் மூல மந்திரம்.',
    author_ta: 'பஞ்சாக்ஷர மந்திரம்',
    work_name_ta: 'சிவ மந்திரம்',
    audio_url:
      'https://upload.wikimedia.org/wikipedia/commons/transcoded/1/11/Om_Namah_Shivaya_audio.wav/Om_Namah_Shivaya_audio.wav.ogg',
    audio_credit:
      'Audio: Shiv Sahil, Wikimedia Commons, CC BY-SA 4.0 (commons.wikimedia.org/wiki/File:Om_Namah_Shivaya_audio.wav)',
    display_order: 6,
  },
  {
    id: 'seed-mahamrityunjaya',
    title_ta: 'மஹாமிருத்யுஞ்சய மந்திரம்',
    lyrics_ta:
      'ஓம் த்ர்யம்பகம் யஜாமஹே\nசுகந்திம் புஷ்டிவர்தனம்\nஉர்வாருகமிவ பந்தனான்\nமிருத்யோர் முக்ஷீய மாமிருதாத்',
    meaning_ta:
      'முக்கண்ணனாகிய சிவனை வணங்குகிறோம்; நறுமணமும் புஷ்டியும் தருபவன் அவன். வெள்ளரிப்பழம் கொடியிலிருந்து விடுபடுவதுபோல், மரண பந்தத்திலிருந்து எங்களை விடுவித்து அமிர்த நிலை அருள்வாயாக.',
    author_ta: 'ரிக்வேதம்',
    work_name_ta: 'சிவ மந்திரம்',
    audio_url: 'https://upload.wikimedia.org/wikipedia/commons/4/45/Mrityunjaya.ogg',
    audio_credit:
      'Audio: Rameshvar, Wikimedia Commons, Free Art License (commons.wikimedia.org/wiki/File:Mrityunjaya.ogg)',
    display_order: 7,
  },
];
