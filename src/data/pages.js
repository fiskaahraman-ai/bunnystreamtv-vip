// Content pages rendered by src/app/[slug]/page.js. Blocks use the markup of src/lib/rich.jsx.
const home = { label: 'Home', href: '/' };

export const pages = {
  channels: {
    meta: 'channels',
    crumbs: [home, { label: 'Channels', href: '/channels/' }],
    h1: 'IPTV channel list: six groups and how to find your channels',
    lead: 'This IPTV channel list explains how the 40,000+ live channels at BunnyStream TV are grouped, what each group holds and how to reach a channel quickly inside a player. We name groups, not individual channels, because the line-up on the server can change.',
    sections: [
      {
        blocks: [
          { t: 'h2', x: 'How the IPTV channel list is grouped' },
          { t: 'p', x: 'Every channel sits in one group. Players show the groups as a left-hand menu or as tabs, so you open a group first and a channel second. These are the six we use.' },
          {
            t: 'table',
            caption: 'The six groups of the BunnyStream TV channel list',
            head: ['Group', 'What you find in it', 'Where it helps most'],
            rows: [
              ['Sports', 'Live matches and sports news, from local leagues to events on other continents', 'Match evenings, where a stream must hold for two hours'],
              ['Movies', 'Channels that play films around the clock, plus links into the on-demand library', 'A quiet weekend when you do not want to pick a title'],
              ['Series', 'Channels with episodes in a row, and the on-demand series shelf', 'Catching up on a show without searching each episode'],
              ['Kids', 'Children\'s channels kept in one group', 'Handing a tablet to a child and pointing at one list'],
              ['News', 'Local, national and world news in several languages', 'Morning news before work, or a second language at home'],
              ['International', 'Channels in many languages and regions', 'Homes that watch in more than one language'],
            ],
          },
          { t: 'p', x: 'Behind the live groups sits an on-demand library of 200,000+ movies and series. It is separate from the channels, so a film you start does not need to match a broadcast time. The [IPTV features that every plan holds](/features/) shows how the library, the TV guide and the logins fit together.' },
        ],
      },
      {
        alt: true,
        blocks: [
          { t: 'h2', x: 'Finding one channel among 40,000+' },
          { t: 'p', x: 'A list this size is not meant to be scrolled. Four habits make it quick:' },
          { t: 'ol', items: [
            'Open the group first. Choosing Sports before you search cuts the list to a fraction of the full size.',
            'Use the search box with part of a name. Most players match any part of the title, so a short word beats a full phrase.',
            'Add the channels you watch every week to favourites. After a week the favourites list is the only one you open.',
            'Look at the TV guide once. The guide grid shows what is on across a group, which is faster than opening channels one at a time. If the grid stays empty, the [symptom table](/support/) lists the usual fixes for missing guide data.',
          ] },
          { t: 'h2', x: 'What this page does not promise' },
          { t: 'note', x: 'Channels are added, renamed and removed on the server, so a fixed list printed here would be wrong within weeks. If you need one channel or one country before you pay, [ask for a free trial](/free-trial/) and look for it in the player, or message support on WhatsApp.' },
          { t: 'p', x: 'Streams come in Full HD and, where the source provides it, 4K. A 4K stream needs more speed than Full HD, and [how much data IPTV uses](/blog/how-much-data-does-iptv-use/) puts figures on it. The article on [choosing an IPTV provider](/blog/how-to-choose-an-iptv-provider/) shows how to test your own line during a trial.' },
        ],
      },
    ],
    cta: { title: 'Look for your own channels first', text: 'A trial login lets you search the IPTV channel list on your own TV. Or read the [plan prices](/pricing/) when you are ready.', waText: 'Hello BunnyStream TV, I would like a free trial to check the channel list. My device is: ', waLabel: 'Ask for a trial' },
  },

  features: {
    meta: 'features',
    crumbs: [home, { label: 'Features', href: '/features/' }],
    h1: 'IPTV features, listed: nine things every BunnyStream TV plan holds',
    lead: 'These IPTV features come with every plan, whether you buy 3, 6 or 12 months and whichever screen count you choose. Only the length and the number of screens change the price; the line-up and the tools below stay the same.',
    sections: [
      {
        blocks: [
          { t: 'h2', x: 'IPTV features included in every plan' },
          {
            t: 'table',
            caption: 'IPTV features in every BunnyStream TV plan',
            head: ['Feature', 'What you get', 'Where you notice it'],
            rows: [
              ['Live channels', '40,000+ channels in six groups', 'The [list of IPTV channels](/channels/) in your player'],
              ['On demand', '200,000+ movies and series', 'The Movies and Series tabs'],
              ['Picture quality', '4K and Full HD streams', 'A source that offers 4K plays in 4K on a screen and a connection that can take it'],
              ['TV guide', 'EPG programme grid for live channels', 'The guide screen, after the first load'],
              ['Logins', 'Xtream Codes and M3U', 'Both work in most player apps; see [which login suits your device](/devices/)'],
              ['Uptime', '99.9% server uptime', 'Evenings and match days, when load is highest'],
              ['Support', 'WhatsApp, 24/7', 'Any step of [setup](/setup/) or a fault'],
              ['Free trial', 'On request through WhatsApp', 'Before you pay, via the [free trial](/free-trial/) steps'],
              ['Refund window', '5 days for technical faults that stay unresolved', 'Explained in the [refund policy](/refund-policy/)'],
            ],
          },
        ],
      },
      {
        alt: true,
        blocks: [
          { t: 'h2', x: 'What a plan does not include' },
          { t: 'ul', items: [
            'No player app. The subscription gives you a login; you install a player on each device, and the [device guides](/setup/) name the menus.',
            'No 1-month or 24-month plan. We sell 3, 6 and 12 months only, so every [IPTV plan price](/pricing/) belongs to one of those three.',
            'No screens beyond the number you buy. One, two or three screens can play at the same moment.',
            'No promise about your own internet. A 4K stream needs a faster line and more data than Full HD (the [data per hour table](/blog/how-much-data-does-iptv-use/) has the figures), and a weak Wi-Fi signal cannot be fixed from our side.',
          ] },
          { t: 'h2', x: 'Which login to use' },
          { t: 'p', x: 'Xtream Codes gives a server address, a username and a password, and a good player then loads channels, on-demand titles and the guide together. M3U is a single playlist link, which loads channels and titles but may need a separate guide address. When both are possible, pick Xtream Codes; use M3U for players that only accept a link.' },
        ],
      },
    ],
    cta: { title: 'See the plans behind these IPTV features', text: 'Plans differ only in length and screens. Compare [the prices per month](/pricing/) or test first.', waText: 'Hello BunnyStream TV, I have a question about the features: ', waLabel: 'Ask about a feature', href: '/pricing/', hrefLabel: 'see the prices' },
  },

  devices: {
    meta: 'devices',
    crumbs: [home, { label: 'Devices', href: '/devices/' }],
    h1: 'IPTV compatible devices: what works and which login to use',
    lead: 'The list of IPTV compatible devices below tells you, before you pay, which player route each device uses and whether it takes an Xtream Codes login, an M3U link or a portal URL. BunnyStream TV runs through a player app, so what matters is whether your device can install one.',
    sections: [
      {
        narrow: false,
        blocks: [
          { t: 'h2', x: 'IPTV compatible devices at a glance' },
          {
            t: 'table',
            caption: 'Device, player route, login and guide',
            head: ['Device', 'How you get a player', 'Login that fits', 'Guide'],
            rows: [
              ['Firestick and Fire TV', 'Downloader, then a player app', 'Xtream Codes or M3U', '[Fire TV Stick guide](/setup/iptv-firestick/)'],
              ['Android TV and Google TV', 'Google Play Store', 'Xtream Codes or M3U', '[Google TV and Shield guide](/setup/iptv-android-tv/)'],
              ['Samsung TV (Tizen)', 'Apps panel, if a player is listed for your model', 'M3U link or Xtream Codes', '[Tizen player guide](/setup/iptv-samsung-tv/)'],
              ['LG TV (webOS)', 'LG Content Store', 'M3U link or Xtream Codes', '[webOS player guide](/setup/iptv-lg-tv/)'],
              ['Apple TV (tvOS)', 'App Store', 'Xtream Codes or M3U', '[tvOS player guide](/setup/iptv-apple-tv/)'],
              ['MAG box', 'Built-in portal', 'Portal URL and MAC address', '[MAG portal URL guide](/setup/iptv-mag-box/)'],
              ['iPhone and iPad', 'App Store', 'Xtream Codes or M3U', '[iPhone and iPad guide](/setup/iptv-iphone/)'],
              ['Android phone and tablet', 'Google Play Store', 'Xtream Codes or M3U', '[Android tablet and phone guide](/setup/iptv-android-phone/)'],
              ['Windows PC', 'A desktop player app', 'M3U link or Xtream Codes', '[Windows player app guide](/setup/iptv-windows-pc/)'],
              ['Mac', 'A desktop player app', 'M3U link or Xtream Codes', '[macOS player guide](/setup/iptv-mac/)'],
            ],
          },
        ],
      },
      {
        alt: true,
        blocks: [
          { t: 'h2', x: 'Check three things before you order' },
          { t: 'ol', items: [
            'Can the device install an app? Smart TVs from the last several years usually can. A television with no app store needs a stick or box.',
            'Is a player listed for your exact model? Samsung and LG store catalogues differ by model year and region, so look in the store on your own TV or [ask for a trial](/free-trial/) to confirm.',
            'Does the device have enough memory? On a Firestick, keep at least 500 MB free. An old first-generation stick loads a large guide slowly whatever the service.',
          ] },
          { t: 'p', x: 'Count screens at the same time, not devices that hold the app. Three TVs can all have the app installed while only two play in the evening, which is the two-screen plan. The [pricing page](/pricing/) shows each case.' },
        ],
      },
    ],
    cta: { title: 'Not sure your device will work?', text: 'Write the model number to us on WhatsApp and we name the route that fits it among the IPTV compatible devices, or follow the [setup steps](/setup/) for the closest device.', waText: 'Hello BunnyStream TV, can you check if my device works? The model is: ', waLabel: 'Check my device' },
  },

  setup: {
    meta: 'setup',
    crumbs: [home, { label: 'Setup', href: '/setup/' }],
    h1: 'How to set up IPTV on your device',
    lead: 'This page shows how to set up IPTV in about a quarter of an hour per device: gather three things, pick your device from the table, then follow its guide with the real menu names. Every guide ends with a table of what to do when a step fails.',
    sections: [
      {
        blocks: [
          { t: 'h2', x: 'What to gather before you start' },
          { t: 'ul', items: [
            'Your BunnyStream TV login in whichever form fits your device: Xtream Codes details, an M3U link or a MAG portal address. [Ask on WhatsApp](wa:trial) if none has reached you yet.',
            'The device on the same Wi-Fi or a network cable, with a few hundred megabytes free.',
            'Ten quiet minutes and the remote nearby. Typing a long URL is slow, so keep the login message open on your phone to copy from.',
          ] },
          { t: 'h2', x: 'Pick your device' },
          {
            t: 'table',
            caption: 'Ten device guides, the usual login and the time each takes',
            head: ['Device', 'Usual login', 'About how long', 'Open the guide'],
            rows: [
              ['Firestick and Fire TV', 'Xtream Codes', '15 minutes', '[IPTV Firestick setup](/setup/iptv-firestick/)'],
              ['Android TV and Google TV', 'Xtream Codes', '10 minutes', '[IPTV Android TV setup](/setup/iptv-android-tv/)'],
              ['Samsung TV', 'M3U link', '15 minutes', '[IPTV Samsung TV setup](/setup/iptv-samsung-tv/)'],
              ['LG TV', 'M3U link', '15 minutes', '[IPTV LG TV setup](/setup/iptv-lg-tv/)'],
              ['Apple TV', 'Xtream Codes', '10 minutes', '[IPTV Apple TV setup](/setup/iptv-apple-tv/)'],
              ['MAG box', 'Portal URL', '10 minutes', '[IPTV MAG box setup](/setup/iptv-mag-box/)'],
              ['iPhone and iPad', 'Xtream Codes', '5 minutes', '[IPTV iPhone setup](/setup/iptv-iphone/)'],
              ['Android phone and tablet', 'Xtream Codes', '5 minutes', '[IPTV Android phone setup](/setup/iptv-android-phone/)'],
              ['Windows PC', 'M3U link', '10 minutes', '[IPTV Windows PC setup](/setup/iptv-windows-pc/)'],
              ['Mac', 'M3U link', '10 minutes', '[IPTV Mac setup](/setup/iptv-mac/)'],
            ],
          },
        ],
      },
      {
        alt: true,
        blocks: [
          { t: 'h2', x: 'How to set up IPTV: the same four steps on every device' },
          { t: 'steps', items: [
            { title: 'Install a player app', body: 'The route differs (store, Downloader, built-in portal) but the aim is the same: an app that can read an IPTV login.' },
            { title: 'Add the login', body: 'Choose the Xtream Codes option, or paste the M3U link. Copy the details exactly; one trailing space makes the login fail.' },
            { title: 'Wait for the first load', body: 'Channels appear first, then on-demand titles, then the guide. The guide can take a few minutes the first time.' },
            { title: 'Open a channel and test', body: 'Check picture and sound on one live channel and one on-demand title before you close the app. If something fails, the [troubleshooting table for IPTV](/support/) points to the cause.' },
          ] },
          { t: 'p', x: 'Still comparing devices? The [compatibility table](/devices/) says which ones need a player route you may not have.' },
        ],
      },
    ],
    cta: { title: 'Stuck on a step?', text: 'Not sure how to set up IPTV on your model? Tell us the device and the step on WhatsApp. If you have no login yet, [request a trial](/free-trial/) first.', waText: 'Hello BunnyStream TV, I need help with setup. My device is: ', waLabel: 'Get setup help' },
  },

  support: {
    meta: 'support',
    crumbs: [home, { label: 'Support', href: '/support/' }],
    h1: 'IPTV troubleshooting: find your symptom, then the fix',
    lead: 'This IPTV troubleshooting page is organised by what you see on screen. Find the symptom, read the usual cause and try the fix; most problems take under five minutes. If the fix does not work, the last section lists what to send so support can solve it on the first reply.',
    sections: [
      {
        narrow: false,
        blocks: [
          { t: 'h2', x: 'IPTV troubleshooting table: fault, fix and when the refund applies' },
          {
            t: 'table',
            caption: 'Common IPTV faults and what usually clears them',
            head: ['What you see', 'Usual cause', 'Fix to try first', 'What we do, and when the refund applies'],
            rows: [
              ['Login failed or invalid details', 'A typo, an extra space or a wrong server URL', 'Type the three fields again from the original message. The server URL starts with http and has no trailing space.', 'Support checks the account is active and resends the details. Applies only if a correct login still fails after support has reset it.'],
              ['Black screen, sound plays', 'Player decoding setting', 'Switch the player\'s decoder between hardware and software in its settings.', 'We send the decoder setting for your player. Applies only if switching it does not help on a second device.'],
              ['Black screen and no sound on every channel', 'The login expired or the device is offline', 'Open any website on the same device. If it loads, message support with the time.', 'We check the login and that the server answers. Applies if the server fails for your login and support cannot clear it within 5 days.'],
              ['Channel list is empty', 'The playlist did not finish loading', 'Refresh the playlist from the player\'s settings and wait a few minutes before judging it.', 'We refresh the playlist from our side and resend the link. Applies if the list stays empty after a fresh link.'],
              ['TV guide is empty or shows the wrong time', 'Guide data not loaded, or a time zone offset', 'Refresh the guide, then set the player\'s guide time shift in its settings.', 'We confirm the guide link and the time shift for your region. Not a refund case alone, because the guide is an extra to the channels.'],
              ['Stream stalls in the evening only', 'Busy Wi-Fi or a busy line', 'Move the device to a cable, or pause other devices for ten minutes and compare. Heavy picture settings add up too; see [how much data IPTV uses](/blog/how-much-data-does-iptv-use/). A VPN can slow a line too; [VPN and IPTV speed](/blog/do-you-need-a-vpn-for-iptv/) has a test.', 'We ask for two timed tests, one on a cable and one on Wi-Fi. Applies only if the cable test also stalls and support cannot clear it.'],
              ['App not installed on a Firestick', 'Not enough storage', 'Free space in Settings, My Fire TV, About, Storage, then install again.', 'We name a player that fits the storage you have. Not a refund case: the cause is the stick, not the service.'],
              ['Works on one screen, not on another', 'More screens playing than the plan covers', 'Stop one stream. See the [plans by screens](/pricing/).', 'We check how many screens your plan covers. Not a refund case: it is the screen limit of the plan.'],
            ],
          },
        ],
      },
      {
        alt: true,
        blocks: [
          { t: 'h2', x: 'What to send support' },
          { t: 'ul', items: [
            'The device model and the player app name.',
            'The time the fault started and whether it affects one channel or all of them.',
            'A photo of the error text, taken with a phone.',
            'The result of the fix you tried from the table.',
          ] },
          { t: 'h2', x: 'The refund window' },
          { t: 'p', x: 'Not sure what to write? The [contact page](/contact/) lists what to put in a first message. A technical fault that stays unresolved after IPTV troubleshooting with support is covered by the 5-day refund window. The [refund policy](/refund-policy/) says what we need from you. Setup problems are also covered step by step in the [device guides](/setup/).' },
        ],
      },
    ],
    cta: { title: 'Fix not in the table?', text: 'Support replies on WhatsApp at any hour. A photo of the screen saves a round of questions.', waText: 'Hello BunnyStream TV, I have a fault. Device, the time it started and what I see: ', waLabel: 'Message support' },
  },

  'free-trial': {
    meta: 'freeTrial',
    crumbs: [home, { label: 'Free trial', href: '/free-trial/' }],
    h1: 'IPTV free trial: ask on WhatsApp, then run seven checks',
    lead: 'An IPTV free trial lets you try BunnyStream TV on your own device before any payment. You ask on WhatsApp, receive a login and run a short test list in the evening, when streams are under most load. The checklist below is the part most trial pages leave out.',
    sections: [
      {
        blocks: [
          { t: 'h2', x: 'How the IPTV free trial works' },
          { t: 'steps', items: [
            { title: 'Message us on WhatsApp', body: 'Tell us your device, your country and whether you plan one, two or three screens. The button on this page opens the chat with the first line already written.' },
            { title: 'Receive a trial login', body: 'The reply holds your trial login: server address, username and password for most players, an M3U link for others, or a portal address if you own a MAG box. It also names the day the login stops.' },
            { title: 'Install a player', body: 'Follow the [IPTV setup guide for your device](/setup/). Allow a quarter of an hour on a TV.' },
            { title: 'Run the test list below', body: 'Do it at the hour you normally watch, not at noon.' },
          ] },
        ],
      },
      {
        alt: true,
        blocks: [
          { t: 'h2', x: 'The test list' },
          {
            t: 'table',
            caption: 'Seven checks for a trial, with what good looks like',
            head: ['Check', 'How to run it', 'What good looks like'],
            rows: [
              ['A live channel from your favourite group', 'Open it and leave it on for twenty minutes', 'No stall and no drop in picture quality'],
              ['An evening hour', 'Repeat the first check between 7 and 10 pm', 'Same result as in the afternoon'],
              ['One on-demand film', 'Start it and skip forward twice', 'Starts within a few seconds and skips cleanly'],
              ['The TV guide', 'Open the guide grid for one group', 'Shows programme names at the right time'],
              ['Your slowest device', 'Run the same channel on it', 'Plays without long pauses'],
              ['A second screen', 'Play a different channel on another device, if you plan two screens', 'Both play at once'],
              ['Support', 'Send one question on WhatsApp', 'A person replies with a clear answer'],
            ],
          },
          { t: 'p', x: 'Write the results down. If every row is good, the [prices per screen](/pricing/) are the next step. If one fails, send that row to support first; a fault that appears in a trial is the easiest kind to fix.' },
          { t: 'h2', x: 'After the trial' },
          { t: 'p', x: 'Choose a plan length on the [pricing page](/pricing/), or read the [IPTV provider checklist](/blog/how-to-choose-an-iptv-provider/) to compare us with any other seller you are testing.' },
        ],
      },
    ],
    cta: { title: 'Ask for your trial login', text: 'One message with your device is enough to start an IPTV free trial. Support replies at any hour.', waText: 'Hello BunnyStream TV, I would like a free trial. My device is: ', waLabel: 'Ask for a free trial' },
  },

  reseller: {
    meta: 'reseller',
    crumbs: [home, { label: 'Reseller', href: '/reseller/' }],
    h1: 'IPTV reseller panel: count your credits before you buy a pack',
    lead: 'The BunnyStream TV IPTV reseller panel works on credits. One credit covers one month on one client connection, and credits are sold in packs from 120 to 600 for $399 to $1,999. This page shows how to count the credits you need.',
    sections: [
      {
        blocks: [
          { t: 'h2', x: 'How the IPTV reseller panel counts credits' },
          { t: 'p', x: 'You buy a pack, then spend credits on the clients you set up. A client who takes three months on one screen uses three credits. A client with two screens for a year uses twenty-four credits. Credits are the unit; we do not tell you what to charge your clients.' },
          { t: 'p', x: 'Both ends of the range work out to about $3.33 a credit: $399 for 120 credits and $1,999 for 600 credits.' },
          {
            t: 'table',
            caption: 'Worked examples of credits needed',
            head: ['Clients and plan', 'Calculation', 'Credits'],
            rows: [
              ['10 clients, 3 months, 1 screen', '10 x 3 x 1', '30'],
              ['20 clients, 6 months, 1 screen', '20 x 6 x 1', '120'],
              ['25 clients, 12 months, 1 screen', '25 x 12 x 1', '300'],
              ['10 clients, 12 months, 2 screens', '10 x 12 x 2', '240'],
            ],
          },
        ],
      },
      {
        alt: true,
        blocks: [
          { t: 'h2', x: 'Before you buy a pack' },
          { t: 'ul', items: [
            'Test the service yourself with a [free trial](/free-trial/) so you know what your clients will see.',
            'Learn the [setup steps](/setup/) for the devices your clients own; most questions you will get are setup questions.',
            'Read the [terms of service](/terms/) and the [refund policy](/refund-policy/) so you can explain them.',
          ] },
          { t: 'p', x: 'Retail prices for end customers are on the [pricing page](/pricing/); resellers set their own prices and carry their own support for their clients.' },
        ],
      },
    ],
    cta: { title: 'Talk to us about credits', text: 'Say how many clients you expect and which devices they own, and we size the IPTV reseller panel pack to match.', waText: 'Hello BunnyStream TV, I would like to know more about the reseller credit packs: ', waLabel: 'Ask about credits' },
  },

  faq: {
    meta: 'faq',
    crumbs: [home, { label: 'FAQ', href: '/faq/' }],
    h1: 'IPTV questions and answers',
    lead: 'These IPTV questions and answers come from what customers ask us before and after they order: prices, the free trial, screens, refunds, devices and the name. Each answer links to the page that goes deeper.',
    sections: [
      {
        blocks: [
          { t: 'h2', x: 'Ten IPTV questions and answers before you order' },
          { t: 'faq', items: [
            { q: 'How much does BunnyStream TV cost?', a: 'A single screen is $35 for 3 months, $49 for 6 and $69 for 12; dividing the longest plan by 12 gives our lowest rate, $5.75 a month. [Two and three screens](/pricing/) are on the pricing page.' },
            { q: 'Can I try it before I pay?', a: 'Yes. A trial login is sent on request through WhatsApp; the [test list](/free-trial/) says what to check.' },
            { q: 'How many screens can play at the same time?', a: 'Up to the number on your plan: one, two or three. Only screens that are playing at that moment count.' },
            { q: 'Is it BunnyStream TV or BunnyStream IPTV?', a: 'We write BunnyStream TV. People also type BunnyStream IPTV, BunnyStream, Bunny Stream TV or bunnystreamtv, and all of them lead to this site.' },
            { q: 'Which devices work?', a: 'It runs on anything that can install a player: Firestick and Fire TV, Android TV, Samsung and LG sets, Apple TV, MAG boxes, phones, tablets and computers. See which login each takes in the [device table](/devices/).' },
            { q: 'Do you give a refund?', a: 'A 5-day window covers technical faults that stay unresolved after support has worked on them. Read the [refund policy](/refund-policy/) for what we need.' },
            { q: 'What is the difference between Xtream Codes and M3U?', a: 'Xtream Codes is a server address with a username and password; M3U is one playlist link. Xtream Codes loads the guide together with the channels in most players. The [features page](/features/) has the comparison.' },
            { q: 'What if a channel stops working?', a: 'Try the [IPTV troubleshooting table](/support/) first, then message support with the channel and the time. Support answers on WhatsApp at any hour.' },
            { q: 'Do you sell reseller credits?', a: 'Yes, in packs of 120 to 600 credits. See the [IPTV reseller panel](/reseller/) for the maths.' },
            { q: 'Which countries do you serve?', a: 'The USA, Canada and Europe.' },
          ] },
        ],
      },
    ],
    cta: { title: 'Question not here?', text: 'More IPTV questions and answers? Ask on WhatsApp and a person replies, see the [contact page](/contact/), or read [about the service](/about/).', waText: 'Hello BunnyStream TV, I have a question: ', waLabel: 'Ask a question' },
  },

  about: {
    meta: 'about',
    crumbs: [home, { label: 'About', href: '/about/' }],
    h1: 'The support team behind BunnyStream TV',
    lead: 'Who is behind BunnyStream TV? A support team that sells IPTV plans to households in the USA, Canada and Europe. This page covers what we sell, how that team works and how our name is spelled.',
    sections: [
      {
        blocks: [
          { t: 'h2', x: 'What we sell' },
          { t: 'p', x: 'We sell three plan lengths, 3, 6 and 12 months, and you decide whether one, two or three screens may play together. None of the three is a cut-down version. Whichever you pick, you get the whole catalogue: live channels (40,000+), on-demand films and series (200,000+), the TV guide, and Full HD or 4K streams. [The plan prices](/pricing/) are fixed and listed in US dollars.' },
          { t: 'h2', x: 'How support works' },
          { t: 'p', x: 'Support is a team that answers on WhatsApp at any hour. Articles on this site are written by the same team and signed "Support team"; we do not invent named authors. The [troubleshooting table](/support/) covers the faults we see most, and the [contact page](/contact/) says what to put in a first message.' },
          { t: 'h2', x: 'How the name is written' },
          { t: 'p', x: 'The service is BunnyStream TV, an [IPTV provider](/) for homes in the USA, Canada and Europe. Searchers also type BunnyStream IPTV, BunnyStream or Bunny Stream TV, and we answer to all of them. We run our own service and our own site, and our name is not connected to any other company with a similar word in its name.' },
          { t: 'p', x: 'To start, [ask for a free trial](/free-trial/) or read the [questions we hear most](/faq/).' },
        ],
      },
    ],
  },

  contact: {
    meta: 'contact',
    crumbs: [home, { label: 'Contact', href: '/contact/' }],
    h1: 'Message BunnyStream TV: what to write first',
    lead: 'The fastest way to reach BunnyStream TV is WhatsApp, at any hour. This page says what to put in the first message so the reply solves the question and not just opens a conversation.',
    sections: [
      {
        blocks: [
          { t: 'h2', x: 'What to write in the first message' },
          { t: 'ul', items: [
            'For a trial or a plan: your device model, your country and how many screens you plan.',
            'For a fault: the device, the player app, what you see on screen and when it started. A photo helps.',
            'For reseller credits: how many clients you expect and the devices they use.',
          ] },
          { t: 'p', x: 'Before writing, read the [answers to common IPTV questions](/faq/) and the [symptom table](/support/); many answers are there. Reseller clients can first see how the [reseller panel for IPTV](/reseller/) counts credits. There is no phone number to call: all support is in WhatsApp chat.' },
        ],
      },
    ],
    cta: { title: 'Open the chat', text: 'One tap opens WhatsApp with a first line already typed.', waText: 'Hello BunnyStream TV, I have a question: ', waLabel: 'Chat on WhatsApp' },
  },

  terms: {
    meta: 'terms',
    crumbs: [home, { label: 'Terms of service', href: '/terms/' }],
    h1: 'Terms of service',
    lead: 'These terms describe what a BunnyStream TV plan covers and what we expect from customers. Last reviewed December 18, 2026.',
    sections: [
      {
        blocks: [
          { t: 'h2', x: 'What you are buying' },
          { t: 'p', x: 'A plan of 3, 6 or 12 months for the number of screens named at the order, one login per plan. The line-up and features are those listed on the [features page](/features/) when you order.' },
          { t: 'h2', x: 'How a plan may be used' },
          { t: 'ul', items: [
            'For private viewing in your own home, on up to the number of screens you bought.',
            'Do not share a login outside your household or resell a plan unless you hold reseller credits.',
            'Do not use the service to break the rules where you live. You are responsible for what you watch.',
          ] },
          { t: 'h2', x: 'Payment, refunds and ending a plan' },
          { t: 'p', x: 'Prices are in US dollars. The [refund policy](/refund-policy/) covers technical faults that stay unresolved for 5 days. A plan ends at the end of its period unless you renew; we do not renew silently.' },
          { t: 'h2', x: 'Changes' },
          { t: 'p', x: 'Channels and titles on the server change over time, so the line-up is not fixed. We may update these terms; the date above shows the last review.' },
        ],
      },
    ],
  },

  'privacy-policy': {
    meta: 'privacy',
    crumbs: [home, { label: 'Privacy policy', href: '/privacy-policy/' }],
    h1: 'Privacy policy',
    lead: 'This policy says what BunnyStream TV keeps when you use this site and message us on WhatsApp. Last reviewed December 18, 2026.',
    sections: [
      {
        blocks: [
          { t: 'h2', x: 'What we hold' },
          { t: 'p', x: 'When you message us, WhatsApp gives us your number and the text you send. We also hold the device and country you mention and the details of your plan. We do not ask for ID and we do not put payment card numbers in chat.' },
          { t: 'h2', x: 'Why we keep it' },
          { t: 'p', x: 'To reply, to set up your login, to answer a later fault and to handle a refund request under the [refund policy](/refund-policy/).' },
          { t: 'h2', x: 'This website' },
          { t: 'p', x: 'The site does not ask you to create an account. The WhatsApp tip box remembers only that you closed it, inside your own browser session.' },
          { t: 'h2', x: 'Deleting your details' },
          { t: 'p', x: 'Message us from the number you used and ask for deletion. We remove what we hold unless we must keep a record of a refund. See also the [terms of service](/terms/).' },
        ],
      },
    ],
  },

  'refund-policy': {
    meta: 'refund',
    crumbs: [home, { label: 'Refund policy', href: '/refund-policy/' }],
    h1: 'Refund policy',
    lead: 'A technical fault that is still open after five days of working with support can be refunded. Last reviewed December 18, 2026.',
    sections: [
      {
        blocks: [
          { t: 'h2', x: 'When a refund applies' },
          { t: 'p', x: 'If a fault stops you using the service and support cannot resolve it within 5 days of your order, you can ask for a refund. Try the [symptom table](/support/) and tell support what you tried.' },
          { t: 'h2', x: 'What we need from you' },
          { t: 'ul', items: [
            'The device model and the player app.',
            'A description or photo of the fault and the times it happened.',
            'Your reply to the fixes support suggested.',
          ] },
          { t: 'h2', x: 'What is not covered' },
          { t: 'p', x: 'A change of mind, a device that cannot install a player (check the [device table](/devices/) before you order), or a home network too slow for the stream you chose. A [free trial](/free-trial/) is the way to find those out without paying.' },
          { t: 'h2', x: 'How a refund is made' },
          { t: 'p', x: 'We confirm the decision on WhatsApp and return the money by the route you paid with.' },
        ],
      },
    ],
  },

  dmca: {
    meta: 'dmca',
    crumbs: [home, { label: 'DMCA', href: '/dmca/' }],
    h1: 'DMCA notices',
    lead: 'This page explains how a rights holder can send BunnyStream TV a takedown notice. Last reviewed December 18, 2026.',
    sections: [
      {
        blocks: [
          { t: 'h2', x: 'What a notice must contain' },
          { t: 'ul', items: [
            'Your name and a way to reach you.',
            'A description of the work you say is affected.',
            'Where on our service you found it.',
            'A statement that you act for the rights holder and that the notice is accurate.',
          ] },
          { t: 'h2', x: 'Where to send it' },
          { t: 'p', x: 'Use the [contact page](/contact/) and write "DMCA notice" in the first line. We read every notice and reply to a complete one.' },
          { t: 'h2', x: 'What we do' },
          { t: 'p', x: 'For a valid notice we look at the item, remove access where we can and tell you the result. Our [terms of service](/terms/) say how customers may use a plan.' },
        ],
      },
    ],
  },
};
