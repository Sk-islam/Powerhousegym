/* Auto-loads real media dropped into src/media/. No code changes needed.
   PHOTOS  src/media/photos/ : hero.jpg (or hero.mp4), about.jpg, facility-1.jpg ... facility-5.jpg
   REELS   src/media/reels/  : any .mp4/.webm/.mov. Optional poster with the same name (.jpg)
           Optional links.json: { "reel1.mp4": "https://www.instagram.com/reel/XXXX/" } */
const base = (p) => p.split('/').pop().replace(/\.[^.]+$/, '').toLowerCase()
const urls = (g) => Object.entries(g).map(([p, u]) => ({ name: base(p), file: p.split('/').pop(), url: u }))

const images = urls(import.meta.glob('/src/media/photos/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}', { eager: true, query: '?url', import: 'default' }))
const photoVideos = urls(import.meta.glob('/src/media/photos/*.{mp4,webm,mov}', { eager: true, query: '?url', import: 'default' }))
const reelVideos = urls(import.meta.glob('/src/media/reels/*.{mp4,webm,mov,MP4,MOV}', { eager: true, query: '?url', import: 'default' })).sort((a, b) => a.file.localeCompare(b.file, undefined, { numeric: true }))
const reelPosters = urls(import.meta.glob('/src/media/reels/*.{jpg,jpeg,png,webp}', { eager: true, query: '?url', import: 'default' }))
const links = Object.values(import.meta.glob('/src/media/reels/links.json', { eager: true, import: 'default' }))[0] || {}

export const photo = (name) => images.find((i) => i.name === name)?.url || null
export const heroVideo = photoVideos.find((v) => v.name === 'hero')?.url || null
export const realReels = (profileUrl) => reelVideos.map((v, i) => ({
  id: i + 1, title: `Reel ${String(i + 1).padStart(2, '0')}`, video: v.url,
  poster: reelPosters.find((p) => p.name === v.name)?.url || null,
  variant: 'barbell', instagramUrl: links[v.file] || profileUrl,
}))
