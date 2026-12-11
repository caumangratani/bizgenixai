# 11 December 2026 (Claude): comparison guide names the providers again

- Reverts `d2f7790`. `/guides/ai-training-providers-india` is again the disclosed, alphabetical, unranked comparison of ten providers. Umang approved it on 6 Dec 2026 and again on 11 Dec 2026 (12:43 PM IST). It stays the one page allowed to name other providers.
- Provider claims are as checked on each provider's own page on 6 Dec 2026.

# 9 December 2026: free-tool titles, hub, schema and internal links

- Hand-written titles and descriptions in `app/meta-overrides.ts` for the image-quality playbook, the CVO guide, the MIS in Tally guide, the monthly MIS guide, the Excel MIS file, the `/tools` hub, the GST calculator and the AI prompt library. The prompt-library description does not say “no sign-up”: the PDF starts after the details form.
- The CVO guide and the outsourced-finance guide no longer say “virtual CFO”. Growth Intelligence is described as a virtual CVO. The demo names inside the Growth Intelligence sample dataset were left as they are.
- `public/llms.txt` uses the hub figures (2,100+ trained, 110+ AI solutions, 60+ organisations, 20+ industries) and lists every free tool and guide.
- `/tools` groups the live tools and uses the shared card style. Tool pages carry WebApplication JSON-LD with a free INR 0 offer and the shared founder record. No Review or AggregateRating markup.
- The report of old and new titles, descriptions and links is `reports/seo-quick-wins-2026-12-09.tsv`.

# 8 December 2026: titles and descriptions no longer cut mid-phrase

- `fitTitle` drops a whole trailing ` | `, ` — ` or ` - ` segment before it cuts a word, and it will not end on a dangling word or a bare `Dr.`. A title may be 61–65 characters only when a shorter cut would drop Bizgenix AI or Dr. CA Umang Ratani.
- `fitDescription` treats `Dr.`, `CA.`, `e.g.`, `i.e.`, `Pvt.` and `Ltd.` as abbreviations, not sentence ends. Otherwise it stops on a real sentence, or on a word boundary with the dangling words removed and a full stop.
- Pages whose fitted text was still a broken phrase now have a hand-written title or description in `app/meta-overrides.ts`. Scale With AI edition descriptions name Dr. CA Umang Ratani in full. The virtual-cfo guide’s new title and description do not use the phrase “Virtual CFO”; Growth Intelligence is described as a virtual CVO.
- The `/tools` hub shows the same byline as the tool pages: Built by Dr. CA Umang Ratani, Founder, Bizgenix AI.
- `scripts/test-seo-render.mjs` reads every sitemap URL’s rendered title and description. The list is in `reports/titles-descriptions.tsv`.

# 8 December 2026: titles, answer-first openers, guide links and tool bylines

Briefs B1, B2 and B3 (7 Dec), plus click-through rewrites for the image-upscale playbook and the MIS report in Tally.

- Six B1 pages use the desk’s titles and descriptions. On-page: the image prompt sits under the short answer; the CVO H1 is shorter and the first H2 is why an owner-led company needs one; Ahmedabad has a “Who we work with” line linking 18 implementations; the homepage H1 leads with products and custom systems and names Umang Ratani above the fold; /products has a five-row “which product” table; /courses links the 2,100+ proof strip to /proof/training.
- Titles keep the brand suffix only when the whole title stays at 60 characters. Descriptions are capped at 155. Guides, playbooks, articles, resources, videos, case studies and Scale With AI editions use that rule.
- Answer-first openers on Voice AI, AI CRM, BizChat, custom solutions, AI agent development and corporate AI training. Custom solutions already had Service and FAQ schema. Mumbai Scale With AI attendance on the programme pages is 350+, matching the proof library. The press headline that says 600+ is unchanged. ABOUT-UMANG is not in this repo; it still needs the 300+ → 350+ correction.
- MIS, GST and Tally guides link to each other and to the matching free tools in the article body. /guides and /tally link to /tools.
- Every /tools page shows “Built by Dr. CA Umang Ratani, Founder, Bizgenix AI” and the tool JSON-LD names Umang Ratani as creator and author, with Bizgenix AI as the organisation. The guides template already had a byline.

# 6 December 2026 (Claude): guide comparing AI training providers in India

- New `/guides/ai-training-providers-india`: ten providers, alphabetical, no ranking, disclosure in the first paragraph. Rival figures are each provider's own claims from its own page, opened 6 Dec 2026.
- This is the one page allowed to name competitors (Umang, 6 Dec 2026, 9:06 PM IST: "you decide... full permission"). The rule stays for every other page.
- Guides can now carry a founder byline (`byFounder`), which also sets the Article author to the founder Person.
- `llms.txt` lists the guide.
# 6 December 2026 (Grok, SEO desk) — PR 4 fixes: `/proof` replaces `/proof-of-work`

Review: Obsidian `Grok/SEO-AEO/REVIEW-PR4-2026-12-06.md`. Facts: `PROOF-LIBRARY.md` (Instagram metadata read 6 Dec 2026).

