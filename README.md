# 7sinsorigin.com

## December 22, 2026 — Version 3.0 Livestream & Dev Notes #23, V2.5 Known Issues & Database Sync

- Verified official Netmarble API notices through `id=416` (`2026-12-22 07:00 UTC`): published the bilingual Version 3.0 Livestream (Dec 23 11:00 UTC, Assault Mode Meliodas) & Developer Notes #23 (Dec 30 launch) feature pair (`/news/2026/12/version-3-0-developer-notes-23-livestream/`).
- Restored and upgraded EN/ZH `/bugs-errors/` to Dec 17 Version 2.5 Known Issues (`id=406`) + iOS Render Scale recovery (`id=408`), updated `/events-schedule/` for Dec 23–30 deadlines & 160 free draws, enriched `/tools/hero-weapon-database/` with Seranox's full Article 395 weapon kits, and synced `/tools/banner-history-database/` & banner hubs through the Dec 30 maintenance boundary with zero TDH changes on existing indexable pages.
- Validated scale: 516 tracked HTML pages and 98 unique indexable sitemap URLs (73.5% non-news core/guides/tools/databases; 0 errors, 0 policy drift).

## December 10, 2026 — Deep Tools Hub & Searchable Official Databases

- Added 4 bilingual tool & structured database pairs (8 pages) with live client-side filtering/planning and complete static HTML fallback: `/tools/`, `/tools/banner-history-database/`, `/tools/hero-weapon-database/`, and `/tools/pet-fusion-planner/` (plus `/zh/` mirrors).
- Surfaced `Tools / 工具箱` in the shared top navigation via `scripts/content_policy.py` and linked the new databases from homepages, `/banners/current/`, and `/characters/` with zero TDH changes on any existing indexable page.
- Validated scale: 514 tracked HTML pages and 96 unique indexable sitemap URLs (75.0% non-news core/guides/tools/databases; 0 errors, 0 policy drift).

## December 10, 2026 — Structural slimming, 308 redirect consolidation & 3 interactive tools

- Migrated all remaining withdrawn draft shells and the short shop-change notice into permanent 308 redirects (`vercel.json`: 120 EN/ZH redirects; `withdrawn`: 0), rebuilt EN/ZH `/news/` without duplicate thumbnail walls, archived 25 thin/ended news pairs out of `sitemap.xml`, and aligned homepage copy to live Version 2.5 without altering any existing indexable page TDH.
- Published 3 bilingual interactive tool pages (`?v=20261210`): `/tools/world-level-5-frenzy-schedule/`, `/tools/raid-weekly-key-planner/`, and `/tools/equipment-bonus-lock-calculator/` (plus `/zh/` mirrors).
- Validated scale: 506 tracked HTML pages and 88 unique indexable sitemap URLs (72.7% non-news core/guides/tools; 0 errors, 0 policy drift).

## December 10, 2026 — Version 2.5 post-maintenance status refresh

- Official indexed Netmarble sources show the Version 2.5 details were materially updated December 9 at 05:33 UTC: Pet Fusion failure guarantees and mission progression, To Grow mailbox rewards, Escanor/Merlin changes, additional fixes and the delayed Knighthood leaderboard reset are now covered in the existing bilingual update pages.
- Article `id 383` was updated December 9 at 09:51 UTC; the server-merger page now records the merged America West/East state and the reset scope for leaderboard records and participation counts.
- Switched current banner, homepage, events, upcoming-banner and pull-planning routes from the ended Melascula/Gowther Version 2.4 window to the officially listed Version 2.5 Week 1 Seranox/Escanor/Merlin entries. Exact live rates, guarantees, order and 120-draw treatment remain unconfirmed without event notices and in-game Rate Info.
- Local validation target after this refresh: run `sh scripts/release_check.sh`, XML/diff checks, bilingual SEO/JSON-LD/internal-link checks and live deployment verification before treating production as updated.

## December 9, 2026 — Version 2.5 update details and expiry cleanup

- Official Netmarble article `id 405`, `Version 2.5 Update Details`, was published on December 8 and confirms SSR Seranox, the Week 1 Seranox/Escanor/Merlin Pick Up entries, winter events, Pet Fusion, Ranking Boss Warden Orgot, Timespace Season 2 Sectors 11–12, Hawk Pass VII, Pet Expedition additions, system changes and fixes. The shell API hostname was not resolvable this run; the indexed official Netmarble article was used as the source fallback.
- Added bilingual `/news/2026/12/version-2-5-update-details/` pages and refreshed homepage, news indexes, events schedule, upcoming-banner routes, code-status pages and sitemap. Current Melascula/Gowther routing remains through the maintenance completion boundary because the run occurred at 02:34 UTC during the scheduled 01:00–10:00 UTC maintenance window.
- Four Version 2.4 livestream codes expired at the official December 8 14:59 UTC cutoff and are now labeled as an archive. Do not infer live rates, pity treatment, 120-draw bonuses or character strength from the update-details list; use in-game Rate Info and formal event notices.
- Validated scale: 500 tracked HTML pages and 134 unique indexable sitemap URLs (raw `find` count is 964 because ignored deployment mirrors are present).

## December 8, 2026 — Version 2.5 maintenance schedule and issue refresh

- Official Netmarble API added article `id 393` at exact timestamp `2026-12-08T01:00:04Z`. It confirms December 9 maintenance from 01:00–10:00 UTC, 300 Star Fragment compensation claimable through December 23 at 14:59 UTC, Seranox as a new hero, Escanor and Merlin Pick Up content, Pet Fusion, winter events, Hawk Pass Season VII and the America West/East merger.
- Added bilingual `/news/2026/12/version-2-5-maintenance-schedule/` pages, refreshed homepages, news indexes, event schedule, current/upcoming banner routes, pull decision pages, issue pages, bugs/errors hubs, and sitemap. Exact Version 2.5 banner order, windows, rates, pity rules and strength conclusions remain unconfirmed.
- Official article `id 381` was updated at `2026-12-07T09:52:08Z`; the delayed Knighthood Boss Battle suspension after the weekly reset is now resolved. Updated the existing bilingual known-issues coverage rather than creating a thin patch page. Validation target is 498 tracked HTML pages and 132 unique indexable sitemap URLs.

## December 6, 2026 — Homepage and news freshness alignment

- The official Netmarble list still ends at article `id 389`; no new official article or material change beyond the December 4 `id 381` Known Issues update was found. Current Melascula/Gowther routing remains through the December 9 maintenance UTC.
- Reordered the redesigned bilingual homepage latest-notice summaries and news indexes so the December 4 Version 2.4 Known Issues update is the first current item. The older December 1 fishing-fix entry remains clearly historical, and the V2.5 commentary video is not treated as a written schedule.
- Updated the EN/ZH homepage and news-index sitemap `lastmod` values to December 6. Page scale remains 496 tracked HTML pages and 130 unique indexable sitemap URLs.

## December 5, 2026 — Version 2.4 Known Issues refresh

