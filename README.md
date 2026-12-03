# Powerhouse Gym, Nachuni — Website Demo

## Run
    npm install
    npm run dev        # http://localhost:5173
    npm run build && npm run preview

## Edit content
- `src/data/gymData.js`  — contact, facilities, training, rating, nav, hero/about images
- `src/data/reelsData.js` — Instagram reels carousel (add/remove items, no code changes)

## Replace Instagram videos
1. Get owner-authorised MP4s -> `public/assets/videos/reel-01.mp4` (+ optional poster JPG in `public/assets/images/`)
2. In `reelsData.js` set `video: '/assets/videos/reel-01.mp4'`, `poster: '/assets/images/reel-01.jpg'`, and `instagramUrl` to the exact Reel link.
Without `video`, the modal shows a "Watch on Instagram" button.

## Asset inventory
| Asset | Source | Status |
|---|---|---|
| Real gym photos / videos / logo | None collected. Instagram not accessible from the build environment; web search only returned unrelated gyms | NEEDED from owner |
| Equipment line-art graphics (all image slots) | Original, generated in code (`Visual.jsx`) | TEMPORARY — replace with real photos |
| Wordmark/logo | Original text + barbell icon (`public/assets/logo`) | TEMPORARY — use owner's real logo if any; not an official franchise mark |
| Icons | lucide-react (ISC) + inline Instagram glyph | OK |
| Fonts | Barlow Condensed, Inter (Google Fonts, OFL) | OK |

## Needs owner confirmation before launch
- Phone 9556061467 (also used for WhatsApp/Call) and owner name
- Facilities & training services (all flagged `confirmed:false` in gymData.js)
- Exact Google Business link (`googleListingUrl` is currently a Maps search link) and map pin
- Rating 5.0 / 8 reviews (from supplied screenshot); real review text if wanted (`reviews` array)
- Real Reel URLs + MP4 permission; opening hours/prices intentionally NOT shown

## Deploy (only after owner approval)
`npm run build`, upload `dist/` to Netlify / Vercel / Cloudflare Pages (free tier), then connect a domain once approved.

## Add real photos & reels (easiest way, no code)
- `src/media/photos/`: `hero.jpg` (or `hero.mp4`), `about.jpg`, `facility-1.jpg` ... `facility-5.jpg`
- `src/media/reels/`: drop any `.mp4` files. Optional same-name `.jpg` poster. Optional `links.json`: `{"reel1.mp4":"https://www.instagram.com/reel/XXXX/"}`
Restart `npm run dev`. Placeholders are replaced automatically. Only use media the owner permits.