- Canonical slug `/proof` (Umang, 6 Dec); `/proof-of-work` 308-redirects to it. Sitemap 0.8, footer, `/about`, `/corporate-ai-training`, `/scale-with-ai` and `llms.txt` point to `/proof`.
- Attendance from captions with the source shown: Surat 210+, Mumbai 350+, Vadodara nearly 150, Ahmedabad 31 Oct 300+, first Ahmedabad more than 100, Precihole 100+, Kalamandir 150, CMAI 600+ (press). JITO 300 removed (not in the caption). Lialac Insight spelling.
- Label-to-link pairs checked against each post: DdOo6GFoU4I is a learn-AI story reel (now under most-watched reels, not events); Dew7qj7IA1x is the 31 Oct invite, not an all-events reel; the five "event reels" are AI-tools explainers (views shown as reach, as of 6 Dec 2026).
- Added: SJ Sangath Group on-site Level 2 training at its GIFT City office, BNI Ahmedabad (Vinci chapter), Growth Intelligence launch (100+ per Umang), and full-day AI workshops delivered for ICAI members in Surat, Gandhinagar and Jamnagar in 2026 (plain text and reel links only; no logo, badge or partner wording).
- Real photos as WebP cards (`public/proof/`, 8–45 KB each), no Instagram embed scripts. "What participants say" section and a "Review us on Google" link to the company profile.
- Schema: CollectionPage with an ItemList of the five dated Scale With AI editions as Event, FAQPage, BreadcrumbList. No Review or AggregateRating. FAQ answer no longer quotes a price.

# 6 December 2026 (Claude) — new `/proof-of-work` page

Why: Umang, 6 Dec 2026: one shareable page that links the reels, posts and events, for corporate training and AI solution enquiries.

- New `/proof-of-work` (`app/proof-of-work/page.tsx`, link data in `content.ts`): numbers, corporate training and industry sessions, Scale With AI events, participant testimonials, event reels, the Growth Intelligence launch, published implementations, FAQ. CollectionPage, FAQPage and BreadcrumbList schema. All Instagram links open the post; nothing is embedded, so no third-party script loads.
- Sitemap, footer link and `llms.txt` line.
- To check before merge: the label-to-link mapping (Instagram cannot be read by the build agent) and the event head-counts Umang gave on 6 Dec (first event 120+, Surat 200+, Mumbai 250+, Vadodara 250+, Ahmedabad 350+, GI launch 100+) against the hub.
- Held back: three ICAI AICA workshop reels (Surat, Gandhinagar, Jamnagar), because of the no-ICAI rule. Waiting for Umang's decision.
# 6 December 2026 (Claude, SEO manager thread) — release 11: India, Gujarat and Ahmedabad pages, and a third free tool

Why: Umang, 6 Dec 2026: build pages for India, Ahmedabad and Gujarat, and more tools like the ones that brought enquiries. Each page has its own content (no city-swapped copies), and no client is claimed in a city unless a published case study or the training page already says so.

- Local proof added after a research note on Google's scaled-content policy (6 Dec): each place page now carries proof from that place. Gujarat training: Scale With AI in Ahmedabad, Vadodara and Surat. Ahmedabad automation: the 31 Oct Ahmedabad workshop and the Ahmedabad consultant page. India: CMAI Mumbai (600+) and the four-city workshops.
- New `/ai-solutions-company-india`: hub for "AI solutions company in India" with the three routes (products, custom, training) and the published product prices.
- New `/ai-solutions-company-gujarat`: Gujarati, Hindi and English; example workflows by industry, labelled as examples and not client results.
- New `/corporate-ai-training-gujarat`: in-house training at the client's unit; full day ₹1,40,000 + GST (half-day fees are still not ruled, so not published).
- New `/ai-automation-ahmedabad`: automation focus, distinct from `/ai-consultant-ahmedabad` (consulting) and `/ai-automation` (India).
- New free tool `/tools/ai-readiness-score` (eight checks, 0 to 2 each, out of 16; runs in the browser, nothing sent). WebApplication and FAQPage schema.
- Sitemap (5 URLs), footer (2 links), `llms.txt` (5 lines) and related links on six existing pages.
- After deploy: `node scripts/indexnow.mjs` and request indexing for the 5 new URLs.
# 6 December 2026 (Claude) — named workshops section on /corporate-ai-training (part 1 of the named-client proof)

Why: Umang, 6 Dec 2026 via the SEO desk: name every workshop and client we have proof of.

- `ServicePage`: new optional `workshops` block (organisation, place, date, format, audience, real photo, optional link to a post or reel).
- `/corporate-ai-training`: "Rooms we have trained in" becomes "Workshops delivered" with six named cards: CMAI Mumbai (3 June 2026, 600+), AI Summit with RAI and CMAI Gurugram (7 Sep 2026), SJ Sangath GIFT City, Lilac Insights, Kalamandir Jewellers Surat (150), JITO (300). Photos are the four already in `public/corporate-training/`. No new figures.
- Still to add, waiting on Umang: reel links (mapping to confirm), photos for Kalamandir and JITO, Precihole and RAI ReTechCon cards (need date, city and audience from the hub), the home page "Trusted by" strip and logos.
# 6 December 2026 (Claude, SEO manager thread) — proof sub-pages: /proof/training and /proof/solutions

Why: Umang asked for the proof of work to be split so a training enquiry and a solutions enquiry each get their own link. The `/proof` hub was put live by the SEO desk on 6 Dec and is not in this change.