- Official Netmarble article `id 381` was materially updated at exact API time `2026-12-04T04:08:00Z`. It adds a Ban Greatsword Normal Skill `Breaking Smash` animation-slowdown issue when used consecutively in the Berserker state and marks the PlayStation 5 Shop/Hawk Pass menu access issue resolved.
- Updated the existing bilingual Version 2.4 Known Issues pages, EN/ZH bugs-errors hubs, homepages, news indexes, sitemap lastmods, and project records. No separate thin patch page, workaround, banner successor, rate, pity or speculative gameplay claim was added.
- Current Melascula/Gowther routing remains through the December 9 maintenance UTC. Release validation target is 496 tracked HTML pages and 130 unique indexable sitemap URLs.

## December 4, 2026 — Year-End Developer Commentary

- Official Netmarble article `id 389` was published December 3 at `2026-12-03T07:00:05Z`. It confirms a 3,000 Star Fragment gift delivered through the in-game mailbox and claimable until `2027-03-24T07:00:00Z`, and links the official year-end developer commentary video.
- Added bilingual `/news/2026/12/year-end-developer-commentary/` coverage, refreshed both homepages and news indexes, and added both URLs to `sitemap.xml`. The page explicitly separates the linked video from confirmed written V2.5 facts; no banner, rate, pity, character or maintenance claim was inferred.
- Release validation target is 496 tracked HTML pages and 130 unique indexable sitemap URLs; current Melascula/Gowther routing remains through the December 9 maintenance UTC.

## December 3, 2026 — Ashu's Supply Cart II official notice

- The official Netmarble API now reaches article `id 392`, published December 2 and updated at `2026-12-03T01:27:16Z`. It confirms that Ashu's Supply Cart ends after the December 9 maintenance and Ashu's Supply Cart II replaces it with new daily and instant rewards, while active benefit time carries over and updated instant rewards are not retroactive.
- Reinstated the evidence-backed bilingual `/what-to-buy-in-shop/` route, added the official reward comparison and explicit price/Version 2.5 uncertainty boundary, and linked it from both homepages and news indexes. Added both URLs to `sitemap.xml`.
- Release validation target is 494 tracked HTML pages and 128 unique indexable sitemap URLs; current banners remain Melascula and Gowther through the December 9 maintenance UTC.

## December 2, 2026 — Version 2.4 fishing issue fixes

- The official Netmarble API now reaches article `id 391`; article `id 388` (November 27) and new articles `id 390` and `391` document the fishing fixes. They resolve `Set the Hook`, the Rozena Wave-owned `Catch a Real Big Fish!` progression block, intermittent Cordin Legendary Fish appearance, fishing-spot crashes and related event issues. The current official list is PS5/controller dial selection, Steam error 30021225-0, party movement and falling beneath the ground.
- Updated the bilingual Version 2.4 Known Issues pages, bugs/errors hubs, homepage/latest-notice routes, news indexes and sitemap lastmods. The short patch notices were merged into the existing troubleshooting coverage rather than published as thin duplicate pages; no banner, rate, pity or speculative gameplay claim was added.
- Release validation target is 494 tracked HTML pages and 126 unique indexable sitemap URLs; current banners remain Melascula and Gowther through the December 9 maintenance UTC.

## December 1, 2026 — AdSense compliance additions and 3 bilingual deep guides

- Stage A (additive only, zero existing TDH changes): appended regional privacy rights (EEA/UK/Switzerland/US states) to EN/ZH `/privacy/`, maintainer attribution and contact email to EN/ZH `/about/`, site-wide Netmarble trademark non-affiliation footer disclaimers via `scripts/content_policy.py`, and `xhtml:link` hreflang alternates to all `sitemap.xml` URLs.
- Stage B (additive original depth): published three 1,450–1,950-word bilingual evergreen guides — `/guides/melascula-vs-gowther-banner-guide/`, `/guides/gacha-pity-120-bonus-math/`, and `/guides/14-day-roadmap-to-world-level-5/` (plus `/zh/` mirrors) — with additive internal links from `/banners/` and `/beginner-guide/`.
- Validated scale: 494 tracked HTML pages and 126 unique indexable sitemap URLs (0 errors, 0 policy drift).

## November 29, 2026 — AdSense content-value optimization and Version 2.4 alignment

- Rebuilt 12 EN/ZH core hub and guide pairs (homepages, `/codes/`, `/banners/`, `/characters/`, `/daily-checklist/`, `/currency-guide/`, `/systems/`, `/beginner-guide/`, `/tier-list/`, `/events-schedule/`, `/current-banner-worth-it/`, and `/about/`) to remove stale Version 2.2 contradictions, surface the 4 confirmed Version 2.4 livestream codes (valid through December 8 at 14:59 UTC), and add local visual headers and comparison tables.
- Added progressive-enhancement tools in `assets/js/site.js` (`?v=20261129`): an interactive Hero Pick Up Pull Budget Calculator, one-click code copy, UTC-to-local event countdowns, and interactive daily/weekly checklists while keeping all core content statically visible without JavaScript.
- Added `news_archives` to `content-policy.json` to mark 85 ended short maintenance/hotfix/mini-event notice pairs (170 pages) as `noindex,follow` with archive navigation banners while preserving full access in `/news/`. Validated scale: 488 tracked HTML pages and 120 unique indexable sitemap URLs (0 errors, 0 policy drift).

## November 26, 2026 — Version 2.4 event and known-issues refresh

- The official Netmarble API now reaches article `id 387`; new Version 2.4 records `id 384`, `385`, and `387` add the Wheit & Kern Event Boss, Ultimate Fishing Tournament, and November 25 server-stabilization data patch. Article `id 381` was materially updated at `2026-11-26T02:13:16Z` with an intermittent fishing `Set the Hook` issue and no published workaround; article `id 385` was updated at `2026-11-25T08:16:39Z` with tie-ranking details.
- Added bilingual event guides for the fishing tournament and Wheit & Kern, refreshed the bilingual 2.4 Known Issues pages, events schedule, bugs/errors hubs, homepage/news indexes, current-banner metadata, and sitemap. No drop rate, banner successor, tier ranking, or unsupported workaround was inferred.
- Current Melascula/Gowther routing remains through the December 9 maintenance UTC. Validated scale is 488 HTML pages and 290 unique sitemap URLs; raw `find` includes ignored Cloudflare `dist/` mirrors.

## November 25, 2026 — Version 2.4 official update and current routing

- The official Netmarble API now reaches article `id 386`. New records `id 369`–`386` cover the Version 2.4 details, Melascula and Gowther Pick Ups, Version 2.4 known issues, recommended update, server merger notice and November 24 data patch. Detail checks verified `id 372` modified `2026-11-19T08:47:12Z`, `id 373` modified `2026-11-20T08:32:46Z`, `id 381` updated November 23, `id 383` published November 23 and `id 386` modified November 24.
- Added bilingual pages for the Version 2.4 update details, Melascula details, known issues and server merger. Refreshed homepage/news indexes, events schedule, bugs/errors, current/upcoming banner routes, current-banner-worth-it and sitemap.
- The confirmed current banners are Melascula and Gowther after the November 19 maintenance through the December 9 maintenance UTC. No successor after December 9, tier ranking, strength conclusion or unsupported rate claim was added; the official Pick Up rules are recorded only where confirmed.
- Current tracked scale is 484 HTML pages and 286 unique sitemap URLs after validation. The raw `find` count includes ignored Cloudflare `dist/` mirrors.

