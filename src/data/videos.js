// Videos shown in the "Watch" slider, newest first.
// Taken from the Jihyo Global Union "Music videos" playlist on YouTube.
// `id` is the part after watch?v= in a YouTube link.
//
// When the site runs on Vercel with a YOUTUBE_API_KEY set, /api/youtube
// returns the live playlist and replaces this list automatically.

export const VIDEOS = [
  {
    id: 'V8KO2qf23Mc',
    title: 'Distant Lover',
    credit: 'with Shenseea and FANDOM',
    kind: 'Music video',
  },
  {
    id: 'RlY3SMoPUoY',
    title: 'Follow Me',
    credit: 'with French Montana, Ludmilla, RedOne and Adriana C',
    kind: 'Music video',
  },
  { id: '_opQpDYh33I', title: 'Hvnly', credit: 'with Jenevieve', kind: 'Music video' },
  {
    id: 'UIQCiT5UfJM',
    title: 'New Days',
    credit: 'Marry My Husband (Japan) OST',
    kind: 'Music video',
  },
  {
    id: 'l8Dr7vzMSVE',
    title: 'Takedown',
    credit: 'KPop Demon Hunters, with Jeongyeon and Chaeyoung',
    kind: 'Lyric video',
  },
  { id: 'jyw_vrI4ySg', title: "Killin' Me Good", credit: 'from ZONE', kind: 'Music video' },
  {
    id: 'mFyAItymIBg',
    title: "Talkin' About It",
    credit: 'feat. 24kGoldn, from ZONE',
    kind: 'Lyric video',
  },
  { id: 'Rzi9F0nfxMk', title: 'Room', credit: 'from ZONE', kind: 'Lyric video' },
  { id: 'eREbRbw2MJc', title: 'A Strange Day', credit: '이상한 하루', kind: 'Music video' },
  { id: 'l4qYo13TSdY', title: 'I Fly', credit: "Today's Webtoon OST", kind: 'Making-of' },
  { id: 'oVN5jiwby1A', title: 'Stardust love song', credit: '', kind: 'Music video' },
]
