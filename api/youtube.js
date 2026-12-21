const PLAYLIST_ID = 'PLPkGm97cdEBiBxVLrVa4RSJjTbLDvgQPB'

export default async function handler(req, res) {
  const key = process.env.YOUTUBE_API_KEY
  if (!key) {
    return res.status(503).json({ error: 'YOUTUBE_API_KEY is not set' })
  }

  try {
    const url =
      'https://www.googleapis.com/youtube/v3/playlistItems' +
      `?part=snippet&maxResults=25&playlistId=${PLAYLIST_ID}&key=${key}`
    const response = await fetch(url)
    if (!response.ok) {
      return res.status(502).json({ error: `YouTube answered ${response.status}` })
    }
    const data = await response.json()
    // Cache at Vercel's edge for an hour.
    res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate')
    return res.status(200).json(data)
  } catch (err) {
    console.error(err)
    return res.status(500).json({ error: 'Could not reach YouTube' })
  }
}