## November 8, 2026 — Version 2.3 official notice refresh

- The official Netmarble API list still has article `id 366` as the newest record. Material updates were verified for `id 357` at `2026-11-06T08:54:14Z` and `id 358` at `2026-11-06T09:43:30Z`; `id 364` remains the November 6 maintenance correction already covered locally.
- Article `id 357` now clarifies that personal Corruption Frenzy has no separate daily reward limit, Massive Corruption Frenzy rewards are limited to three per day, Star Map has 62 tiers, the Book of Stars cap expands to Lv. 59, and Akumu's elemental Defense reduction lasts 3 seconds. Article `id 358` adds two Akumu combat issues and a post-Massive Corruption Frenzy graphics/swimming issue; its Swiftest Showdown Gold note says missing Gold will be distributed sequentially after maintenance.
- Updated the bilingual Version 2.3 details, Known Issues pages, troubleshooting hubs, homepage/news discovery and current events wording. No banner successor, rate, pity, tier or team-strength claim was inferred; no new thin news page was created.
- Current tracked scale remains 476 HTML pages and 278 unique sitemap URLs after validation. The raw `find` count includes ignored Cloudflare `dist/` mirrors.

## November 6, 2026 — World Level 5 guide and maintenance correction

- Official Netmarble article `id 366`, `World Level 5 Content Guide & FAQ`, was published November 6. It confirms the Book of Stars Lv. 50 unlock path, Corruption Frenzy and Massive Corruption Frenzy rules/schedule, 62-tier permanent Star Map progression, Hero Points, Star Clusters, Apastrons and the related FAQ.
- Official article `id 364` was updated November 6 at 02:25 UTC. The completed maintenance notice confirms Gray Demon and Red Demon are included in Massive Corruption Frenzy and adds fixes for Corrupted Ancient Dragon HP restoration from Estia's Tidal Grove, Personal Boat, Timespace labels, Estia bundle labels, Tioreh's Fire Ejection and related UI issues.
- Added bilingual World Level 5 guide pages, refreshed the bilingual maintenance pages, events schedule, homepage/news indexes, Version 2.3 update timestamps and sitemap. No banner successor, rate, pity or tier claim was inferred.
- The required API hostname was not resolvable from the shell/browser approval surface in this run; official indexed Netmarble article pages were used as the fallback evidence. Retry the list/detail API next run.
- Current tracked scale is 476 HTML pages and 278 unique sitemap URLs after validation. The raw `find` count includes ignored Cloudflare `dist/` mirrors.

## November 5, 2026 — Version 2.3 event and maintenance refresh

- Official Netmarble API verified new articles `id 361` Update Eve Check-In, `id 362` Penguin Smash, `id 363` Swiftest Showdown, `id 364` November 5 Temporary Maintenance, and `id 365` Exciting Cube Unboxing. Article 364 moved maintenance to November 5, 02:00–09:00 UTC, while the listed events and Timespace Season 2 Sector 7 open November 4 at 07:00 UTC.
- Added bilingual November event/maintenance pages, refreshed the Version 2.3 update details, events schedule, homepage, news indexes, and sitemap. Current Estia/Clotho banner routing is unchanged; no banner successor, rate, pity or tier claim was inferred.
- Current tracked scale is 474 HTML pages and 276 unique sitemap URLs after validation. The raw `find . -name index.html` count remains 948 because ignored Cloudflare `dist/` mirrors are present.

## November 3, 2026 — daily official check and SEO metadata correction

- The official Netmarble list API still ends at article `id 360`; article `id 358` remains at `modDate` `2026-11-02T02:36:00.966Z`, so no new official article or material notice modification was found today.
- Corrected stale Article JSON-LD and breadcrumb identity in the bilingual current pull-decision pages so the structured data matches the visible Estia/Clotho Version 2.3 page; refreshed their reviewed dates to November 3. No content, banner, rate, pity, page-count, or sitemap change was needed.
- Current tracked scale remains 464 HTML pages and 266 unique sitemap URLs after validation.

## November 2, 2026 — Version 2.3 known-issues refresh

- Official Netmarble article `id 358` was materially updated at `2026-11-02T02:36:00Z` and adds an intermittent error during the `The Cheeeeeese Escape` quest in `[Event Story - Mighty Freaky Circus]` that may prevent progress or exiting the quest. The notice gives no workaround for this new issue; the October 30 maze entrance fix remains resolved.
- Updated the existing bilingual Version 2.3 issue pages and EN/ZH bugs hubs, plus homepage/news discovery and sitemap `lastmod`. No separate thin notice, banner change, rate, pity rule or gameplay-strength claim was added.
- Current tracked scale remains 464 HTML pages and 266 unique sitemap URLs after validation.

## October 31, 2026 — October 30 data patch refresh

- Official Netmarble article `id 360` confirms the October 30 08:00–08:15 UTC data patch fixed the intermittent Mighty Freaky Circus event-map entrance issue after leaving the maze, improved chess-piece targeting detection in Taranis's Sanctuary, and significantly reduced chess-piece HP.
- Merged the short patch into the bilingual Version 2.3 issue pages and refreshed the EN/ZH bugs hub, Raid rewards guide, events schedule, homepage/news discovery, and sitemap. No separate thin patch page, banner claim, rate, pity rule, or team-strength conclusion was added.
- Direct shell DNS for `7origin.netmarble.com` failed, but the required list/detail API was verified through the official API response in Chrome; live production verification still follows the push.
- Current tracked scale remains 464 HTML pages and 266 unique sitemap URLs after validation.

## October 30, 2026 — Version 2.3 known issues and event refresh

- Official Netmarble article `id 358` is updated October 29 at 05:28 UTC. It adds the Mighty Freaky Circus event-map entrance issue after leaving the maze, plus Weekly Reward recharge-screen, Estia Growth Mission Bundle label, locked Timespace ranking-label, Steam, party-movement, and falling-beneath-ground issues. The maze entrance issue is scheduled for the November 4 maintenance; only the Steam update and reconnect steps are stated workarounds.
- Official data patch article `id 359` confirms the October 28 14:30–14:50 UTC data patch added a Leave button below the Mighty Freaky Circus minimap and resumes from the explored maze's starting point after re-entry. Official article `id 357` remains the Version 2.3 details notice updated October 28 at 01:50 UTC.
- Added bilingual Version 2.3 Known Issues pages, refreshed the Version 2.3 update page, bugs/errors hub, homepage, news indexes, events schedule and sitemap. No separate thin data-patch page, successor banner, numeric rate, or tier claim was invented.
- Release validation passed 464 HTML pages, 266 unique sitemap URLs, 0 errors and 0 policy drift; changed-page SEO/JSON-LD/internal-link checks passed. Live verification is still required after push.

## October 29, 2026 — Version 2.3 official update and banner refresh

