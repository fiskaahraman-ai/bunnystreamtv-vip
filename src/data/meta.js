// Title (30-60) and meta description (120-160) per page. Brand first. Focus keywords come from keyword-map.md.
export const meta = {
  home: {
    path: '/',
    updated: '2026-12-21',
    title: 'IPTV Provider: One Price List, 5-Day Refund · BunnyStream TV',
    description: 'BunnyStream TV is an IPTV provider with one clear price list: the best IPTV subscription value from $5.75 a month, 40,000+ channels, 200,000+ VOD.',
  },
  pricing: {
    path: '/pricing/',
    updated: '2026-12-21',
    title: 'IPTV Prices: 3 Lengths, 3 Screens, One List · BunnyStream TV',
    description: 'BunnyStream TV IPTV prices on one list: $35, $49 or $69 for 3, 6 or 12 months, plus a 5-day refund. Best IPTV subscription, 40,000+ channels, 200,000+ VOD.',
  },
  channels: {
    path: '/channels/',
    updated: '2026-12-21',
    title: 'IPTV Channel List: 6 Groups, 4 Search Tips · BunnyStream TV',
    description: 'BunnyStream TV sorts its IPTV channel list into six groups, 40,000+ channels and 200,000+ VOD, so you find a channel fast. The best IPTV subscription.',
  },
  features: {
    path: '/features/',
    updated: '2026-12-21',
    title: 'IPTV Features You Get on 3, 6 and 12 Months · BunnyStream TV',
    description: 'BunnyStream TV IPTV features in the best IPTV subscription: 40,000+ channels, 200,000+ VOD, 4K, a TV guide, Xtream Codes and M3U logins, 5-day refund.',
  },
  devices: {
    path: '/devices/',
    updated: '2026-12-21',
    title: 'IPTV Compatible Devices: Which Login Fits · BunnyStream TV',
    description: 'BunnyStream TV checks IPTV compatible devices: ten device types, the player route of each and whether it takes Xtream Codes, an M3U link or a portal URL.',
  },
  setup: {
    path: '/setup/',
    updated: '2026-12-21',
    title: 'How to Set Up IPTV: 4 Steps on Any Device · BunnyStream TV',
    description: 'BunnyStream TV shows how to set up IPTV step by step on ten devices, with the Xtream Codes or M3U login named for each, and a 5-day refund if a fault stays.',
  },
  freeTrial: {
    path: '/free-trial/',
    updated: '2026-12-21',
    title: 'IPTV Free Trial: 7 Checks Before You Pay · BunnyStream TV',
    description: 'BunnyStream TV IPTV free trial on request through WhatsApp, with a test list to run on your own TV in the evening, so you pick a plan after you have seen it.',
  },
  reseller: {
    path: '/reseller/',
    updated: '2026-12-21',
    title: 'IPTV Reseller Panel: How a Credit Is Spent · BunnyStream TV',
    description: 'BunnyStream TV IPTV reseller panel maths: you spend credits per client, month and screen, and packs run from 120 credits at $399 to 600 at $1,999.',
  },
  support: {
    path: '/support/',
    updated: '2026-12-21',
    title: 'IPTV Troubleshooting: Fix by Symptom · BunnyStream TV',
    description: 'BunnyStream TV IPTV troubleshooting table: each fault, what we do, and when the 5-day refund applies. Black screens, logins, empty lists and guide data.',
  },
  faq: {
    path: '/faq/',
    updated: '2026-12-21',
    title: 'IPTV Questions and Answers: 10 Replies · BunnyStream TV',
    description: 'BunnyStream TV gives IPTV questions and answers on the doubts buyers raise first: price changes, the 5-day refund, the trial and which devices work.',
  },
  about: {
    path: '/about/',
    updated: '2026-12-21',
    title: 'The Support Team Behind the Plans · BunnyStream TV',
    description: 'BunnyStream TV sells IPTV subscriptions for homes in the USA, Canada and Europe. See who runs the service, what we sell and how our support team answers.',
  },
  contact: {
    path: '/contact/',
    updated: '2026-12-21',
    title: 'WhatsApp Support: Write This First Message · BunnyStream TV',
    description: 'BunnyStream TV support is a WhatsApp chat, open day and night. Put your device, country and the symptom in message one, and the first reply can solve it.',
  },
  blog: {
    path: '/blog/',
    updated: '2026-12-21',
    title: 'IPTV Tips: Data Use, VPNs, Provider Tests · BunnyStream TV',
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
    title: 'IPTV Firestick Setup: Downloader First · BunnyStream TV',
    description: 'BunnyStream TV IPTV Firestick setup with Downloader: the exact Fire TV menus, a player app, the login, and a table of fixes when a step fails.',
  },
  'android-tv': {
    title: 'IPTV Android TV Setup: Play Store, Xtream · BunnyStream TV',
    description: 'BunnyStream TV IPTV Android TV setup for Google TV, Shield and TV boxes: install a player from Play Store, enter the Xtream login, and fix common errors.',
  },
  'samsung-tv': {
    title: 'IPTV Samsung TV Setup: Tizen and M3U Link · BunnyStream TV',
    description: 'BunnyStream TV IPTV Samsung TV setup on Tizen: find a player in the Apps panel, add an M3U link or Xtream login, and what to do when no app is listed.',
  },
  'lg-tv': {
    title: 'IPTV LG TV Setup: Content Store, webOS · BunnyStream TV',
    description: 'BunnyStream TV explains IPTV LG TV setup on webOS in five steps: a Content Store player, your playlist or login, a test channel, and fixes for a blank list.',
  },
  'apple-tv': {
    title: 'IPTV Apple TV Setup: tvOS, Siri Remote · BunnyStream TV',
    description: 'BunnyStream TV IPTV Apple TV setup on tvOS: install a player from the App Store, type the Xtream details with the Siri Remote, and fix a login that fails.',
  },
  'mag-box': {
    title: 'IPTV MAG Box Setup: MAC, Servers, Portals · BunnyStream TV',
    description: 'BunnyStream TV IPTV MAG box setup: find the MAC address, enter the portal URL in System settings, restart, and what to send support if the portal stays blank.',
  },
  iphone: {
    title: 'IPTV iPhone Setup: App Store, AirPlay · BunnyStream TV',
    description: 'BunnyStream TV: IPTV iPhone setup that covers iPad too. Pick a player, paste the three Xtream fields, then use AirPlay for the TV, plus a fix per failed step.',
  },
  'android-phone': {
    title: 'IPTV Android Phone Setup: Play Store, Cast · BunnyStream TV',
    description: 'BunnyStream TV IPTV Android phone setup for phones and tablets: pick a Play Store player, add the Xtream login or M3U link, and cast to a TV with Chromecast.',
  },
  'windows-pc': {
    title: 'IPTV Windows PC Setup: VLC or a Player App · BunnyStream TV',
    description: 'BunnyStream TV IPTV Windows PC setup: install a player, paste your M3U link or Xtream login, load the guide, and what to check when a list will not load.',
  },
  mac: {
    title: 'IPTV Mac Setup: macOS, VLC, Open Anyway · BunnyStream TV',
    description: 'BunnyStream TV IPTV Mac setup on macOS: install a player, add an M3U link or Xtream login, allow the app through the firewall, and fix an empty playlist.',
  },
};
