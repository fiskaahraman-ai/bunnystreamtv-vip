// Title (30-60) and meta description (120-160) per page. Brand first. Focus keywords come from keyword-map.md.
export const meta = {
  home: {
    path: '/',
    updated: '2026-12-18',
    title: 'BunnyStream TV · 4K IPTV Provider with a 5-Day Refund',
    description: 'BunnyStream TV is an IPTV provider with one clear price list: the best IPTV subscription value from $5.75 a month, 40,000+ channels, 200,000+ VOD.',
  },
  pricing: {
    path: '/pricing/',
    updated: '2026-12-18',
    title: 'BunnyStream TV · IPTV Prices from $35 on One Clear List',
    description: 'BunnyStream TV IPTV prices on one list: $35, $49 or $69 for 3, 6 or 12 months, plus a 5-day refund. Best IPTV subscription, 40,000+ channels, 200,000+ VOD.',
  },
  channels: {
    path: '/channels/',
    updated: '2026-12-18',
    title: 'BunnyStream TV · IPTV Channel List: 40,000+ in 6 Groups',
    description: 'BunnyStream TV sorts its IPTV channel list into six groups, 40,000+ channels and 200,000+ VOD, so you find a channel fast. The best IPTV subscription.',
  },
  features: {
    path: '/features/',
    updated: '2026-12-18',
    title: 'BunnyStream TV · IPTV Features Included in Every Plan',
    description: 'BunnyStream TV IPTV features in the best IPTV subscription: 40,000+ channels, 200,000+ VOD, 4K, a TV guide, Xtream Codes and M3U logins, 5-day refund.',
  },
  devices: {
    path: '/devices/',
    updated: '2026-12-18',
    title: 'BunnyStream TV · IPTV Compatible Devices: Check First',
    description: 'BunnyStream TV lists IPTV compatible devices before you pay: Firestick, Android TV, Samsung, LG, Apple TV, MAG, phones, Windows, Mac, and each login.',
  },
  setup: {
    path: '/setup/',
    updated: '2026-12-18',
    title: 'BunnyStream TV · How to Set Up IPTV Without Guessing Logins',
    description: 'BunnyStream TV shows how to set up IPTV step by step on ten devices, with the Xtream Codes or M3U login named for each, and a 5-day refund if a fault stays.',
  },
  freeTrial: {
    path: '/free-trial/',
    updated: '2026-12-18',
    title: 'BunnyStream TV · IPTV Free Trial, Then a 5-Day Refund',
    description: 'BunnyStream TV IPTV free trial first, a 5-day refund after: test the best IPTV subscription, 40,000+ channels and 200,000+ VOD, then decide on a plan.',
  },
  reseller: {
    path: '/reseller/',
    updated: '2026-12-18',
    title: 'BunnyStream TV · IPTV Reseller Panel and Credit Packs',
    description: 'BunnyStream TV IPTV reseller panel packs run from 120 credits for $399 to 600 for $1,999, where one credit equals one month on one client connection.',
  },
  support: {
    path: '/support/',
    updated: '2026-12-18',
    title: 'BunnyStream TV · IPTV Troubleshooting: When a Refund Applies',
    description: 'BunnyStream TV IPTV troubleshooting table: each fault, what we do, and when the 5-day refund applies. Black screens, logins, empty lists and guide data.',
  },
  faq: {
    path: '/faq/',
    updated: '2026-12-18',
    title: 'BunnyStream TV · IPTV Questions and Answers Before You Pay',
    description: 'BunnyStream TV gives IPTV questions and answers on the doubts buyers raise first: price changes, the 5-day refund, the trial and which devices work.',
  },
  about: {
    path: '/about/',
    updated: '2026-12-18',
    title: 'BunnyStream TV · Who Runs It and How Support Works',
    description: 'BunnyStream TV sells IPTV subscriptions for homes in the USA, Canada and Europe. See who runs the service, what we sell and how our support team answers.',
  },
  contact: {
    path: '/contact/',
    updated: '2026-12-18',
    title: 'BunnyStream TV · Contact Support on WhatsApp, 24/7',
    description: 'BunnyStream TV contact page: message support on WhatsApp 24/7 for a free trial, plan advice or a fault, and see what to include so the first reply solves it.',
  },
  blog: {
    path: '/blog/',
    updated: '2026-12-18',
    title: 'BunnyStream TV · IPTV Tips on Data Use, VPNs and Choosing',
    description: 'BunnyStream TV blog with three IPTV tips: how much data a stream uses, whether a VPN helps, and how to test an IPTV provider before you pay. Each has a table.',
  },
  terms: {
    path: '/terms/',
    updated: '2026-12-18',
    title: 'BunnyStream TV · Terms of Service for IPTV Plans',
    description: 'BunnyStream TV terms of service: what a plan covers, how subscriptions are used, what we expect from customers and what happens when a plan ends or is shared.',
    noindex: true,
  },
  privacy: {
    path: '/privacy-policy/',
    updated: '2026-12-18',
    title: 'BunnyStream TV · Privacy Policy for Customers',
    description: 'BunnyStream TV privacy policy: which details we hold when you message us on WhatsApp, why we keep them, how long, and how to ask us to delete them.',
    noindex: true,
  },
  refund: {
    path: '/refund-policy/',
    updated: '2026-12-18',
    title: 'BunnyStream TV · Refund Policy and the 5-Day Window',
    description: 'BunnyStream TV refund policy: a 5-day window for technical faults that stay unresolved, what we need from you to review it, and how a refund is handled.',
    noindex: true,
  },
  dmca: {
    path: '/dmca/',
    updated: '2026-12-18',
    title: 'BunnyStream TV · DMCA Notice and Takedown Contact',
    description: 'BunnyStream TV DMCA page: how a rights holder sends a takedown notice, what the notice must contain, and how we reply to a valid request.',
    noindex: true,
  },
};