- Official Netmarble Version 2.3 details confirm the Estia and Clotho Pick Up window after the October 28 maintenance through the November 18 maintenance, plus Halloween events, Taranis [Transcendence], Star Map, World Level 5 and related system changes. Added bilingual update-details and Estia pages without inventing rates or tier rankings.
- Refreshed bilingual homepage, news indexes, current-banner routes, pull-budget context, creator-program update, events discovery and sitemap. Version 2.2 Lancelot/Elaine pages remain dated archive records.
- Official API host DNS was unavailable in this run, so the official localized article pages and search fallback were used for fact verification; live curl verification is still required after push.
- Current scale is 462 HTML pages and 264 unique sitemap URLs after validation.

## October 23, 2026 — Version 2.3 Developer Notes and reset schedule

- Official Netmarble articles `id 346` (`Developer Notes #21`, published/modified `2026-10-23T09:30:21.025Z`) and `id 351` (`Regarding Upcoming Raid and Knighthood Boss Battle Changes`, published/modified `2026-10-23T10:12:06.711Z`) are now covered in bilingual pages.
- The update confirms Version 2.3 systems including World Level 5, Corruption Frenzy, Star Map, Taranis [Transcendence], Greed Incarnate, the second Memory of Dimensions story, and a Knighthood Season 2 revamp. The separate schedule notice confirms the October 28 Raid key/weekly-claim reset and the October 26 07:00 UTC Knighthood pause.
- Refreshed homepage/news indexes, events schedule, Raid rewards, Knighthood, sitemap, and project records. Version 2.4/2027 roadmap items remain explicitly planned, and no new banner was inferred.
- Current scale is 458 HTML pages and 260 unique indexable sitemap URLs after validation.

## October 20, 2026 — server patch and Version 2.2 issue refresh

- Official Netmarble article `id 345`, `October 20 (Tue) Server Patch [Completed]`, was published and modified at `2026-10-20T10:16:03.669Z`. It confirms the completed 09:40–10:14 UTC patch added the `Relentless Challenger` title to the Timespace Junction: Extra Season 1 Sector 12 first-clear reward; players who already claimed that reward receive the title during the October 28 maintenance. It also lists server-stability improvements.
- Official article `id 335` was materially updated at `2026-10-19T02:05:06.554Z` and adds a Chaos That Devours the Desert Event Mission V counting issue for SSR Equipment obtained from the Draco King Drake Boss Challenge. Updated the bilingual Known Issues pages and bugs/errors hub; no workaround or fix was invented.
- Added bilingual coverage at `/news/2026/10/october-20-server-patch/` and `/zh/news/2026/10/october-20-server-patch/`, refreshed homepage/news discovery, sitemap, and project records. No banner successor or unrelated Version 2.3 claim was inferred.
- Current scale is 454 HTML pages and 256 unique indexable sitemap URLs after validation.

## October 19, 2026 — Version 2.3 equipment bonus-lock notice

- Official Netmarble article `id 344` was published at `2026-10-19T08:30:04.342Z`. It confirms that the Version 2.3 update during the October 28 maintenance will add selectable Bonus Locks for Enchantment and Engraved Equipment bonus rerolls: up to two locked bonuses for Engraved Equipment, any number for Enchantment while leaving at least one unlocked, with no additional resources and unchanged reroll cost.
- Added bilingual article coverage and refreshed the homepage, news indexes, systems hubs, sitemap, and project records. The notice does not confirm new stat priorities, rates, a full Version 2.3 content list, or a banner successor after October 28.
- Current scale is 452 HTML pages and 254 unique indexable sitemap URLs after validation.

## October 14, 2026 — Chaos event and Version 2.2 source refresh

- Official Netmarble added article `id 342`, `Hunting Event - Chaos That Devours the Desert`, published October 14 at 07:01:23 UTC. It confirms the October 14 07:00–November 4 06:59:59 UTC window, five sequential event quests, Kalbash Abyss rules, daily Desert Keeper’s Keys, first-clear weapon chest, quest/mission rewards, and Golden Sand Token exchange items.
- Official article `id 335` was updated October 14 at 09:25 UTC with a PS5 issue where `[Party Introduction] → [Enter Manually]` may fail while `Set to Searchable` is active. Article `id 333` was updated at the same time and marks Merlin’s mobile `Electromagnetic Field` animation interruption resolved.
- Added bilingual current-event pages, refreshed the Version 2.2 update and known-issues pages, homepage/news/events/bugs discovery, and sitemap. No banner successor or unconfirmed gameplay conclusion was inferred.
- Current scale is 450 HTML pages and 252 unique indexable sitemap URLs after validation.

## October 13, 2026 — Knighthood maintenance follow-up and Version 2.2 issues

- Official article `id 341`, `October 13 (Tue) Additional Temporary Maintenance [Completed]`, records an 08:30–09:10 UTC follow-up after the first maintenance did not reset Knighthood Boss Battle attempts and individual cumulative-score rewards. It confirms another Star Fragment ×300 maintenance compensation and a further ranking reset/sequential reward distribution.
- Official article `id 335` was updated at 10:30 UTC with a Draco King Drake higher-difficulty loot-quality issue and an iOS controller issue for the Timespace Junction: Extra tab; the Knighthood attempt-reset issue is marked resolved.
- Merged both facts into the existing bilingual maintenance and Version 2.2 Known Issues pages, then refreshed homepage/news, bugs, events, Knighthood, sitemap, and project records. Current scale remains 448 HTML pages and 250 unique indexable sitemap URLs. No successor banner after October 28 was inferred.

## October 12, 2026 — official Knighthood maintenance follow-up

- Official article `id 340` confirms October 13 temporary maintenance from 05:00–07:00 UTC to fix Lancelot’s `Anchor Shot` stacking issue in Knighthood Boss Battle. Affected records are removed from the current leaderboard; ranking rewards are postponed and equalized for participants when distributed. The notice also confirms Star Fragment ×300, Knighthood Coins ×50 for the stated participants, and individual cumulative-score rewards up to 15 coins under its conditions.
- Added bilingual article coverage and refreshed homepage/news, Knighthood, leaderboard, known-issues, events-schedule, sitemap, and project records. Article 339 remains the initial investigation; no successor banner after October 28 was inferred. Current scale is 448 HTML pages and 250 unique indexable sitemap URLs.

## October 11, 2026 — substantive content remediation

User authorization: after reporting the repeated AdSense low-value rejection, the user requested “还有什么要改的，一次改好”, then “继续”. This supersedes the earlier diagnostic-only status. Google approval is not guaranteed; no AdSense re-review or account setting was submitted.

