// Central facts for BunnyStream TV. Only confirmed facts live here.
export const site = {
  name: 'BunnyStream TV',
  url: 'https://www.bunnystreamtv.vip',
  domain: 'bunnystreamtv.vip',
  alternateNames: ['BunnyStream IPTV', 'BunnyStream', 'Bunny Stream TV', 'BunnyStreamTV', 'Bunnystream'],
  whatsapp: '212753936672', // only inside wa.me links, never shown as text
  published: '2026-12-18',
  updated: '2026-12-18',
  facts: { channels: '40,000+', vod: '200,000+', uptime: '99.9%', refundDays: 5, lowestMonthly: '$5.75' },
};

export const waLink = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const wa = {
  trial: 'Hello BunnyStream TV, I would like a free trial. My device is: ',
  help: 'Hello BunnyStream TV, I have a fault. Device, the time it started and what I see: ',
  general: 'Hello BunnyStream TV, I have a question before I order: ',
  reseller: 'Hello BunnyStream TV, I would like to know more about the reseller credit packs: ',
};

export const nav = {
  main: [
    { href: '/pricing/', label: 'Prices' },
    { href: '/channels/', label: 'Channels' },
    { href: '/features/', label: 'Features' },
    { href: '/setup/', label: 'Setup' },
    { href: '/support/', label: 'Support' },
  ],
  more: [
    { href: '/devices/', label: 'Devices' },
    { href: '/free-trial/', label: 'Free trial' },
    { href: '/reseller/', label: 'Reseller' },
    { href: '/faq/', label: 'FAQ' },
    { href: '/blog/', label: 'Blog' },
    { href: '/about/', label: 'About' },
    { href: '/contact/', label: 'Contact' },
  ],
  policies: [
    { href: '/terms/', label: 'Terms of service' },
    { href: '/privacy-policy/', label: 'Privacy policy' },
    { href: '/refund-policy/', label: 'Refund policy' },
    { href: '/dmca/', label: 'DMCA' },
  ],
};
