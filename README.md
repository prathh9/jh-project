# Jihyo Global Union

Fan site for Jihyo. Built with Vite and React, plain CSS, deploys to Vercel.

## Run it locally

```bash
npm install
npm run dev
```

Then open the address it prints (usually http://localhost:5173).

## Where things live

| What you want to change | File |
| --- | --- |
| Hero photos (or swap one for a video) | `src/data/slides.js` and `public/slides/` |
| Music videos in the slider | `src/data/videos.js` |
| Instagram, Spotify and other links | `src/data/socials.js` |
| Stationhead and YouTube playlist links | `src/data/site.js` |
| Colours, type sizes, spacing | top of `src/styles.css` |
| Page sections | `src/components/` |

### Hero slides

Add a photo to `public/slides/` and list it in `src/data/slides.js`. To use a video
instead, add an entry like:

```js
{ type: 'video', src: '/slides/clip.mp4', poster: '/slides/clip.jpg', alt: 'Describe the clip', caption: 'Song title' }
```

Video slides play muted and the slider moves on when the clip ends. Keep clips short
and compressed (under about 8 MB) so the page stays fast.

The current five photos are stills from the "Killin' Me Good" clip on the old site.
They are low resolution, so replace them when you have better photos.

### Music videos

`src/data/videos.js` is the list shown on the page. The `id` is the part after
`watch?v=` in a YouTube link.

On Vercel you can make the list update itself from the YouTube playlist: add an
environment variable called `YOUTUBE_API_KEY` (Project > Settings > Environment
Variables). The function in `api/youtube.js` then serves the live playlist, and any
video already in `videos.js` keeps its tidier title.

## Deploy to Vercel

Push this folder to GitHub, import it in Vercel, keep the defaults (framework: Vite).