- Rebuilt EN/ZH home, beginner/character/system/issue hubs, codes and event/resource guides. Replaced unsupported tier placements with an explicitly non-ranking investment guide; team planning now documents failure diagnosis and upgrade stop conditions without invented team tests.
- Added complete current Pick Up rules and six worked budgets: SSR pity, featured guarantee and each banner's separate one-time 120th Draw Bonus. Corrected Elaine's October 8 event-name revision to Whispers of the Wind. No invented conversion prices, drop rates or comparative DPS claims.
- Reviewed manual policy: 18 route pairs merged, 42 incomplete draft pairs withdrawn, 29 historical/reference pairs preserved with archive warnings. All are noindex and excluded from sitemap; old news remains dated history. With existing utility exclusions, 446 HTML pages remain and 248 unique indexable sitemap URLs remain. This is manual editorial triage, not a character-count threshold.
- Official new fact: article 339, Regarding Knighthood Boss Battle Ranking Issues, published/modified 2026-10-10 09:37:29 UTC (1791625049549). Integrated into existing Knighthood EN/ZH pages and home/news/bugs discovery. Measures are under review; no reset, cancellation or compensation is confirmed. Timespace article 324 is a separate issue; rechecked its October 8 API revision (1791425178816) and retained the October 28 14:59 UTC mailbox deadline.
- Removed advertising runtime across the entire site; kept homepage AdSense ownership metadata and ads.txt. The local privacy panel controls Analytics only and is not a certified advertising CMP. Do not restore advertising before a separately reviewed consent setup.
- Added content-policy.json, read-only validation, a mechanical --apply enforcement option, Vercel permanent redirects, deployment-file exclusions and a GitHub quality workflow. Retired the three historical page generators to prevent overwriting reviewed content. Read agents.md and use sh scripts/release_check.sh before every publication.
- Static validation has passed all 446 pages: one H1, canonical/hreflang, OG/Twitter, JSON-LD, images, local targets/fragments, unique indexable titles/descriptions, exact sitemap inclusion and policy/redirect consistency. Diff check, XML check and JS syntax check pass. Desktop/mobile QA checked home/menu, events, budget tables and Chinese leaderboard layout; no viewport overflow at 390 px. Publication/live verification is a separate release step, not implied by these local results.


- October 10 daily maintenance found no new Netmarble article ID or material modification after the October 8 records (`id 335`, `337`, and `338`); the official API still ends at `id 338`. Corrected stale current-entry copy in the bilingual banner hubs, homepage known-issues cards, and EN/ZH events schedule so Lancelot and Elaine are current, Version 2.2 is the active issue route, and ended Version 2.0/2.1 activities are labeled as archives. Page count remains `446` and the sitemap remains at `404` indexable URLs; no successor after October 28 is confirmed.

- October 9 official-source maintenance verified new Netmarble articles `id 335`, `337`, and `338`, plus the October 8 modification of `id 312`. Added bilingual Version 2.2 Known Issues and October 8 Server Patches pages, refreshed the historical Version 2.1 issue page, current/upcoming banner wording, homepage/news/events/bugs discovery, and sitemap. The remaining official 2.2 issues include controller navigation, Hawk Pass XP, Steam access, party movement, and falling beneath the ground; the Act 17 tutorial popup, Knighthood Headquarters entry, and Ferzen Mines Raid Tag Skill issues are resolved. Page count is now `446` and the sitemap has `404` indexable URLs. No successor after the October 28 maintenance is confirmed.

October 8 official-source maintenance verified Version 2.2 is live and added bilingual coverage of Netmarble articles `id 322`, `326`, `327`, `328`, `329`, `330`, `331`, and the updated full-details article `id 333` (`modDate` `2026-10-08T00:49:10Z`). Added Lancelot and Elaine current banner pages, hero details, livestream replay, Update Celebration Check-In, Draw Bingo, and Exciting Cube Unboxing coverage; refreshed homepage/news/events/banner routing. Lancelot and Elaine run until the October 28 maintenance; no successor after that window is confirmed. Page count is now `442` and the sitemap has `400` indexable URLs.

October 7 official-source maintenance added bilingual coverage of Netmarble article `id 323`, the Version 2.2 Maintenance Schedule. It confirms the October 8 02:00–09:00 UTC maintenance, Lancelot, Elaine Pick Up, Cordin Village, Main Quest Act 17, Ranking Season 6, Timespace Extra Sectors 1–12, new events, and listed compensation. It does not confirm detailed banner rates or pity rules. Page count is now `426` and the sitemap has `384` indexable URLs.

October 6 official-source maintenance added bilingual coverage of article `id 332`, Regarding Changes to Raid Entry Currency. It confirms Chaos Keys for Raid [Nightmare] and [Hell], two Weekly Reward claims per week across key types, up to 1,000 Weekly Reward Star Fragments, the pre-update Mystic Key recommendation, and a temporary 500-Star-Fragment Abyss reward through Version 2.3. It also refreshed the Raid rewards guide and current/upcoming planning routes.

October 6 official-source maintenance verified article `id 321` was updated at `2026-10-06T08:26:52Z`; the existing bilingual livestream pages now show the updated timestamp and Global guest note. No Lancelot banner rates, pity rules, or other unconfirmed details were added.

October 2 official-source maintenance added bilingual coverage of Netmarble article `id 324`, Regarding Leaderboard Regular Season 5 Issues. The notice confirms that unintended hero use may affect Timespace Junction records, so Season 5 final-ranking rewards will not be distributed; it lists Star Fragment x1,000 and Sector 3/4 participation compensation, with mailbox claims after the October 8 maintenance through October 28 at 14:59 UTC. Regular Season 6 will give equal rewards without ranking-based Titles or reward differences. Page count is now `422` and the sitemap has `380` indexable URLs. No specific hero, exploit, banner, or speculative gameplay claim was added.

October 2 official-source maintenance added bilingual coverage of Netmarble article `id 321`, Version 2.2 Special Livestream Schedule & Details. The official notice confirms the October 7, 11:00 UTC livestream, Lancelot skills/gameplay, a new main story, and new content; it does not confirm a Lancelot banner, release date, rates, pity, or Version 2.2 maintenance window. Page count is now `420` and the sitemap has `378` indexable URLs.

SEO-oriented static site scaffold for **The Seven Deadly Sins: Origin** game information.

September 30 official-source maintenance verified Netmarble article `id 312`, Version 2.1 Known Issues, modified at `2026-09-29T05:37:05Z` and titled as updated at `05:36 UTC`. The notice adds the Khala Dual Swords `Mirror Arsenal` / `Normal Attack: Shaper - Mirage Blade` trigger issue. Refreshed the bilingual issue pages, homepage/news/bugs/events discovery, sitemap, and project records; page count remains `418` and the sitemap has `376` indexable URLs. No banner, reward, rate, pity, or roadmap change was inferred.

September 29 official-source maintenance added bilingual coverage of Netmarble article `id 320`, the September 28 AOS Recommended Update. The notice confirms a no-maintenance Android fix for intermittent repeat shader compilation after reconnecting; no banner or roadmap change was inferred. The sitemap now contains `376` indexable URLs; the total `index.html` count is `418`.

September 26 AdSense content-quality pass added bilingual editorial-policy pages, removed stale homepage video placeholders, expanded the source and editorial disclosures, and excluded 21 thin/utility EN/ZH page pairs from search and advertising while keeping them accessible. The sitemap now contains `374` indexable URLs; the total `index.html` count was `416` before this update.