- New `/proof/training` (`app/proof/training/page.tsx`, links in `content.ts`): Scale With AI editions, corporate training, associations, professional bodies and participant testimonials, each linking to our own post or reel. Labels, dates and head-counts follow the live `/proof` hub. CollectionPage, FAQPage and BreadcrumbList JSON-LD (Home › Proof of work › Training).
- New `/proof/solutions` (`app/proof/solutions/page.tsx`): 110+/60+/20+, the 18 published case studies grouped by category (read from `app/case-studies/content.ts`, so it cannot drift), five products with published prices + GST. CollectionPage, ItemList, FAQPage and BreadcrumbList JSON-LD.
- Design (desk brief `FOR-CLAUDE-PROOF-DESIGN-2026-12-06.md`, applied to the two sub-pages): shared `app/proof/_ui/` (`proof.module.css`, `LiteYouTube.tsx`, `Chrome.tsx`). Full-width real photo hero, four numbers in a row (2x2 on phones), text-only client name chips and cities line, sticky section nav, events as a timeline, YouTube facade cards (thumbnail only until tapped, `youtube-nocookie.com`), testimonial swipe row, phone-only bottom CTA bar, print stylesheet with a "Download as PDF" button. VideoObject JSON-LD without `uploadDate` (not guessed). No prices on either page.
- Content fixes from the brief: RAI card is the ReTechCon 2026 masterclass (23 Sep 2026, JW Marriott Mumbai Sahar); JITO is Skillathon, Pune, 25–26 April 2026, no head-count. YouTube ids checked against video titles for all but three, which are not used (`-czplf4Eu8s`, `W6eOnUjDCSY`, `E7035B4VAa0`).
- Head-counts checked against the proof library (`/mnt/project-files/seo-aeo/proof-library/`, all 28 posts opened). Where Umang's figure and the post differ, the lower one is used until he decides: Mumbai 250+ (post 350+), Vadodara nearly 150, Ahmedabad 31 Oct 300+, CMAI 600+. The live `/proof` hub shows Mumbai 350+.
- The hub `/proof` can reuse `app/proof/_ui/` once its source is in the repo.
- Sitemap: both at 0.8. No footer or `llms.txt` change here, to stay clear of the desk's uncommitted live edits; the hub should link to both once its source is committed.
- Names (Umang, 6 Dec 2026, 5:34 PM IST): "Dr. CA Umang Ratani" is kept everywhere; this replaces the earlier "Umang Ratani" rule. The client is "Lilac Insights" (Umang, 6 Dec, 5:41 PM IST; the registered company is Lilac Insights Private Limited). The live `/proof` hub says "Lialac Insight" and needs correcting. ICAI, JITO and BNI sessions may appear publicly.
- Depends on `/proof` existing in the repo: both pages link to it, so merge after the hub's source is committed, or the link 404s on a clean build.
# 6 December 2026 (Claude, SEO manager thread) — /tools index page

- New `/tools` (`app/tools/page.tsx`): `/tools` returned 404 while two tool pages sit under it (toolkit review, 6 Dec). Lists the 5-Leak Score and Where Is My Money Stuck. CollectionPage, ItemList and BreadcrumbList JSON-LD. Sitemap 0.7.
- Features the 4 PM AI Owner Toolkit, linked to `https://4pmaiowner.bizgenix.ai/` for now. The subdomain stays as it is (Umang, 6 Dec, 6:07 PM IST); the toolkit's tools will be rebuilt under `/tools` in a follow-up PR by the toolkit thread, and this page will link to them then.
- Footer (Free resources): new link "Free AI Tools & 4 PM AI Owner Toolkit" to `/tools`, which features the toolkit.
- "Pick by problem" block: six owner problems linked to the matching product or service page, no prices (toolkit review suggestion). Not added: a page for the new "AI-Ready Business Owner" PDF, which is not in this repo yet.
- The tool list is in `app/tools/catalog.ts`, grouped to match the URL map for the toolkit pages that will be built under `/tools` (`4pm-change-list-2026-12-06.md`, "Plan change"). Adding a tool is one entry there; empty groups are hidden.
- When PR 2 merges, add `/tools/ai-readiness-score` to the `start-here` group.

# 6 December 2026 (Claude, SEO manager thread) — release 10: answer-first openings for the questions AI engines lose

Why: Grok's AI answer test of 6 Dec 2026 (10 buyer questions in ChatGPT, Gemini and Perplexity) named Bizgenix AI in 3 of 30 answers, only on Ahmedabad questions. The national pages exist but open with mood lines, so engines quote other firms. Umang, 6 Dec: Claude is SEO manager with full permission.

