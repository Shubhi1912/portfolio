// ─────────────────────────────────────────────────────────────
//  EDIT ME — everything you will want to personalise lives here.
// ─────────────────────────────────────────────────────────────
export const EMAIL = 'singhalshubhnit@gmail.com'

// Add an href to show a social link in the contact card. Empty ones stay hidden.
export const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/Shubhi1912' },
  { label: 'LinkedIn', href: '' },
  { label: 'Instagram', href: '' },
]

export const BASE_TITLE = 'Shubhnit — Creative Technologist'
export const SECTIONS = ['about', 'work', 'projects', 'toolkit', 'contact']

// Terminal `theme` command colours (the default theme is `sage`).
export const ACCENTS = { sage: '#82978a', clay: '#c88767', slate: '#7f98aa', lilac: '#a28fb8' }

// `links.source` / `links.demo`: paste a URL and the buttons on the case page switch on.
// `notes`: optional — fill Brief / Process / Build / Reflection and they replace the prompts.
export const projects = [
  { id: 'earth', no: '07', group: 'VISUAL', category: '3D / SPACE STUDY', title: 'Earth in orbit', subtitle: 'A cinematic planetary environment.', description: 'A Blender space study exploring planetary surfaces, clouds, atmospheric light and a starfield.', stack: ['Blender', 'Lighting', 'Environment'], accent: 'blue', color: '#9eafbd', mark: 'EARTH', status: 'RENDER STUDY', image: 'Earth_Cycles.webp', links: {}, notes: {} },
  { id: 'morning-treat', no: '08', group: 'VISUAL', category: '3D / STILL LIFE', title: 'Morning Treat', subtitle: 'A donut and coffee still life.', description: 'A Blender still life featuring a glazed donut, ceramic mug, patterned tabletop and directional light.', stack: ['Blender', 'Materials', 'Lighting'], accent: 'orange', color: '#c88767', mark: 'MT', status: 'RENDER STUDY', image: 'Morning_Treat.webp', links: {}, notes: {} },
  { id: 'flappy-bird', image: 'Flappy_Bird.webp', no: '04', group: 'INTERACTIVE', category: 'GAME / ANDROID', title: 'Flappy Bird', subtitle: 'An Android game build.', description: 'An Android build of my Flappy Bird game. Download the APK to try it on a compatible Android device.', stack: ['Game design', 'Android'], accent: 'violet', color: '#b3a6c6', mark: 'FB', status: 'ANDROID BUILD', links: { download: 'downloads/Flappy_Bird_Android.apk' }, notes: {} },
  { id: 'harry-potter-book-one', no: '05', group: 'VISUAL', category: '3D / PROP DESIGN', title: 'Harry Potter — Book One', image: 'HarryPotter_1_Cycles.webp', subtitle: 'A detailed 3D study of the first completed book.', description: 'An interactive, textured 3D model of the completed first volume. Rotate the book to inspect its cover and form.', stack: ['Blender', '3D modeling', 'Texturing'], accent: 'violet', color: '#b3a6c6', mark: '01', status: '3D MODEL', modelUrl: 'models/harry-potter-books.glb', links: { source: '', demo: '' }, notes: {} },
  { id: 'cosmic-punk', no: '06', group: 'VISUAL', category: '3D / CHARACTER DESIGN', title: 'Cosmopunk', image: 'Cosmopunk_Final_Cycles1080p.webp', subtitle: 'A character study built for close inspection.', description: 'An interactive, textured 3D presentation of a Cosmic Punk character study.', stack: ['Blender', 'Character design', 'Texturing'], accent: 'blue', color: '#9eafbd', mark: 'CP', status: '3D MODEL', modelUrl: 'models/cosmic-punk.glb', links: { source: '', demo: '' }, notes: {} },
]

export const processSteps = [
  { k: 'Brief', q: 'What was the idea, and who or what was it for?' },
  { k: 'Process', q: 'How did you approach it — sketches, research, decisions along the way?' },
  { k: 'Build', q: 'Which tools, code and techniques did you use, and why?' },
  { k: 'Reflection', q: 'What worked, what would you change, what did you learn?' },
]

export const models = [
  { label: 'Harry Potter — Book One', note: 'The first completed volume, with its cover and book form preserved.', url: 'models/harry-potter-books.glb', projectId: 'harry-potter-book-one' },
  { label: 'Cosmic Punk', note: 'A textured character study, ready to explore from every angle.', url: 'models/cosmic-punk.glb', projectId: 'cosmic-punk' },
]

export const toolkit = [
  { icon: 'Terminal', name: 'PYTHON', tag: 'PROGRAMMING' },
  { icon: 'Cpu', name: 'C', tag: 'PROGRAMMING' },
  { icon: 'Box', name: 'BLENDER', tag: '3D / SPATIAL DESIGN' },
  { icon: 'Clapperboard', name: 'VIDEO', tag: 'EDITING / STORY' },
  { icon: 'Gamepad2', name: 'GAME DESIGN', tag: 'INTERACTION / SYSTEMS' },
  { icon: 'Globe', name: 'WEB', tag: 'HTML / CSS / JAVASCRIPT' },
]
