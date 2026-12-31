// Change the name, domain, email and author here. Pages, metadata and image watermarks all follow.
// On Vercel the address is picked up by itself. While it is still a free *.vercel.app address,
// pages ask search engines not to index them. That stops once you add your domain and redeploy.
const host = globalThis.process?.env?.VERCEL_PROJECT_PRODUCTION_URL;
const temporary = !!host && host.endsWith('.vercel.app');
export const SITE = {
  temporary,
  name: 'M3U Link List',
  domain: 'm3ulinklist.com',
  url: host ? `https://${host}` : 'https://m3ulinklist.com',
  tagline: 'Plain-English help for IPTV and M3U playlists',
  description: 'Clear guides to IPTV and M3U playlists: set up your player, fix errors, compare legal TV services and find free channels you can trust.',
  email: 'contact@m3ulinklist.com',
  author: { type: 'Person', name: 'Yaber' },
  lang: 'en-US',
};
export const TOPICS = {
  'start-here': { name: 'Start here', color: '#FFC72E', deep: '#FF9238', title: 'IPTV Basics: Start Here', description: 'New to IPTV? Learn how internet TV works, what it costs and how to tell a legal provider from a risky one before you spend anything.', intro: 'Read these first. They explain what IPTV is, what is legal and what to check before you hand over a card number.' },
  'tv-services': { name: 'TV services', color: '#3AD694', deep: '#0E9FA0', title: 'Legal IPTV Services: Paid and Free', description: 'Compare licensed live TV services by real yearly cost, work out what sports will cost you and see which free channels to install first.', intro: 'Licensed services only, compared by what they really cost over a year. Start with the free ones.' },
  'devices': { name: 'Devices', color: '#55C8FA', deep: '#2E6BFF', title: 'IPTV Device Guides: Fire TV, Roku, Apple, Samsung', description: 'Set up IPTV on Fire TV, Roku, Apple TV, Samsung or LG, see what your model allows, and plan an encoder or headend for a building.', intro: 'What your hardware can do, what it cannot, and how to set it up without wasting an evening.' },
  'fixes': { name: 'Fixes', color: '#C6A6FF', deep: '#7A4DFF', title: 'IPTV Fixes: Buffering, Login and TV Guide', description: 'Fix IPTV buffering, failed logins and missing TV guides with short tests that show what is wrong before you change any settings.', intro: 'Short tests that name the fault first, so you change one thing instead of ten.' },
  'players-playlists': { name: 'Players and playlists', color: '#FF9478', deep: '#EE4180', title: 'IPTV Players and M3U Playlists', description: 'Pick an IPTV player, add and tidy an M3U playlist, and set up Kodi, Plex, TiviMate or a Windows PC.', intro: 'Choose a player for your screen, load your playlist and tidy it up.' },
};
// Short names for the TV-guide view on the home page. A post without one shows its full title.
export const SHORT = {
  'what-is-iptv': 'What is IPTV?', 'is-iptv-legal': 'Is it legal?', 'iptv-glossary': '30 terms explained',
  'best-iptv-service': 'Best legal services', 'free-iptv': 'Free channels', 'iptv-sports': 'Live sports',
  'iptv-encoder': 'Encoder boxes', 'iptv-firestick': 'Fire TV Stick', 'iptv-on-roku': 'Roku TV', 'iptv-headend': 'Hotel headends', 'iptv-samsung-lg-tv': 'Samsung and LG', 'iptv-on-apple-tv': 'Apple TV, iPhone',
  'iptv-smarters-failed-to-authorize': 'Failed to authorize', 'iptv-buffering': 'Buffering', 'iptv-epg': 'Missing TV guide',
  'm3u-iptv-playlist': 'M3U playlists', 'best-iptv-player': 'Best players', 'kodi-iptv': 'Kodi', 'plex-iptv': 'Plex', 'iptv-player-windows': 'Windows PC', 'm3u-vs-xtream-codes': 'M3U vs Xtream', 'tivimate-setup': 'TiviMate',
};