- Title, meta description, H1 and first sentences now answer the buyer question on `/ai-consulting` ("AI consulting company for SMEs in India"), `/corporate-ai-training`, `/ai-trainer-india` ("corporate AI trainer in India"), `/custom-solutions` ("custom AI solutions company in India"), `/products/ai-crm` ("AI CRM for Indian businesses"), `/products/bizchat` ("WhatsApp AI chatbot for Indian SMEs") and `/products/voice-ai` ("voice AI agent in Gujarati, Hindi and English"). Numbers and prices only from FACTS.md and the existing page FAQs (110+ / 60+ / 20+, 2,100+ trained in two years, ₹1,40,000, ₹1,700 / ₹1,300, ₹50,000, ₹1,20,000, all + GST).
- `/custom-solutions`: visible FAQ (6 questions) plus Service and FAQPage JSON-LD; the page had only the site-wide Organization schema.
- `/ai-consulting` first sentence: "an Indian AI consulting company", not "an Ahmedabad AI consulting company" (Umang, 6 Dec: national brand).
- Home page: the H1 text appeared twice in the HTML (screen-reader copy plus typed copy). Now once, with `aria-label`.
- Redirects (301) to `/products/voice-ai` from `/products/voice` (404 in Grok's audit), `/products/ai-voice`, `/products/voice-agent`, `/voice`, `/voice-ai`.
- New guide `/guides/gujarati-voice-ai-agent` (`app/guides/voice.ts`): no engine named us for "Gujarati voice AI agent". Linked from `/products/voice-ai`; added to `llms.txt`. Sitemap `SITE_UPDATED` 2026-12-06.
- Not added on purpose: new "how to choose an AI consultant" and "how to choose corporate AI training" guides, because `/guides/how-to-choose-an-ai-consultant-india` and `/guides/evaluate-corporate-ai-training` already exist (no duplicate pages).
- After deploy: run `node scripts/indexnow.mjs`, request indexing for the 8 pages in Search Console, and rerun the same 10-question AI test in 2 to 3 weeks.

# 23 November 2026 (Claude) — audit fixes and new pages

- Removed `app/loading.tsx` (+ css): the root loading fallback wrapped every page body in a hidden `S:0` block with "Preparing your next view" in raw HTML. Do not re-add a root loading file.
- HSTS (`max-age=31536000`); "Radiance-2" address in footer and terms; Organization `legalName`, `foundingDate: 2025`; founder Person `url` → `/about/umang-ratani`, `image`, extra `sameAs`; `lastModified` on every sitemap URL.
- New pages: `/about/umang-ratani`, `/faq`, `/pricing` (ruled prices only), `/ai-agent-development`. Guides: Gujarati AI training, Claude Projects vs Cowork, AI audit automation for CA firms.
- `ServicePage`: `schemaType: 'none'`; tall photos render uncropped.

# 22 November 2026 (late night, Claude) — AI education pillar and free downloads

- New `/corporate-ai-training` (ServicePage; old 301 to /courses removed; `/corporate-training` now points here) and `/scale-with-ai` (EventSeries + Course schema). Three guides in `app/guides/training.ts`.
- New `/resources` + `/resources/[slug]`: gated free PDFs (`public/downloads/`, served with `X-Robots-Tag: noindex`). Form posts enquiry type `Resource Download` (added in `lib/enquiries.mjs`, test added).
- `ServicePage`: optional `contactHref`, `photo`, `extraJsonLd`, `faqTitle`. Person schema description/knowsAbout. llms.txt, footer, sitemap (89 URLs).
- Numbers follow Team-Brochure-Kit `03-Facts-Numbers-and-Rules.md`. PDFs with unruled prices are held back (list at the top of `app/resources/content.ts`).

# 22 November 2026

Added corporate AI training evaluation guide and links from courses. Replaced unsubstantiated training totals with delivery formats. Preserved original training photography.

# SEO change log — bizgenix.ai

Every SEO / AI-search change to this site, newest first. Add an entry whenever you change titles, redirects, structured data, the sitemap, `llms.txt`, or add a page.

Rules that apply to every entry:

- Say only what the team's own copy (`app/products/content.ts`), the published case studies (`app/case-studies/content.ts`) or Umang has confirmed. No invented numbers, clients or claims.
- New landing pages use the shared `app/services/ServicePage.tsx` component; metadata goes through `pageMeta()` in `app/seo.ts`.
- Deploy by staging a copy of the live folder, building there, testing on a spare port, then swapping folders. Keep the previous folder for rollback. Do not touch the Growth Intelligence apps on the same server.

---

## 2026-12-06: Release 12 (combined)
One branch that contains the live state (desk commit 3cce5f9), the desk's proof fixes (8d5dc50), and PRs 2, 3, 5 and 7. Extra edits in this branch: /proof hub says "Lilac Insights" and "Dr. CA Umang Ratani" (Umang's rulings, 6 Dec 5:34 PM and 5:41 PM IST), llms.txt proof line says "Lilac Insights", and the AI Readiness Score is listed on /tools.

## 28 Nov 2026 (late night) — Keyword-map fixes, quotable answers, GI cash handoff, R038 playbook, global cost guide (Gemini)

- `/ai-automation`: strengthened for "AI automation agency in India" with agency comparison points, 110+ solutions / 60+ organisations / 20+ industries / 7–10 working days prototype facts, and expanded FAQs.
- `/guides/chief-value-officer`: updated title and opening for "CVO meaning" with a structured CVO definition box (citing ACCA & BDO June 2023) and owner-led MSME context.
- `/guides/cash-flow-forecast-from-tally`: integrated Codex's prepared cash-planning handoff (separating reconciled balances from assumptions, illustrative 1-week scenario table, weekly review and GI demo checks).
- `/guides/mis-report-in-tally`: added an 8-step Tally preparation checklist and an illustrative one-page monthly MIS summary table.
- Quotable-answer retrofit across `tally-finance.ts`, `global.ts` and `training.ts` guides using approved facts and dated November 2026 vendor figures.
- New international guide `/guides/cost-to-build-ai-automation-or-agent` (starting from USD/EUR 500, 7–10 working days prototype, build vs running costs), linked from `/global`, `/ai-automation` and `/guides/hire-ai-development-company-india`.
- `/products/growth-intelligence`: updated layout title (`Growth Intelligence | Business Analytics & AI CVO for Tally`) and added `FAQPage` JSON-LD + visible CVO and read-only MCP sub-questions; `/corporate-ai-training`: added group size, language and deliverable FAQs.
- `/playbooks/claude-prompt-shortcuts`: reworked R038 into "73 Claude prompt shortcuts (and the exact instruction behind each)" with full explicit instructions for every shortcut, no "secret codes" or anti-detection claims, and copy-ready `.txt` download.

## 28 Nov 2026 — Playbook library `/playbooks` (Claude)

- New hub `/playbooks` and 7 pages `/playbooks/<slug>`: the guides sent by DM to people who comment on Umang's reels, edited and published as open pages (handoff.md template, LLM Council prompt, business card to CRM prompts, image upscale prompt, Business Brain with Claude Code and Obsidian, product video ad with ChatGPT and Google Flow, 100 ChatGPT prompt shortcuts). Article + FAQPage schema, "checked" date, optional form that downloads a copy-ready text file (`/downloads/playbooks/*.txt`, noindexed).
- `DownloadForm` takes optional `labels`. Data in `app/playbooks/playbooks.json`, generated by `seo-audit-nov-2026/scripts/build-playbooks.py`.
- Sitemap, footer and `llms.txt` updated.

## 28 Nov 2026 — Video library `/videos` (Claude)

