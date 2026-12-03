/**
 * REELS — add or remove items to update the carousel. No code changes needed.
 *  - video:        owner-provided MP4 in public/assets/videos/ (plays in the modal)
 *  - poster:       thumbnail JPG in public/assets/images/ (optional)
 *  - instagramUrl: link to the original Reel (https://www.instagram.com/reel/XXXX/)
 * Without a `video`, the modal offers "Watch on Instagram" instead.
 */
import { realReels } from './media.js'

const placeholders = [
  { id: 1, title: 'Reel 01', video: null, poster: null, variant: 'barbell',    instagramUrl: 'https://www.instagram.com/powerhouse_nachuni/reels/' },
  { id: 2, title: 'Reel 02', video: null, poster: null, variant: 'plates',     instagramUrl: 'https://www.instagram.com/powerhouse_nachuni/reels/' },
  { id: 3, title: 'Reel 03', video: null, poster: null, variant: 'dumbbell',   instagramUrl: 'https://www.instagram.com/powerhouse_nachuni/reels/' },
  { id: 4, title: 'Reel 04', video: null, poster: null, variant: 'kettlebell', instagramUrl: 'https://www.instagram.com/powerhouse_nachuni/reels/' },
  { id: 5, title: 'Reel 05', video: null, poster: null, variant: 'pulse',      instagramUrl: 'https://www.instagram.com/powerhouse_nachuni/reels/' },
  { id: 6, title: 'Reel 06', video: null, poster: null, variant: 'barbell',    instagramUrl: 'https://www.instagram.com/powerhouse_nachuni/reels/' },
]

const real = realReels('https://www.instagram.com/powerhouse_nachuni/')
export const reels = real.length ? real : placeholders
