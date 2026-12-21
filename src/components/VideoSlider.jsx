import { useCallback, useEffect, useRef, useState } from 'react'
import { VIDEOS } from '../data/videos.js'
import { PLAYLIST_URL } from '../data/site.js'

// On Vercel, /api/youtube returns the live playlist. Locally (npm run dev) that
// route doesn't exist, so the list in data/videos.js is used instead.
async function fetchPlaylist() {
  try {
    const res = await fetch('/api/youtube')
    if (!res.ok || !res.headers.get('content-type')?.includes('application/json')) return null
    const data = await res.json()
    const items = (data.items ?? [])
      .filter((it) => !['Private video', 'Deleted video'].includes(it.snippet?.title))
      .map((it) => ({
        id: it.snippet.resourceId.videoId,
        title: it.snippet.title,
        credit: it.snippet.videoOwnerChannelTitle ?? '',
        kind: '',
      }))
    // Keep the tidier titles from data/videos.js for videos we already know.
    const known = new Map(VIDEOS.map((v) => [v.id, v]))
    const merged = items.map((it) => known.get(it.id) ?? it)
    return merged.length ? merged : null
  } catch {
    return null
  }
}

// YouTube thumbnail sizes, sharpest first. Not every video has the 1280x720
// "maxres" one. When it's missing YouTube sends a tiny 120x90 grey placeholder
// (or an error), so in either case we step down to the next size.
const THUMBNAIL_SIZES = ['maxresdefault', 'sddefault', 'hqdefault']

function showSmallerThumbnail(e) {
  const img = e.currentTarget
  const current = THUMBNAIL_SIZES.find((size) => img.src.includes(`/${size}.jpg`))
  const next = THUMBNAIL_SIZES[THUMBNAIL_SIZES.indexOf(current) + 1]
  if (next) img.src = img.src.replace(`/${current}.jpg`, `/${next}.jpg`)
}

function VideoCard({ video, playing, onPlay }) {
  return (
    <li className="video-card">
      <div className="video-card__frame">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button type="button" className="video-card__play" onClick={onPlay}>
            <img
              src={`https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg`}
              alt=""
              loading="lazy"
              width="1280"
              height="720"
              onError={showSmallerThumbnail}
              onLoad={(e) => {
                if (e.currentTarget.naturalWidth <= 120) showSmallerThumbnail(e)
              }}
            />
            <span className="video-card__icon" aria-hidden="true">
              <svg viewBox="0 0 16 16">
                <path d="M5 3v10l8-5z" fill="currentColor" />
              </svg>
            </span>
            <span className="visually-hidden">Play {video.title}</span>
          </button>
        )}
      </div>
      <h3 className="video-card__title">{video.title}</h3>
    </li>
  )
}

export default function VideoSlider() {
  const [videos, setVideos] = useState(VIDEOS)
  const [playingId, setPlayingId] = useState(null)
  const [edges, setEdges] = useState({ start: true, end: false })
  const trackRef = useRef(null)

  useEffect(() => {
    let cancelled = false
    fetchPlaylist().then((live) => {
      if (!cancelled && live) setVideos(live)
    })
    return () => {
      cancelled = true
    }
  }, [])

  const updateEdges = useCallback(() => {
    const el = trackRef.current
    if (!el) return
    setEdges({
      start: el.scrollLeft <= 4,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
    })
  }, [])

  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    updateEdges()
    el.addEventListener('scroll', updateEdges, { passive: true })
    window.addEventListener('resize', updateEdges)
    return () => {
      el.removeEventListener('scroll', updateEdges)
      window.removeEventListener('resize', updateEdges)
    }
  }, [updateEdges, videos])

  const scrollByCards = (direction) => {
    const el = trackRef.current
    const card = el?.querySelector('.video-card')
    if (!el || !card) return
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0
    const step = card.getBoundingClientRect().width + gap
    const perView = Math.max(1, Math.floor((el.clientWidth + gap) / step))
    el.scrollBy({ left: direction * step * perView, behavior: 'smooth' })
  }

  return (
    <section id="videos" className="videos" aria-labelledby="videos-title">
      <div className="videos__head">
        <h2 id="videos-title" className="section-title">
          Music videos
        </h2>
        <div className="videos__actions">
          <a className="text-link" href={PLAYLIST_URL} target="_blank" rel="noreferrer">
            Playlist
          </a>
          <div className="arrow-buttons">
            <button
              type="button"
              className="arrow-button"
              onClick={() => scrollByCards(-1)}
              disabled={edges.start}
              aria-label="Previous videos"
            >
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" strokeWidth="1.75" />
              </svg>
            </button>
            <button
              type="button"
              className="arrow-button"
              onClick={() => scrollByCards(1)}
              disabled={edges.end}
              aria-label="Next videos"
            >
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.75" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <ul className="videos__track" ref={trackRef}>
        {videos.map((video) => (
          <VideoCard
            key={video.id}
            video={video}
            playing={playingId === video.id}
            onPlay={() => setPlayingId(video.id)}
          />
        ))}
      </ul>
    </section>
  )
}