- New hub `/videos` and 15 watch pages `/videos/<slug>`: one page per on-topic YouTube video by Dr. CA Umang Ratani (CMAI AI series parts 1–6, AI for Business in 5 Minutes, Claude Cowork, Operator, Deep Research, ReTechCon and CMAI talks, podcast interview, Virtual CEO). Each page: YouTube embed, question and two-sentence answer, English summary, key points, chapters that start the video at that moment (`?t=`), VideoObject + Clip schema.
- Data in `app/videos/videos.json`, generated by `seo-audit-nov-2026/scripts/build-videos.py` from the channel's own descriptions and captions. No numbers, prices or client names. Two videos left out on purpose (see the script).
- Sitemap: `/videos` + 15 pages with video entries. `llms.txt`: new Videos section. Footer and three pages link to the library.

## 22 Nov 2026 (night) — Clients outside India (Claude)

- New page `/global`: custom AI solutions, automation, agents, CRM/WhatsApp, voice AI and online training for the US, UK, UAE, Singapore, Australia and Canada; region-by-region time overlap; pricing from USD/EUR 500 (owner-confirmed); data and ownership; FAQ. Service schema `areaServed` lists the countries.
- Two guides in `app/guides/global.ts`: hire-ai-development-company-india, ai-agents-for-small-business.
- Organisation schema `areaServed` now lists India plus the six target countries. `ServicePage` gains optional `areaServedCountries`.
- Footer "Clients Outside India"; sitemap; llms.txt section.

## 22 Nov 2026 — Tally, finance and Growth Intelligence cluster (Claude)

- **Growth Intelligence page aligned to the 20 Nov GI brochure.** Removed the unverified customer quote ("Recovered ₹84 Lakhs… Rajesh Shah, Vardhman Tex-Fab"), "Live in 15 minutes", "Encrypted AES-256", "Recover funds 14 days faster", "₹80L+ cash unlocked", DSO before/after figures, iOS/Android and real-time claims. "Virtual CFO" replaced by "Chief Value Officer" (owner rule; facts sheet line 85). Title now "Growth Intelligence | AI Chief Value Officer for Tally Businesses". Hero states that screens show a fictional demonstration company.
- **Five new guides** in `app/guides/tally-finance.ts` (separate file to avoid edit collisions; appended to `guides` in `content.ts`): connect-tally-to-ai-mcp, chief-value-officer, cash-flow-forecast-from-tally, ai-in-accounting-for-tally-businesses, tally-weekly-owner-review.
- **New hub `/tally`** ("Tally, finance and AI: the owner's library") grouping all Tally/finance guides with a GI call to action; linked from /guides, the footer, the GI page and llms.txt.
- Organization `sameAs` adds Crunchbase and Clutch; GI `SoftwareApplication.sameAs` adds the G2 listing.
- Old virtual-cfo guide links to the CVO guide; its GI call to action uses CVO wording.

## 15 Nov 2026 — Guides section, IndexNow and a friendlier phone rule (Claude)

Built on Codex's `e788f84` (required phone field).

- **Guides** (`app/guides/`): new answer-first section by "the Bizgenix AI team", separate from the founder's articles in `/blog`. Each guide opens with a quoted short answer, ends with visible FAQs, and carries Article + FAQPage + BreadcrumbList JSON-LD with the organisation as author. Content rules are at the top of `app/guides/content.ts`.

| URL | Target searches (India, monthly, Serpstat) |
|---|---|
| `/guides/mis-report-in-tally` | mis report 246,000 (difficulty 11); tally mis report 170; tally reports 390 |
| `/guides/virtual-cfo` | virtual cfo 1,000; virtual cfo services 1,000; cfo services 3,600 |
| `/guides/whatsapp-automation-for-business` | whatsapp automation 3,600 (difficulty 13); whatsapp business api 18,100 |

- `/guides` index; footer link "Business Guides"; link from `/blog`; sitemap (53 URLs); `public/llms.txt` Guides section.
- **IndexNow**: key file `public/968123604ee7506344a131d50fd74277.txt` and `scripts/indexnow.mjs`. Run `node scripts/indexnow.mjs` after any deploy that adds or changes pages. It notifies Bing (the index behind ChatGPT search and Copilot), Yandex, Naver and Seznam.
- **Phone rule** (`lib/enquiries.mjs` `phoneNumber()`): a plain 10-digit Indian mobile, or one typed with a leading 0 or 91, is now accepted and saved as `+91…`. Other countries still need `+` and the country code. Letters and repeated-digit numbers are rejected. Before this, `9876543210` was refused with "enter a phone number with country code".
- **Team email**: subject now reads `Bizgenix website enquiry: <type> / <product> from <name> [reference]`; body adds an "Open WhatsApp chat" link built from the number.

## 3 — 14 Nov 2026 — Product, industry and local pages (after the Gemini review)

Source: two Gemini research documents reviewed against the live site. Adopted points only; the full adopted / rejected list is in `seo-audit-nov-2026/GEMINI-REVIEW.md`.

New pages

| URL | Target searches (India, monthly) | Content source |
|---|---|---|
| `/products/voice-ai` | voice bot 480; "voice ai" 33,100 is too broad to win yet | `app/products/content.ts` |
| `/products/bizchat` | whatsapp automation 3,600; whatsapp chatbot 4,400; whatsapp marketing software 1,900 | `app/products/content.ts` |
| `/products/scaleos` | task management software 1,300; workflow management software 1,000 | `app/products/content.ts` + ScaleOS case study |
| `/ai-consultant-ahmedabad` | software company in ahmedabad 2,900; local "AI consultant" searches have no recorded volume but drive the map result | existing consulting copy + office address |
| `/industries/textile` | erp for textile industry 170; textile erp software 140 | five published textile case studies |
| `/industries/real-estate-construction` | construction management software 1,900 | five published real-estate case studies |