September 24 official-source maintenance added bilingual coverage of Developer Notes #20 and three September 23 events: Koo and the Two Fools, Update Eve Check-In, and Swiftest Showdown. The pages record official rewards, requirements, dates through the October 8 maintenance, and roadmap caveats. Page count was `414` before the editorial-policy pair was added.

September 26 official-source maintenance rechecked article `id 310`, Developer Notes #19.5, after its API `modDate` moved to September 23 11:29 UTC. The existing EN/ZH coverage already contained the material roadmap, Daisy, Bag, Seal Merchant, Cube Key, and thank-you-gift facts; refreshed the exact Raid Pledge and weekly Raid Shop details, visible update timestamps, JSON-LD, news indexes, and sitemap. No new article ID or banner change was confirmed.

## Language structure

- English (default): `/`
- Chinese: `/zh/`

This structure is intentional for SEO:
- the root URL targets global/English search traffic
- Chinese content is grouped under `/zh/`
- pages include canonical and hreflang annotations

## Main keyword focus

- seven deadly sins origin
- the seven deadly sins origin
- the seven deadly sins: origin
- 7ds origin

## Known route catalog (includes archived and merged routes)

The list below is historical inventory, not the current search or navigation inventory. `content-policy.json` and `sitemap.xml` are authoritative: 52 current core/hub/trust URLs and 204 dated news URLs, 256 indexable total; 198 retained HTML routes are noindex.

The site has expanded far beyond the original scaffold.
Current `index.html` count: `454`

English:
- `/`
- `/seven-deadly-sins-origin/`
- `/release-date/`
- `/pre-register/`
- `/characters/`
- `/tier-list/`
- `/beginner-guide/`
- `/news/`
- `/news/2026/03/march-playlist-update/`
- `/about/`
- `/editorial-policy/`
- `/contact/`

Chinese:
- `/zh/`
- `/zh/seven-deadly-sins-origin/`
- `/zh/release-date/`
- `/zh/pre-register/`
- `/zh/characters/`
- `/zh/tier-list/`
- `/zh/beginner-guide/`
- `/zh/news/`
- `/zh/news/2026/03/march-playlist-update/`
- `/zh/about/`
- `/zh/editorial-policy/`
- `/zh/contact/`

## External links included

- Download: `https://7origin.netmarble.com/game`
- Pre-register: `https://7origin.netmarble.com/preorder`
- Twitter/X: `https://x.com/netmarbleglobal`
- Facebook: `https://www.facebook.com/netmarbleglobal`
- Reddit: `https://www.reddit.com/r/SDSGrandCross/`

## SEO and crawl files

- `sitemap.xml`
- `robots.txt`
- `SEO-OPS.md` (weekly SEO operation checklist)

## Official image assets (optional local download)

Homepage uses PlayStation Blog public image URLs as fallback.
You can download them to local files with:

```bash
cd /Users/zhaobingkun/dev/7sinsorigin.com/7sinsorigin
./scripts/download_playstation_images.sh
```

Downloaded files are saved in `assets/img/official/`.


 open `https://7sinsorigin.com`.

## SEO baseline (implemented)

- all HTML pages now include:
  - `robots` with `max-image-preview:large`
  - `theme-color`
  - Open Graph tags (`og:*`)
  - Twitter card tags
  - JSON-LD (`WebPage` fallback on pages without existing schema)
- sitemap `lastmod` values refreshed to `2026-03-23`

## Recommended next actions

- submit sitemap in Google Search Console and Bing Webmaster Tools
- keep weekly publishing cadence (see `SEO-OPS.md`)


Post-launch expansion added on 2026-05-08: current tier list, current banner decision, diamond farming, beginner team, F2P team, post-launch mistakes, and three troubleshooting pages with zh mirrors.

May 2026 refresh added on 2026-05-24: Version 1.3 Part 1 and Part 2 news coverage, deeper pull-intent pages, and missing EN/ZH character language-entry fixes.

June 20 refresh added Developer Notes #14 / Version 1.6, the 100-day giveaway and livestream, and June 19 server-patch coverage with Chinese mirrors.

June 23 refresh added Version 1.6 maintenance-schedule coverage with Chinese mirror, updated current/upcoming banner routing, and refreshed homepage/news entries.

June 24 refresh added Version 1.6 update-details coverage, Elizabeth character pages, Elizabeth banner decision pages, corrected the maintenance change to June 25, and refreshed current/upcoming banner routing with Chinese mirrors.

June 25 refresh marked Version 1.6 maintenance as completed, moved Elizabeth from upcoming to current banner routing, and refreshed best-banner/current-banner decision pages without changing the page count.

June 26 refresh added Developer Notes #15, Version 1.6 Known Issues, Missing Potential Points compensation, and 100-Day Anniversary Survey coverage with Chinese mirrors; updated homepage, news hubs, bugs/errors hubs, sitemap, and raised the page count to 272.

June 30 refresh added Midsummer Day Surprise Giveaway coverage with Chinese mirror, refreshed homepage/news/event-schedule discovery paths, and raised the page count to 274.

July 1 refresh added Exciting Cube Unboxing and Leaderboard Regular Season 1 issue coverage with Chinese mirrors, updated the June 30 Version 1.6 Known Issues content, refreshed homepage/news/event-schedule/bugs-errors discovery paths, and raised the page count to 278.

July 2 refresh added Magic Pop and July 2 temporary-maintenance completed coverage with Chinese mirrors, updated Version 1.6 Known Issues and Version 1.6 Update Details to the July 2 official state, refreshed homepage/news/event-schedule/bugs-errors discovery paths, and raised the page count to 282.

July 6 refresh updated Version 1.6 Known Issues to the July 6 official state with Magic Pop party-entry, pet capture input-lock, and PS5 leaderboard reward mailbox entries; refreshed homepage/news/bugs-errors/leaderboard discovery paths and kept the page count at 282.

July 8 refresh updated Magic Pop - The Day of Mischief Begins to the July 8 official state with the mission-progress note that leaving before the game ends does not count knock-out or defeat objectives; refreshed homepage/news/event-schedule discovery paths and kept the page count at 282.

July 10 refresh added the official Version 1.7 Special Livestream Schedule coverage from the July 9 Netmarble notice, updated Version 1.6 Known Issues to the July 9 official state with Magic Pop room-state and Raid Pledge reward issues, refreshed homepage/news discovery paths, and raised the page count to 284.

July 13 refresh added official Developer Notes #16 and Twitch Drops Event coverage with Chinese mirrors, updated the Twitch Drops guide and event schedule, refreshed homepage/news discovery paths and sitemap, and raised the page count to 288.

July 14 refresh added official Version 1.7 Update Details, Gowther Pick Up and Exclusive Skin, and Version 1.7 Maintenance Schedule coverage with Chinese mirrors; refreshed homepage/news/event-schedule/current-banner/upcoming-banner discovery paths and sitemap, and raised the page count to 294.

July 15 refresh added official Version 1.7 Known Issues coverage with Chinese mirror, marked Version 1.7 maintenance as completed, moved current banner and pull-decision routing to Gowther, refreshed homepage/news/event-schedule/bugs-errors discovery paths and sitemap, and raised the page count to 296.

