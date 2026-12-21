# bunnystreamtv.vip: new project

- Status: **new project**, built by the domain pipeline (see ../../CLAUDE.md).
- Brand: **BunnyStream TV** (main spelling, owner decision Dec 18 2026; variants: BunnyStream, Bunny Stream TV, BunnyStreamTV, BunnyStream IPTV, bunnystreamtv). qa-check <Brand> = `BunnyStream TV`.
- Domain: **bunnystreamtv.vip**. Canonical URL: **https://www.bunnystreamtv.vip** (always www, playbook §13).
- WhatsApp number: **+212753936672** (wa.me link: https://wa.me/212753936672). Never show the number as visible text (QA rule); use it only in WhatsApp links.
- Number given on 2026-12-18 from numbers.md.
- Movie & series posters section: **NO** on this site.
- Images: the hero and every large image = real Pexels/Unsplash photos only (commercial licence, never AI, never from C:\pr\websits or the images\ files that came from it: see images\SOURCES.md). Small secondary images (device icons, small thumbnails) may come from the pool, always copied, re-encoded to WebP without EXIF, renamed and re-cropped.
- Channel/player screenshots: a horizontal scrolling strip with smaller images (never a big grid), lightbox on click.
- Training file: C:\pr\aagent atoumiotn\IPTV-SITE-PLAYBOOK.md
- Pipeline folder: C:\pr\aagent atoumiotn

## Run of Dec 18 2026: decisions for this site (main session, owner approved)
- Stack: Next.js **16.5.3**, React **19.3.1** (stable latest, checked Dec 18 2026), JavaScript, App Router, static export, trailingSlash. Port: **3103**. Starter: **bases\player-hero-base**.
- Brand: **BunnyStream TV** (owner decision Dec 18 2026: "my domain, build it"). Brand research: see C:\Users\HP\AppData\Local\Temp\claude\s\555643907327\scratchpad\run1\bunnystreamtv.vip-brand.md; copy its findings into seo-keywords.md. Trademark step: already decided by the owner, do NOT stop.
- **Stay far from bunny.net / "Bunny Stream" (owner):** no footer line about bunny.net and no mention of it at all; **no orange or peach colours, no cartoon rabbit or any rabbit/bunny drawing in the logo or images**; never the words "CDN", "video hosting", "video platform" (also not in metas, alt, schema). The logo is a simple wordmark (or an abstract mark), not an animal.
- Theme: **DARK** deep plum page background (e.g. #1E1626, one slightly lighter plum for alternate sections). Accent: a cool colour far from orange, e.g. **soft mint/sage** (#8FD3B6) or **pale lilac** (#C9B6FF) (check AA contrast). Fonts: **Plus Jakarta Sans** (headings) + **Figtree** (body), both variable: no weight array. Re-check design-used.md before choosing, append your line at once.
- Hero: **NO image** (owner's ~10% no-image heroes): exactly the same background as the rest of the page (no separate band, box or colour block), H1 + lead + 2 buttons **centred**, small facts row. Large images further down (if any) = real Pexels/Unsplash photos only.
- Signature technique (Owner's rule 4): **React `<ViewTransition>`** for page-to-page navigation (cross-fade on the main content, header stays) + **CSS scroll-driven animation** (e.g. a reading-progress bar on guides and blog posts, sections easing in). Progressive enhancement only, content fully visible without it and under prefers-reduced-motion.
- Posters: **NO** on this site.
- Prices (owner, Dec 18 2026): 1 screen 3m $35 / 6m $49 / 12m $69; 2 screens $63 / $88.20 / $124.20; 3 screens $105 / $147 / $207. Lowest monthly price **$5.75**. Facts: **40,000+ channels**, 200,000+ VOD, 4K/FHD, EPG, Xtream Codes + M3U, 99.9% uptime, 24/7 WhatsApp, free trial on request, 5-day refund window, USA/Canada/Europe.
- Accepted quality proposals (owner, Dec 18 2026): (1) real Pexels/Unsplash photos for the hero and large images, never AI; (3) responsive images at build time (640/960/1280/1920 WebP + srcset/sizes, width/height; hero fetchpriority high, others lazy); (4) own OG image per page (1200x630, generated at build time with sharp); (10) a poster strip, if this site has one, from generic movie-night photos only, never real posters.
- Owner's SEO decisions (Dec 18 2026, same spec as the first site of the run):
  - No SEO stop point: research, write competitor-gap.md + keyword-map.md + internal-links.md, then build on. Put a short gap summary and the 3 blog topics in your final report.
  - URLs: core pages fixed and short (/pricing/, /channels/, /features/, /devices/, /free-trial/, /faq/, /about/, /contact/, /reseller/, /support/, /setup/ + the policy pages). Device guides: **/setup/iptv-<device>/**. Blog: /blog/<slug>/ with the focus keyword in the slug.
  - The HOME page owns the brand queries. Owner, Dec 18 2026 (later the same day): the brand appears ONCE in every title and H1 (no variant next to it); variants only in schema alternateName, one FAQ question, one natural /about/ sentence, alt text and natural sentences; never "also searched as / known as / called / written / typed". **/about/ and /contact/ have NO focus keyword** (row with `-` in keyword-map.md).
  - **Indexed:** every core page, /blog/ (hub of the 3 articles, own focus keyword), /contact/, /faq/ (own focus keyword, not /support/'s). **Noindex + out of the sitemap: ONLY the policy pages** (terms, privacy, refund, dmca).
  - /channels/: GENERAL categories only (sports, movies, series, kids, news, international), **no channel names and no channel logos**.
  - **No licensing claim.** The words "legal", "licensed", "licence"/"license" and "official" must appear NOWHERE in the built site (text, headings, metas, alt, schema, footer headings, button labels, URLs). Policy pages: e.g. "Terms of service", "Privacy policy", "Refund policy", "DMCA"; footer column title e.g. "Policies". Before the gate, grep the built HTML (out/ and .next/server/app) case-insensitively for `\b(legal|licensed|licen[cs]e|official)\b`: zero hits.
- **Competitor research with head data (owner's fix):** for each MAIN query (the brand in its spellings, the home keyword, the focus keyword of every core page, one device-guide keyword and the 3 blog keywords), web-search it and collect the top 5-8 organic URLs (skip obvious spam), write them to C:\Users\HP\AppData\Local\Temp\claude\s\555643907327\scratchpad\bunnystreamtv-vip\urls.txt (a line "# <query>" before each group, then one URL per line), run node "C:\Users\HP\AppData\Local\Temp\claude\s\555643907327\scratchpad\run1\head-scan.mjs" "C:\Users\HP\AppData\Local\Temp\claude\s\555643907327\scratchpad\bunnystreamtv-vip\urls.txt" --out "C:\Users\HP\AppData\Local\Temp\claude\s\555643907327\scratchpad\bunnystreamtv-vip\head-scan.md" (title, meta, robots, canonical, H1, H2s, JSON-LD types, dates, word count) and use it in competitor-gap.md. Never copy that script into the project.
- Starter: the clean starter in bases\ (built from scratch for sofatv.shop this run): skeleton only. Change the class prefix, component names, section components and their order, layout, palette, fonts, all copy, schema wording and image names. fingerprint-check must pass against it and against site-brands\sofatv-shop.

## Build notes (Dec 18 2026)
- Prefix `bz-`; palette plum #1E1626 / #271D33, mint #8FD3B6, lilac #C9B6FF; Plus Jakarta Sans + Figtree (variable, no weights); no-image centred hero; no posters; no photos at all (OG images generated with sharp, `bsv-*.png`).
- Signature (progressive): React `<ViewTransition>` for page-to-page navigation (`experimental.viewTransition`) and plan switch cross-fade; CSS scroll-driven reading-progress bar on guides and posts and a small rise-in of cards (transform only), all off under prefers-reduced-motion.
- Blog: how-much-data-does-iptv-use, do-you-need-a-vpn-for-iptv, how-to-choose-an-iptv-provider. Serve the build with `node scripts/serve.mjs 3103`.

## Marketing DNA (MARKETING-DNA.md, main session, Dec 18 2026; follow it everywhere: SEO decides WHERE, the DNA decides HOW)
- **Audience:** Cautious buyers burned before by a seller who vanished or changed prices; they compare providers and search "IPTV provider" with doubt
- **Promise:** One clear price list, and a 5-day refund if a technical fault cannot be fixed (proof: the refund policy page + one price table with per-month figures)
- **Enemy:** Sellers with shifting prices, contradicting channel counts and no refund
- **Levers:** Clarity as trust (one price list, no hidden fees), risk reversal (5-day refund), authority (failure matrix, deep guides)
- **Framework:** Objection-first FAQ; BAB (before: doubt, after: a clear plan, bridge: the refund + guides) secondary
- **Voice:** Calm, precise engineer: exact numbers and steps, "here is exactly what happens", no vague superlatives beyond the required "best" in metas, never "amazing / unbeatable". "Here is the full price list. There is no other one." "If a fault stays unresolved, the 5-day refund applies; this is how you claim it."
- **Offer framing:** Risk-free (refund window) + annual value per month with the 12-month context
- **Signature element:** Fault-to-fix matrix on /support/: symptom → what we do → when the refund applies (built from the existing failure matrix)
- **CTA style:** Direct and calm: "See the price list", "Ask a question first"; never more than one CTA per section
- **Snippet flavour:** Refund-led and clarity-led ("4K IPTV Provider with a 5-Day Refund", "one clear price list")
- **Visual mood:** Calm premium night: deep plum, mint/lilac, Plus Jakarta Sans + Figtree, no-image hero

## Dec 21 2026 focus keyword fix
Owner request (FOCUS-KEYWORD-RULES.md, MARKETING-DNA.md §6). Before/after titles and H1s: BEFORE-AFTER.md.
- Title pattern of this site: focus keyword first + a precision hook (exact step count, minutes, item count) + " · BunnyStream TV" at the end. Every title is 50-60 characters. About and contact (no focus keyword) follow the same shape with their own wording.
- No focus keyword was changed (all 24 keyword-map.md phrases read naturally).
- Placements fixed on every page: an H2 with the keyword or a close variant, the keyword once in the closing section (Closer text or last paragraph; the setup guides get it from the template in src/app/setup/[device]/page.js), 4 to 6 exact uses, and 2+ contextual inbound anchors (one exact at most, the rest reordered phrases or the row's secondary keywords; listed in internal-links.md).
- H1s rewritten where they matched other sites: about, blog, contact, features, free-trial, reseller, and the Android phone, Android TV, Firestick, LG TV and MAG guides. Metas rewritten: contact, devices, reseller, iPhone, LG TV (all 140-158).
- snippets.md updated (chosen row plus the previous brand-first title or meta as the runner-up). `updated` dates set to 2026-12-21 on every indexable page, guide and post (policy pages unchanged), site.updated too, so the sitemap lastmod follows.
- Nothing committed or pushed: the owner reviews BEFORE-AFTER.md first.