Other changes

- Redirects: `/learning`, `/learning/*`, `/corporate-ai-training` → `/courses`; `/products/crm` → `/products/ai-crm`; `/products/whatsapp-automation` → `/products/bizchat`; `/ai-consulting-ahmedabad` → `/ai-consultant-ahmedabad`; `/industries` → `/#industries` (temporary).
- Organization JSON-LD (`app/seo.ts`): added `legalName`, `taxID` (GSTIN), `geo`, `hasMap`, second `alternateName`.
- `ServicePage`: optional `parent` (three-level breadcrumb) and `areaServedCity`.
- `/products`: "Full details" links from Voice AI, BizChat and ScaleOS sections. Home page: Textile and Real Estate industry cards link to the new industry pages.
- Footer, sitemap (49 URLs) and `public/llms.txt` updated.

Deliberately not done (see the review for reasons): `Disallow: /_next/` in robots; external subdomains and invented slugs in the sitemap; `sameAs` links to company-registry sites; a second phone number; CIN and founding date in schema (not yet confirmed); home-page FAQ schema without a visible FAQ.

## 2 — 14 Nov 2026 — commit `a1e5fb6` — Product pages

- New page `/products/ai-crm` (SoftwareApplication + FAQPage JSON-LD). Features from the CRM landing copy and demo narration; AI calling and WhatsApp stated as "where enabled".
- Growth Intelligence: title "Growth Intelligence | Business Analytics Software for Tally" and SoftwareApplication JSON-LD in its route layout.
- `/products`: text links from the CRM and GI sections to their full pages. Footer, sitemap (43 URLs), `llms.txt`.
- `ServicePage`: optional proof list, second card grid, secondary CTA, schema type.

## 1 — 14 Nov 2026 — commit `a397e14` — SEO foundation

- Redirects: `www` → apex; `/solutions`, `/services` → `/custom-solutions`; `/careers` → `/about`; `/ai-course-india`, `/ai-training`, `/corporate-training` → `/courses`.
- `app/seo.ts`: `pageMeta()` gives every page a canonical URL, `og:url`, `og:image` and Twitter card; Organization / ProfessionalService / Person / WebSite JSON-LD in the root layout. Default title and `lang="en-IN"`.
- `robots.ts` and `sitemap.ts` on the apex domain (42 URLs).
- Blog: 10 full articles at `/blog/[slug]` with Article JSON-LD; unknown slugs return 404.
- New pages `/ai-automation` and `/ai-consulting`.
- `info@bizgenix.com` → `info@bizgenix.ai` on contact and legal pages.
- `public/llms.txt`.

## Open items

- These commits are on the server but not yet in `praneshvaibhav/bizgenixai` (`origin/main` is `ddaa319`). Push from the server or apply the patch file in `seo-audit-nov-2026/bizgenix-ai-pack/` before the next deploy, or a `git reset --hard origin/main` will remove this work.
- No GA4 tag on bizgenix.ai yet.
- Growth Intelligence page: the "Rajesh Shah, Vardhman Tex-Fab" quote and the security claims need Umang's confirmation.
- `typescript.ignoreBuildErrors` is still on because of existing type errors in the Growth Intelligence page files.


## 14 November 2026 — enquiry conversion repair (Codex)
- Existing deployed build lacked NEXT_PUBLIC_FORMSPREE_FORM_ID. Added explicit email-draft fallback, preserving the existing configured Formspree path. No false sent confirmation.
- Separate custom, product demo, corporate training and individual learning categories; allowlisted URL intent/product preselection, contextual brief and product selector.
- Updated home, product, service and training CTAs to carry intent.
- Direct business WhatsApp/call alternatives; next steps no longer promise development before scope and commercials are agreed.
- Does not install analytics or claim enquiry delivery; mail drafts require the visitor to send them.

## 14 November 2026 — automatic enquiries, measurement and claim corrections
- Replaced mailto-only fallback with durable private enquiry queue, server validation, idempotent record creation and fixed-recipient SES delivery worker with retry/backoff.
- Added first-party conversion events and session campaign attribution; excludes labelled delivery tests from genuine leads.
- Rewrote two unsupported-result articles and synchronized newsletter metadata/covers; removed unsubstantiated product metrics/testimonials/guarantees and labelled calculator assumptions.
- Updated factual privacy wording for enquiry storage/email and first-party measurement.
- Added operations runbook, worker systemd units and queue tests. Upgraded Next.js to address the production dependency audit finding.
- Found and removed the GI demo form's simulated success flow (a timeout, with no delivery). Replaced it with the real GI enquiry route and wired previously undefined demo/CRM handlers. Sample-data preview is explicitly labelled.


## 22 November 2026 — audit handoff follow-through

All 18 case-study cards now render in the initial HTML without Load More. Filters/search remain. About timeline distinguishes the founder’s pre-company consulting/automation work from Bizgenix AI’s 2025 founding and links the founder profile. Shared product wording now reads “Built for global businesses”. Changed landing-page sitemap dates reflect the client date; individual case-study content dates are unchanged. Preserved removed root loader and recent Claude pages.

## 25 November 2026 — weekly buyer guidance
Adapted Claude Monday consulting draft into a company-team guide, removing unsubstantiated client outcomes and blanket timing/ownership promises. Added CRM demo acceptance and weekly lead-review FAQs. No GI-owned pages changed.

## 28 Nov 2026 (late) — orphan page linked, phone page weight halved (Claude)

Found while scoring the site against a 40-point check (workspace `playbook/COVERAGE-MAP.md`).