July 16 refresh added official Europe Server Connection Instability [Resolved] coverage with Chinese mirror, updated Version 1.7 Known Issues for the Armor Set display entry, updated Twitch Drops pages for the Small Cube Key Bundle distribution issue, refreshed homepage/news/event-schedule/bugs-errors/Twitch discovery paths and sitemap, and raised the page count to 298.

July 17 refresh added official July 16 Data Patch [Completed] coverage with Chinese mirror, updated Version 1.7 Known Issues for the Durak Abyss Leaderboard clear-record entry, refreshed homepage/news/event-schedule/bugs-errors discovery paths and sitemap, and raised the page count to 300.

July 21 refresh added official July 22 Temporary Maintenance coverage with Chinese mirror, updated homepage/news/event-schedule/bugs-errors discovery paths and sitemap, and raised the page count to 302.

July 22 refresh added official Confirmed! Twigo coverage with Chinese mirror, marked July 22 Temporary Maintenance as completed, updated Version 1.7 Known Issues and Update Details to the July 22 official state, refreshed Knighthood/home/news/event-schedule/bugs-errors discovery paths and sitemap, and raised the page count to 304.

July 24 refresh added official PlayStation 5 Connection Instability coverage with Chinese mirror, updated Version 1.7 Known Issues to the July 24 official state, refreshed homepage/news/bugs-errors discovery paths and sitemap, and raised the page count to 306.

July 25 refresh marked the official PlayStation 5 Connection Instability notice as resolved at 02:20 UTC, refreshed homepage/news/bugs-errors discovery paths and sitemap, and kept the page count at 306.

July 27 refresh updated the EN/ZH Version 1.7 Known Issues coverage with the new jump-action Invincibility timing and Confirmed Twigo daily-reset issues, noted the official Gowther detail-page refresh without inferring an undocumented skill change, refreshed homepage/news/current-banner discovery paths and sitemap, and kept the page count at 306.

July 29 refresh added EN/ZH coverage of the official July 28 server patch that fixed Confirmed Twigo daily resets, moved the issue to resolved in Version 1.7 Known Issues, refreshed the Twigo event/home/news/event-schedule/bugs-errors paths, corrected the upcoming-banner page to show no confirmed successor to Gowther, updated the sitemap, and raised the page count to 308.

July 30 refresh found no new July 30 article, but captured the July 29 09:33 UTC update to the official server-patch notice: affected players received 10 Confirmed Twigo Event Tickets per impacted day at 09:00 UTC. Updated the EN/ZH patch and event pages, homepage/news/event-schedule discovery paths, and sitemap; page count remains 308.

July 31 refresh added EN/ZH coverage of Developer Notes #17 and the official YouTube copyright-claims/content-creation notice. The 1.8 preview confirms a 15-player Hunting Event, Memory of Dimensions, QoL and mission renewals, five weekly Regular Hero Draw Ticket x10 deliveries, appreciation rewards, and the Timespace Season I finale, while confirming no next pickup. Refreshed homepage/news/event-schedule/upcoming-banner paths and sitemap, and raised the page count to 312.

August 1 daily check found no new official article ID and no new August 1 post. Netmarble had updated Developer Notes #17 on July 31 at 08:45 UTC; the existing EN/ZH pages already covered the added mission reward and support reward details, so only the visible official update time, article `dateModified`, sitemap lastmod, and project notes were refreshed. Page count remains 312.

August 2 daily check found no new official article ID, no new August 2 post, and no August 2 `modDate` on the tracked current notices. The official update page still advertises 「An Unknown Threat」 Version 1.7 / Gowther, and Developer Notes #17 remains the latest list item with its July 31 08:45 UTC update. No public content page or sitemap entry changed. Page count remains 312.

August 7 maintenance check found no verifiable new official article ID or post after the August 5 banner boundary. Direct Netmarble API requests were blocked by local DNS and the escalation retry was unavailable; official web fetch still showed Version 1.7/Gowther on `/en/update` and an empty `/en/news` shell. Updated EN/ZH current and upcoming banner routes, pull-decision pages, event schedules, homepage planner copy, and sitemap so Gowther Pick Up and Confirmed! Twigo are historical/completed and no successor is presented as confirmed. Page count remains 312.

August 10 refresh found official Version 1.8 records after the August 7 boundary: Version 1.8 Update Details (`id 267`, updated August 5 08:50 UTC), Derieri hero details (`id 259`), Derieri Pick Up and Exclusive Skin (`id 260`, updated August 4 11:36 UTC), Version 1.8 Known Issues (`id 265`, updated August 5 09:58 UTC), August 5 and August 7 completed server patches (`ids 270` and `271`), Hawk Pass Season IV, and Leaderboard Regular Season 3 Issues (`id 275`). Added six EN/ZH official-source news pages plus a bilingual Leaderboard Guide, moved current banner routing to confirmed Derieri Pick Up, refreshed homepage/news/events/bugs/banner decision pages, updated sitemap and project records, and raised the page count to `326`.

August 11 refresh added EN/ZH coverage of the official Partner Creator Program Season 2 announcement (`id 272`, published August 10 09:30 UTC). The pages record the 1,000-follower/subscriber threshold, monthly video or livestream options, program benefits, application form, and policy caveats; refreshed homepage/news discovery and sitemap, and raised the page count to `328`.

August 12 refresh added EN/ZH coverage of the official Half Anniversary Eve check-in (`id 273`), Chaos That Devours the Desert Hunting Event (`id 274`), and completed August 12 maintenance (`id 276`). Updated Version 1.8 Update Details (`id 267`) and Known Issues (`id 265`) to their August 12 timestamps and current issue/resolution state, refreshed homepage/news/events/bugs discovery, updated sitemap, and raised the page count to `334`.

August 14 maintenance refresh captured the official `id 265` Version 1.8 Known Issues modification titled `Updated on August 12 11:35 UTC`, added the resolved intermittent server-connection issue to the EN/ZH pages, synchronized exact update timestamps and sitemap lastmods, and kept the page count at `334`. No newer official article ID or banner change was found.

August 16 refresh found official `id 265` Version 1.8 Known Issues updated on August 14 at 10:00 UTC with a new Swiftest Showdown Day 4 retry-registration issue, and `id 276` August 12 maintenance updated on August 14 at 09:37 UTC with the same unresolved issue note. Added EN/ZH coverage for the previously uncovered official `id 263` Rewinding Fate - Into the Memory of Dimensions article, refreshed the known-issues and maintenance pages, homepage/news/events/bugs discovery paths, sitemap, and project records, and raised the page count to `336`.

August 18 refresh added EN/ZH coverage of official `id 277` Half-Anniversary Festival Special Livestream Schedule & Details and `id 279` Developer Notes #18. The pages cover the August 21 11:00 UTC livestream, Version 2.0/2.1 roadmap, Raid [Hard], Transcendence Refinement, Maze, the six-hero rerun vote, planned Meliodas distribution, and Half-Anniversary rewards while keeping Ban and later banners unconfirmed. Refreshed homepage/news/events/upcoming-banner discovery paths and sitemap; page count is `340`.

