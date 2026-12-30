// Change the name, domain, email and author here. Pages, metadata and image watermarks all follow.
// On Vercel the address is picked up by itself. While it is still a free *.vercel.app address,
// pages ask search engines not to index them. That stops once you add your domain and redeploy.
const host = globalThis.process?.env?.VERCEL_PROJECT_PRODUCTION_URL;
const temporary = !!host && host.endsWith('.vercel.app');
export const SITE = {
  temporary,
  name: 'M3U Stream',
  domain: 'm3ustream.co',
  url: host ? `https://${host}` : 'https://m3ustream.co',
  tagline: 'Plain-English help for IPTV and M3U playlists',
  description: 'Clear guides to IPTV and M3U playlists: set up your player, fix errors, compare legal TV services and find free channels you can trust.',
  email: 'm3ustream47@gmail.com',
  author: { type: 'Person', name: 'Yaber' },
  lang: 'en-US',
};
export const TOPICS = {
  'start-here': { name: 'Start here', color: '#F5C52B', title: 'IPTV Basics: Start Here', description: 'New to IPTV? Learn how internet TV works, what it costs and how to tell a legal provider from a risky one before you spend anything.', intro: 'Read these first. They explain what IPTV is, what is legal and what to check before you hand over a card number.' },
  'tv-services': { name: 'TV services', color: '#5CC28A', title: 'Legal IPTV Services: Paid and Free', description: 'Compare licensed live TV services by real yearly cost, work out what sports will cost you and see which free channels to install first.', intro: 'Licensed services only, compared by what they really cost over a year. Start with the free ones.' },
  'devices': { name: 'Devices', color: '#58B8E0', title: 'IPTV Device Guides: Fire TV, Roku, Apple, Samsung', description: 'Set up IPTV on Fire TV, Roku, Apple TV, Samsung or LG, see what your model allows, and plan an encoder or headend for a building.', intro: 'What your hardware can do, what it cannot, and how to set it up without wasting an evening.' },
  'fixes': { name: 'Fixes', color: '#B9A3EC', title: 'IPTV Fixes: Buffering, Login and TV Guide', description: 'Fix IPTV buffering, failed logins and missing TV guides with short tests that show what is wrong before you change any settings.', intro: 'Short tests that name the fault first, so you change one thing instead of ten.' },
  'players-playlists': { name: 'Players and playlists', color: '#F08A78', title: 'IPTV Players and M3U Playlists', description: 'Pick an IPTV player, add and tidy an M3U playlist, and set up Kodi, Plex, TiviMate or a Windows PC.', intro: 'Choose a player for your screen, load your playlist and tidy it up.' },
};