- `/industries/manufacturing` had no link from any page (crawl of all 129 sitemap pages). Now linked from the home industries card, the textile and real-estate industry pages, `/ai-agent-development` and the dealer-payments guide.
- `app/HeroAnimation.tsx`: each `<source>` carries `media` at the CSS breakpoint (760px), so a device fetches one hero video, not both. Home page on a phone: 2,502 KB → 1,206 KB (Lighthouse 13.6, mobile).
- `app/layout.tsx`: favicon is `/favicon-192.png` (22 KB). `/favicon.svg` was 703 KB (an embedded bitmap) and loaded on every page. The SVG file is left in place.
- Not changed: the one-time splash intro (`app/SplashIntro.tsx`, ~2.9 s). It is the largest element on the home page and the reason lab LCP is 3.7 s on a phone. Search Console (28 Nov): 32 mobile URLs "need improvement" for LCP, 0 good. Design decision for Umang.

## 28 Nov 2026 (night) — Microsoft Clarity added (Claude, on Umang's instruction)

- `app/Clarity.tsx` (new) loads Microsoft Clarity project `zkqdrvfjms` (owner info@bizgenix.ai) after the page is interactive, only on host `bizgenix.ai`. Rendered from `app/layout.tsx`.
- `/privacy-policy` section 7 names Clarity, what it records, that form entries are masked, and links the Microsoft Privacy Statement; "Last updated: 28 November 2026" added under the effective date.
- No cookie banner exists on the site. Clarity's own default sets no cookies for EEA, UK and Swiss visitors without a consent signal; other visitors get its first-party cookies, as disclosed.

## 28 Nov 2026 (late evening) — wording review of the evening block (Claude)