August 19 maintenance refresh found no new official article IDs after `id 279`. The official API shows `id 276` was refreshed on August 18 at 06:20 UTC; its current body is already covered, but the maintenance page was corrected so it no longer states an 08:00 completion after the notice's current 03:00-07:40 UTC window. Updated EN/ZH article timestamps, JSON-LD, sitemap lastmods, and project records; page count remains `340`. No banner change or successor was confirmed.

August 22 refresh added EN/ZH coverage of official `id 280` Official Discord AMA Season 3, including the August 21 11:00 UTC to September 2 06:59 UTC question window, Discord channel, topic categories, and participation caveats. The official `id 278` Half Anniversary Festival Livestream notice was also incorporated into the existing livestream page as the August 21 replay state. Refreshed homepage/news/events discovery paths and sitemap; page count is `342`. No new banner, rate, pity, or release-date claim was inferred.

August 25 refresh added EN/ZH coverage of official article `id 289`, 「The Traitor's Street」 Version 2.0 Maintenance Schedule, for August 26 UTC. The notice confirms Ban, the Ravens region, Indura Monspeet, Transcendence Engravement/Refinement, Raid [Nightmare], Ranking Season 4, ending Version 1.8 content, and Star Fragment x300 compensation through September 9 14:59 UTC. Kept Derieri current until maintenance completion and moved Ban into confirmed-upcoming routing without inventing banner rates, pity, or maintenance hours. Refreshed homepage/news/events/bugs/banner decision paths and sitemap; page count is `344`.

August 26 refresh added EN/ZH coverage of official Version 2.0 Update Details (`id 290`), Hero Ban Details (`id 288`), Ban Pick Up & Exclusive Skin (`id 282`), and Poll Draw Survey (`id 286`). The notices confirm the post-maintenance Ban pickup window, Hero Pick Up Draw Tickets, six rerun candidates, Ravens, Labyrinth, Raid Nightmare, Transcendence systems, and new events. Updated the maintenance page with the confirmed 02:00-09:00 UTC window, refreshed homepage/news/events/bugs/banner routing, sitemap, and project records, and raised the page count to `352`. Kept Derieri current until official maintenance completion is verified; no numeric Ban rate, pity carryover, or rerun banner was inferred.

August 27 refresh verified official articles `id 292` Twitch Drops Event and `id 291` Version 2.0 Known Issues, plus material updates to `id 289` maintenance, `id 290` Version 2.0 details, `id 288` Ban details, `id 282` Ban Pick Up, `id 265` Version 1.8 Known Issues, and `id 267`/`id 258` event-extension details. Added EN/ZH Twitch Drops and Version 2.0 Known Issues pages, marked maintenance completed with the final 02:00-10:00 UTC window and two Star Fragment x300 compensations, moved current banner routing to Ban, extended Chaos That Devours the Desert to the September 2 maintenance, and refreshed homepage/news/events/bugs/sitemap routes. Page count is `356`; no successor banner or unconfirmed meta/rate claim was added.

August 28 refresh added EN/ZH coverage of official `id 112`, August 27 Server Patch [Completed]. The patch ran from 10:20 to 10:32 UTC and fixed higher-grade equipment consumption during Engraved Equipment Refinement, missing Transcendence Essence drops in the Indura Monspeet Boss Challenge, and balance/HP handling in two Act 16 quests. Refreshed homepage/news/events/bugs discovery paths and sitemap; page count is `358`.

September 1 refresh verified official `id 164`, August 31 Recommended Update, and a material August 31 update to `id 291`, Version 2.0 Known Issues. The recommended update required no maintenance and fixed intermittent Physical-attribute damage-number display plus incorrect download-screen logo language. The known-issues notice added the Ban-owned Protein Bug Skewer region-quest issue and marked those two display issues resolved. Added EN/ZH recommended-update pages, refreshed EN/ZH known-issues coverage, homepage/news/events/bugs discovery paths, corrected the stale Chinese current-banner route to live Ban, updated the sitemap, and refreshed project records. Page count is `360`.

September 4 refresh verified official `id 293`, September 3 Temporary Maintenance [Completed], and the September 3 update to `id 291`, Version 2.0 Known Issues. The maintenance completed at 08:20 UTC, opened Event Boss - Her Return, Holy Knights and Thieves, and Timespace Junction Season 2 Sector 1, and excluded Labyrinth pending further review. Added EN/ZH maintenance pages, updated Known Issues with five resolved items and six remaining issues, refreshed homepage/news/events/bugs discovery and sitemap, and raised the page count to `362`.

September 5 refresh captured official event notices `ids 294`, `295`, and `296` for Her Return, Holy Knights and Thieves, and Timespace Junction Season 2. Added EN/ZH event pages, refreshed homepage/news/events discovery and sitemap, and corrected the official September 3 maintenance window to 03:00–08:20 UTC plus the September 4 09:02 UTC update. The page count is `368`; Ban remains the confirmed current pickup.

September 7 refresh added official `id 297`, September 7 Server Patch [Completed]. The patch completed at 06:08 UTC and fixed intermittent access to the Holy Knights and Thieves minigame. Added EN/ZH patch pages, refreshed news discovery and sitemap, and raised the page count to `370`. No banner, reward, rate, or Labyrinth release claim was inferred.

September 8 refresh captured material updates to official `id 293` and `id 291`, both titled as updated at 03:04 UTC (API modification timestamps 03:04:25 and 03:06:16 UTC). The maintenance notice now says the Oasis Village NPC minimap-icon issue needs a later fix, and the Version 2.0 Known Issues page lists it as current instead of resolved; refreshed EN/ZH pages, bugs/errors discovery, homepage/news labels, sitemap lastmods, and project records. Page count remains `370`.

September 10 refresh added EN/ZH coverage of official article `id 298`, the completed server patch that fixed Boss Challenge restart/party-record bugs and Field Boss reward issues, closed the two affected Transcendence leaderboards, and replaced ranking rewards with clear-based apology compensation. Refreshed homepage/news/events/bugs/leaderboard discovery paths and sitemap; Ban remains the confirmed current pickup and the page count is `372`.

September 11 daily refresh found no new official article ID or banner change. Official `id 293` and `id 297` showed September 10 API modification timestamps, but their current content was already fully covered; refreshed EN/ZH visible recheck timestamps, JSON-LD `dateModified`, homepage/news discovery parity, sitemap lastmods, and project records. Page count remains `372`.

September 12 refresh verified official article `id 299`, Developer Notes #19 - Discord AMA Season 3 Answers, published and modified September 11 at 11:00 UTC. Added EN/ZH coverage of the Labyrinth removal explanation, Version 2.1 plans, Ferzen Mines, Knighthood Headquarters, Poll Draw rerun format, future content, Daily Mission revamp, and AMA answers; refreshed homepage/news/events/upcoming-banner discovery and sitemap. Page count is `374`. No 2.1 date, Poll Draw hero names, new banner rate, or Labyrinth return date was inferred.
