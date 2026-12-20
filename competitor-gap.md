# competitor-gap.md: bunnystreamtv.vip (brand "BunnyStream TV")

Research date: Dec 18 2026. Raw head data (title, meta, robots, H1, H2s, JSON-LD types, dates, word count) from a head scan of 29 URLs; pages that answered 403/410 or did not resolve are marked "not readable" and used only for what the search result showed. Angle of this site: an IPTV provider that states every number it sells (40,000+ channels, 200,000+ VOD, $5.75 lowest month), shows what is in a plan before the buyer pays, and answers the technical questions (guide data, VPN, how to judge a seller) that the top results leave to affiliates.

## Queries researched
Brand: bunnystream tv, bunnystream iptv, bunny stream tv. Home: iptv provider. Core pages: iptv prices, iptv channel list, iptv compatible devices, iptv firestick setup, iptv free trial, iptv reseller panel. Blog: how much data does iptv use, do you need a vpn for iptv, how to choose an iptv provider.

## Brand queries (bunnystream tv / iptv)
| URL | Title | H1 | H2 outline | Notes |
|---|---|---|---|---|
| bunnystream.tv | BunnyStream - Premium IPTV, 22K+ Channels & 90K VOD (51) | FAST AND RELIABLE IPTV STREAMING - BunnyStream | 4 H2: service, any device, plans, FAQ | ~1,460 words, meta 151, JSON-LD Organization/WebSite/Article, updated 2026-06 |
| bunnystream.com | The best IPTV subscription service provider for October in 2026 - Bunnystream (77) | Looking for the best IPTV subscription service provider? | menu, buy, packages, 6 customer-name H2s | meta 219 chars (cut off), month in the title, review names as H2s |
| bunnystreamtv.com | Bunny Streams / #1 Best IPTV Subscription Service Provider (58) | Bunny Streams Premium IPTV Service with 25,000+ Live Channels | 5 H2, brand repeated in every H2 | JSON-LD carries Product + AggregateRating + Review (rating schema) |
| ratingfacts.com review | Bunnystream Reviews: Is This IPTV Service Worth Your Money (72) | same | 11 H2 | ranks for the brand; its own review warns readers of confusion between the IPTV seller and an unrelated video-hosting product |
| bunnystream.it.com/faq | not readable (DNS failure on scan) | | | FAQ page of a fifth seller |

Weaknesses: (a) the three sellers write the name three ways (BunnyStream, Bunnystream, Bunny Streams) and no page owns "bunnystream iptv" together with "bunnystream tv"; channel counts disagree (15K, 22K, 25K); (b) review-style H2s with first names and rating schema without visible reviews; (d) the .com and .tv pages have a single H1 but only 4-5 H2 and no internal pages at all (no setup, no support). Exploit: the home page owns both spellings in title, H1, meta and first H2; one stated channel count; real inner pages.

## "iptv provider" (home)
| URL | Title | H1 | Words | Notes |
|---|---|---|---|---|
| softwaretestinghelp.com/best-iptv-service-providers | 31 Best IPTV Service Providers (2027 Subscription Reviews) (58) | 30 Best IPTV Service Providers (2027 ...) | ~11,500 | title says 31, H1 says 30; year already ahead; FAQPage + BlogPosting; updated 2026-12-18 |
| pctechmag.com 6 best plans | 6 Best IPTV Subscription Plans Worth Paying For in 2026 - PC Tech Magazine (74) | same | ~2,250 | no meta description at all; title over 60 |
| guru99 reseller list | 10 Best IPTV Reseller Panel Providers (2026) (44) | same | ~10,000 | meta 112 (short) |
| ESA/gov-domain PDFs, gitea repos, indiehackers posts | spam on unrelated domains | | | skipped |

Weaknesses: (a) title/H1 mismatch on the leader (31 vs 30); (b) outdated or promotional content, unsourced prices; (c) none is a seller's own page that explains what a provider must show; (d) no BreadcrumbList on the sellers' pages. Exploit: home built around the "iptv provider" phrase with a "what a provider should show you" table and real numbers; title/H1/meta consistent.

## "iptv prices"
Top results are listicles (pctechmag: no meta, 6 sellers with mixed currencies) and seller pages that give one price per plan with no monthly maths. Weakness (b)/(c): no per-month column, no screens dimension, renewal price not stated. Exploit: pricing page with a plan grid for 1/2/3 screens, a per-month table, the refund window and what is included, all consistent with the cards.

## "iptv channel list"
Results are GitHub/gitea playlist repositories and spam; commercial sellers list counts only. Weakness (c): no readable category breakdown, uncategorised buckets. Exploit: general categories (sports, movies, series, kids, news, international) with what each holds and how to find it, no channel names.

## Devices and setup
firesticktricks.com/iptv-players (2,535 words, updated 2026-10, FAQPage) lists players, VPN promotion in H2s; techjunkie.com/fire-stick-setup-iptv (2019, no meta, 9 H2 incl. "Use VPN", commenters' questions unanswered); netfix help article (541 words, no H2, no schema); itechguides (403, not readable). Weaknesses: (b) a 2019 article still ranks with an old menu path; (c) no troubleshooting step table; (d) no schema on the vendor help page. Exploit: ten device guides with real menu names, a step table and a "if a step fails" matrix, HowTo schema, updated date.

## "iptv free trial" and "iptv reseller panel"
softwaretestinghelp free-trial list (7,376 words, updated 2026-09) and guru99/softwaretestinghelp reseller lists (8,000-10,000 words) are affiliate listicles. Weakness (a)/(c): no seller explains what to test in a trial, trial length conflicts between pages, reseller pages state no credit maths. Exploit: a trial page with a test checklist (evening hour, one live channel, one on-demand title, guide) and a reseller page with the credit packs ($399-$1,999, 120-600 credits, one credit = one month on one connection) and a worked margin-free example (no profit claims).

## Blog topics
| Query | Top results | Weakness | Exploit |
|---|---|---|---|
| how much data does iptv use | redixel.pages.dev (732 words, meta 184), iptv-website-eosin (478 words, two H2), execulink (2,270 words, general streaming), popsci (2022) | quoted ranges differ (1/3/up to 15 GB), no formula, no per-screen monthly total, popsci dated 2022 | formula, table, monthly total for 1-3 screens, measuring steps |
| do you need a vpn for iptv | nordvpn, surfshark (2,453 words, AggregateRating schema), privateinternetaccess, expressvpn | all written by VPN sellers; conclusion "yes" with a sales link | a neutral decision table: when a VPN helps, when it adds lag, what it cannot fix; no product pitch |
| how to choose an iptv provider | indiehackers/shop-subdomain posts, affiliate buyer's guides | spam hosts, dates mismatched, criteria without a way to test them | a seven-point test the reader runs in the trial: price per month, refund terms, support hours, device login type, evening stream, guide data, billing record |

## EXPLOIT PLAN
1. Brand: home owns "bunnystream tv" + "bunnystream iptv" (title, H1, meta, first H2) with no bracket variants; alternateName in schema; one FAQ on the spelling.
2. Home (iptv provider): numbers stated once and kept identical everywhere; "what a provider should show you" table.
3. Pricing: per-month table, 1/2/3 screens, refund window; no rating schema.
4. Channels: category breakdown without names.
5. Guides: real menu names, failure matrix, HowTo schema, dates.
6. Blog: three gaps above, each with a table the reader can use.
7. Structure: breadcrumbs, 3+ contextual links per page, one H1, FAQPage only on pages with a visible FAQ.