Review of `eda3aa1` (Gemini's block). Numbers were sound; these were corrected:

- `/playbooks/claude-prompt-shortcuts`: 24 literal backticks showed on the page (the builder did not convert inline code or italics). Fixed in workspace `scripts/build-playbooks.py`; one FAQ line that mentioned our own earlier notes removed.
- `/ai-automation` and the cost guide said we were "serving clients in" six countries. Reworded to "builds for businesses in", the framing already used on `/global`.
- AI-audit guide answer named two routines the body does not name; now given as examples.
- Em dashes in the new answers replaced with plain punctuation (house style).
- `public/llms.txt`: Company facts and People moved to the top; the Tally and Growth Intelligence section now follows Products.

## 30 Nov 2026 — Facts release from Grok Bot's copy-fix pack (Claude deploys)

Source: workspace branch `next-level-2026-11-29` (`FACTS.md` v1.1, `copy-fixes/`), built on Umang's answers of 29 Nov. Each item was checked against the source before applying.

- BZ01–BZ19: team "about 20" (was 24) in five places; Biz Bridge Consulting Group described as his former firm, now closed; the ICAI AICA faculty line removed; "Virtual CFO guidance" on the home page is now "Chief Value Officer guidance"; "owners and CAs" wording replaced; `llms.txt` updated.
- BZ20–BZ21: the two CA-firm guides removed, with permanent redirects (`/guides/ai-training-for-ca-accounting-firms` → `/corporate-ai-training`; `/guides/ai-audit-automation-for-ca-firms` → `/guides/ai-in-accounting-for-tally-businesses`). Every link to them removed, including one in `app/courses/page.tsx` (Codex's file; the link would have pointed at a redirect).
- BZ23: `/terms` said the company "provides architecture, planning, design, interior, consultation" (template text). Now states what we do. Company name corrected to "Bizgenix AI Solutions Pvt Ltd" on `/terms`, `/privacy-policy` and `/data-deletion`.
- Also: the Growth Intelligence page badge read "Tally & Virtual CFO"; now "Chief Value Officer for Tally". Footer links to `/ai-trainer-ahmedabad` (it had no link from the home page).
- Not changed, waiting on Umang (FACTS.md open question 6): the ICAI logo in the home page institutions strip and the "ICAI AICA" and "AI for Chartered Accountants" session labels on `/courses`; "Chartered accountants" in the `/courses` audience list (Codex's file).

## 30 Nov 2026 (second release) — free tool `/tools/five-leak-score` (Claude)

- New free scorecard built from edition 1 of Umang's LinkedIn newsletter "The 4 PM AI Owner" (29 Nov 2026): five leaks scored 0 to 2, total out of 10, the leak to fix first with links to the matching product or guide, his AI prompt, FAQ, WebApplication schema. Runs in the browser; nothing is sent.
- Linked from the footer, the founder page and the money-stuck calculator; added to the sitemap (130 URLs) and `llms.txt`.
- Reason for a second release in one day: the Wednesday edition of the newsletter can link to it.

## 30 Nov 2026 (third release) — every ICAI mention removed (Claude, on Umang's instruction)

Umang, 30 Nov: "Do not keep or put anything about ICAI right now because they have specifically said no to us."

- Home page institutions strip: the ICAI logo and name removed. Logo files deleted from `public/`.
- `/courses` gallery (Codex's file): the "AICA Level 1, Surat", "ICAI AICA, Gandhinagar" and "AI for Chartered Accountants, Jamnagar" cards removed; the three photos deleted from `public/corporate-training/`.
- After this release `grep -rni "icai\|aica" app public` returns nothing visible. Standing rule for every agent: no ICAI or AICA name, logo, photo label or credential on any Bizgenix or Umang property until he says otherwise.

## 30 Nov 2026 (release 4) — MIS cluster, national trainer page, title and address fixes

Why: Umang, 30 Nov: "MIS is getting good response and visibility, create more such content." `/guides/mis-report-in-tally` is the top page in Search Console's Generative AI report (117 of 405 impressions, 28 days) and has 318 search impressions at position 6.7.

- New `app/guides/mis.ts` (generated from markdown in the workspace, `scripts/build-mis-guides.py`): `monthly-mis-report-format`, `monthly-reports-in-tally`, `mis-report-for-manufacturing-company`, `types-of-mis-reports`, `dead-stock-inventory-ageing-in-tally`, `cash-conversion-cycle-from-tally`. TallyPrime paths checked against help.tallysolutions.com. Sample figures fictional and labelled.
- New free resource `/resources/monthly-mis-report-format-excel` with `public/downloads/monthly-mis-report-format-bizgenix.xlsx` (10 sheets, formulas, cached values). Resources now support `format: 'Excel'` and the kind "Free template".
- `/guides/mis-report-in-tally`: TallyPrime section, MIS full form FAQ, links to the cluster.
- `/tally`: new "MIS reports" group; two guides added to "Cash and working capital".
- New `/ai-trainer-india` (PLAN.md P01), linked from the footer, `/corporate-ai-training`, `/ai-trainer-ahmedabad` and the founder page. No client quotes yet.
- Guide page template: one "| Bizgenix AI" suffix only (eight guide titles had it twice).
- `/privacy-policy`, `/data-deletion`: "G-13, Silver Radiance-2, Science City Road".
- `llms.txt`: the eight new pages.

## 30 Nov 2026 (release 5) — footer regrouped

Umang, 30 Nov: the footer's single "Services" column (26 links) ran far down the page. `app/SiteFooter.tsx` now has four short groups (Services, Products, AI Training, Free Resources) beside the brand, contact and social columns. Every link from the old list is kept. Footer height at 1440 px went from about 900 px to about 500 px. On phones each group is a closed toggle, as before.

## 30 Nov 2026 (release 6) — "Bizgenix AI" everywhere; Wikidata links

- Umang, 30 Nov: "Whenever you use the Bizgenix word, use Bizgenix AI." 82 uses of the bare word replaced in visible text, titles, labels and `llms.txt` across 37 files (other owners' files included; wording only, no logic). "Bizgenix Voice AI" is now "Bizgenix AI Voice Agent"; "Bizgenix Chat AI" is "BizChat".
- `app/seo.ts`: Organization and founder `sameAs` now start with their Wikidata entries (Q142340076, Q142340104), created by Grok Bot from Umang's account on 30 Nov. `alternateName` no longer lists the bare word.

## 30 Nov 2026 (release 7) — Bing verification file

`public/BingSiteAuth.xml` added so the site is verified in the company Bing Webmaster Tools account. Do not remove it.

## 2 Dec 2026 — release 8: press coverage, 600+ at CMAI, 2,100+ trained (Umang's yes, 2 Dec)

- New `app/press.ts` (four CMAI trade-press reports of June 2026, the Dainik Jagran print report of 9 Sep 2026 on the Gurugram AI Summit, the Nirav Sanghvi quote) and an optional `press` section in `ServicePage`, shown on `/about/umang-ratani`, `/corporate-ai-training` and `/ai-trainer-india` (`#press`). Wording: "our founder and CEO"; the reports name him, not the company.
- Founder `Person` node in `app/seo.ts` now carries the five reports as `subjectOf` (NewsArticle). The two Wikidata `sameAs` links are removed: both items were deleted on Wikidata on 30 Nov and the links returned "not found".
- Counts (FACTS.md v1.6): CMAI Mumbai is 600+ apparel professionals (was 800+); "2,100+ people trained on AI physically in the last two years" replaces "2,000+ business owners trained on AI". Changed on the founder page, corporate training, AI trainer India, AI trainer Ahmedabad, Scale With AI and `llms.txt`.
- Gurugram AI Summit now dated 7 September 2026 (from the newspaper report).
- `SITE_UPDATED` → 2026-12-02.

# 3 December 2026 (Claude) — release 9: Google Analytics, titles for pages with views and few clicks, Codex's 2 Dec content

- **Google Analytics 4** (`app/Analytics.tsx`, in `app/layout.tsx`): property "Bizgenix AI website" 566975383, measurement ID `G-ZJG49D7D2Q`, same Analytics account as umangratani.com. Production host only. Advertising signals off; analytics cookie off by default for EEA, UK and Switzerland. `gaEvent()` helper: `generate_lead` on a saved enquiry (`ContactExperience.tsx`) and on a resource download (`DownloadForm.tsx`); the contact form's own events (`form_start`, `whatsapp_click`, `email_click`, `enquiry_error`) are mirrored. Disclosed in `/privacy-policy` section 7. Umang, 3 Dec: "connecting to Google Analytics… So do that."
- **Titles and descriptions from Search Console (28 days):** `/guides/chief-value-officer` (421 impressions, 2 clicks, position 7.3; the query "cvo meaning" also means Chief Vigilance Officer in India) → title "CVO Full Form and Meaning in Business: Chief Value Officer", a new section "CVO full form: which one do you mean?" and one more question. `/playbooks/ai-image-upscale-prompt-without-changing-face` (212 impressions, 2 clicks; people search "prompt to enhance image quality without changing face") → title and answer use those words (also changed in the workspace `scripts/build-playbooks.py`). `/guides/mis-report-in-tally` (373 impressions, 8 clicks; "mis full form in tally", "how to prepare mis report in tally prime") → title "MIS Report in Tally Prime: Full Form, Format and How to Prepare It".
- **Codex's branch `codex/dec02-owner-workflows` (b2c06ff) merged:** worked receivables example on `/guides/mis-report-in-tally`; handover test question and founder link on `/products/ai-crm` (link label changed to "Dr. CA").
- Sitemap `SITE_UPDATED` 2026-12-03.
