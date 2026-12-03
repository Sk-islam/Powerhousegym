import { photo, heroVideo } from './media.js'
/**
 * ALL editable business content lives here.
 * `image: null` renders an original temporary graphic. To use a real photo:
 *   1. Put the file in public/assets/images/
 *   2. Set image: '/assets/images/your-file.jpg'
 * Items flagged `confirmed: false` must be confirmed by the owner before launch.
 */
export const gym = {
  name: 'Powerhouse Gym',
  shortName: 'POWERHOUSE GYM',
  locality: 'Nachuni, Badapadar',
  address: 'Nachuni, Badapadar, Odisha 752034',
  phone: '9556061467',           // CONFIRM with owner
  phoneDisplay: '+91 95560 61467',
  whatsappNumber: '919556061467',
  whatsappMessage: 'Hello Powerhouse Gym, I would like to know more about joining.',
  instagram: 'https://www.instagram.com/powerhouse_nachuni/',
  instagramHandle: '@powerhouse_nachuni',
  // Replace with the exact Google Business / Maps share link once verified with the owner.
  googleListingUrl: 'https://www.google.com/maps/search/?api=1&query=Powerhouse+Gym+Nachuni+Badapadar+Odisha+752034',
  mapsQuery: 'Powerhouse Gym, Nachuni, Badapadar, Odisha 752034',
  rating: { score: '5.0', outOf: '5.0', count: 8 }, // from Google listing screenshot supplied
}

export const nav = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Training', href: '#training' },
  { label: 'Reels', href: '#reels' },
  { label: 'Contact', href: '#contact' },
]

export const hero = {
  image: photo('hero'),
  video: heroVideo,        // e.g. '/assets/videos/hero.mp4' (muted loop, owner-provided)
  headline: ['BUILT DIFFERENT.', 'TRAIN DIFFERENT.'],
  text: 'Your journey to a stronger, healthier and more confident you starts here.',
}

export const about = {
  heading: ['MORE THAN A GYM.', 'A COMMUNITY OF STRENGTH.'],
  image: photo('about'),
  imageAlt: 'Inside Powerhouse Gym, Nachuni',
  paragraphs: [
    'Powerhouse Gym is a local training space in Nachuni, Badapadar, built for people who want to get stronger and show up for themselves every day.',
    'Whether you are lifting for the first time or chasing a new personal best, this is a place to train with focus, surrounded by people who share the same drive.',
  ],
  details: [
    { k: 'Location', v: 'Nachuni, Badapadar' },
    { k: 'Google rating', v: '5.0 ★ (8 reviews)' },
    { k: 'Follow us', v: '@powerhouse_nachuni' },
  ],
}

export const facilities = [
  { title: 'Strength Training', tag: '01', image: photo('facility-1'), variant: 'plates', confirmed: false },
  { title: 'Weight Training', tag: '02', image: photo('facility-2'), variant: 'barbell', confirmed: false },
  { title: 'Cardio', tag: '03', image: photo('facility-3'), variant: 'pulse', confirmed: false },
  { title: 'Free Weights', tag: '04', image: photo('facility-4'), variant: 'dumbbell', confirmed: false },
  { title: 'Workout Space', tag: '05', image: photo('facility-5'), variant: 'kettlebell', confirmed: false },
]

export const training = [
  { title: 'Strength Building', text: 'Progressive lifting to build raw, lasting strength.', confirmed: false },
  { title: 'Muscle Development', text: 'Focused training to shape and grow muscle.', confirmed: false },
  { title: 'Fitness Training', text: 'Everyday conditioning for a healthier, fitter you.', confirmed: false },
  { title: 'Personal Training', text: 'One-to-one guidance built around your goals.', confirmed: false },
]

export const why = [
  { icon: 'Dumbbell', title: 'Dedicated Training Environment', text: 'A space made for training, with nothing between you and the work.' },
  { icon: 'Users', title: 'Fitness Community', text: 'Train alongside people who push, motivate and show up.' },
  { icon: 'Flame', title: 'Strength & Discipline', text: 'Consistency is the real workout. We help you build it.' },
  { icon: 'Route', title: 'Your Fitness Journey', text: 'Every member starts somewhere. Your progress is the point.' },
]

// Real Google review text must be supplied/verified by the owner. None is invented here.
export const reviews = []