// One title/description per device guide (key = guide key). Never one template with the device swapped.
export const guideMeta = {
  firestick: {
    title: 'BunnyStream TV · IPTV Firestick Setup: Menus, Login, Fixes',
    description: 'BunnyStream TV IPTV Firestick setup with Downloader: the exact Fire TV menus, a player app, the login, and a table of fixes when a step fails.',
  },
  'android-tv': {
    title: 'BunnyStream TV · IPTV Android TV Setup for Google TV, Shield',
    description: 'BunnyStream TV IPTV Android TV setup for Google TV, Shield and TV boxes: install a player from Play Store, enter the Xtream login, and fix common errors.',
  },
  'samsung-tv': {
    title: 'BunnyStream TV · IPTV Samsung TV Setup: Apps Panel to Play',
    description: 'BunnyStream TV IPTV Samsung TV setup on Tizen: find a player in the Apps panel, add an M3U link or Xtream login, and what to do when no app is listed.',
  },
  'lg-tv': {
    title: 'BunnyStream TV · IPTV LG TV Setup: Content Store to Play',
    description: 'BunnyStream TV IPTV LG TV setup on webOS: open the LG Content Store, install a player, add your playlist or login, and fixes for a list that stays empty.',
  },
  'apple-tv': {
    title: 'BunnyStream TV · IPTV Apple TV Setup on tvOS in Five Steps',
    description: 'BunnyStream TV IPTV Apple TV setup on tvOS: install a player from the App Store, type the Xtream details with the Siri Remote, and fix a login that fails.',
  },
  'mag-box': {
    title: 'BunnyStream TV · IPTV MAG Box Setup: MAC Address and Portal',
    description: 'BunnyStream TV IPTV MAG box setup: find the MAC address, enter the portal URL in System settings, restart, and what to send support if the portal stays blank.',
  },
  iphone: {
    title: 'BunnyStream TV · IPTV iPhone Setup: App Store to AirPlay',
    description: 'BunnyStream TV IPTV iPhone setup that also works on iPad: install a player from the App Store, enter the login, and cast to a TV with AirPlay if you want.',
  },
  'android-phone': {
    title: 'BunnyStream TV · IPTV Android Phone Setup: Player and Cast',
    description: 'BunnyStream TV IPTV Android phone setup for phones and tablets: pick a Play Store player, add the Xtream login or M3U link, and cast to a TV with Chromecast.',
  },
  'windows-pc': {
    title: 'BunnyStream TV · IPTV Windows PC Setup: Player, M3U, Guide',
    description: 'BunnyStream TV IPTV Windows PC setup: install a player, paste your M3U link or Xtream login, load the guide, and what to check when a list will not load.',
  },
  mac: {
    title: 'BunnyStream TV · IPTV Mac Setup: Player, Login, Firewall',
    description: 'BunnyStream TV IPTV Mac setup on macOS: install a player, add an M3U link or Xtream login, allow the app through the firewall, and fix an empty playlist.',
  },
};
