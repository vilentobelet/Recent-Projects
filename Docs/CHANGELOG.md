# Product Badge Board — Changelog

## 2026-12-03 — HisLovers onboarding screens stack on phones

- Category filters are slightly larger and span the full board width on desktop; switching a filter shows skeletons over the incoming cards; desktop Cards view keeps one card height across filters (descriptions clamp to five lines, full text on hover).
- Onboarding activation Before and After no longer squeeze the desktop screenshot and the phone into one 256px row below 640px. Desktop is a full-width 4:3 frame; the phone sits underneath at a normal width. From 640px they stay side by side.

## 2026-12-01 — Equal-height cards

- Cards view: cards in the same row now share one height, and the link row (with "Read case study" under it) sits at the bottom, so short cards no longer leave a gap beside taller ones. Applied to the board and the `project-ui` ProjectCard.
- Board cards share four subgrid rows (header, idea, link, case study) with their row neighbour, so link rows line up even when only one card has "Read case study".

## 2026-12-01 — HisLovers design system: Live in Figma

- Added a fourth "Live in Figma" tab to the Process design-system gallery: a poster of the Button documentation page that loads the real Figma file on click (desktop) or opens it in a new tab (phones). The Figma share password is copied on click and shown inline if copying is blocked; it ships only inside the encrypted case study.

## 2026-12-01 — HisLovers Solution pills alignment

- The 5.1–5.7 jump pills in the Solution chapter now align the number and label on one text baseline.

## 2026-12-01 — GitHub Pages deploy waits for its artifact

- Split the Pages workflow into a build job and a later deploy job. `deploy-pages` was starting in the same second as the upload and listing zero artifacts, so every re-run failed before the site updated.

## 2026-12-01 — RMT case study restructure

- Added chapter 05 "Before & after": a Before/After toggle comparing the legacy Project Planner with the final road workspace, plus four observation → response cards that each switch the frame to the final screen they describe.
- Replaced the 15-tab gallery with chapter 06 "Key flows": six flows ordered along the decision path (Assess, Inspect, Select, Configure, Track, Ask), with the remaining nine platform-foundation flows in a collapsed "More screens" panel.
- Removed the "Platform scope" chapter that restated company capabilities; moved the desktop-only note into Context and the local-only privacy note after Reflection.

## 2026-12-01 — Pages preview uses the public case-study path

- The GitHub Pages bundle no longer treats `127.0.0.1:4173` as a local case-study host. RoadManTech and bloBrew open the "Case study in progress" popup there, the same as on the live Pages site. `localhost:5173` still opens the local case studies.

## 2026-12-01 — Case study in progress popup; back-to-top timing

- On the live board (GitHub Pages and the Site), "Read case study" on RoadManTech - RMT and bloBrew opens a "Case study in progress" popup with Open Project and Close, instead of hiding the entry point. Localhost still opens the local case studies.
- HisLovers and bloBrew: the back-to-top control now appears as soon as the first section (opener card) is scrolled past.
- The HisLovers password screen now tells a wrong password apart from a loading failure or an insecure (non-https) connection.

## 2026-12-01 — HisLovers password-protected on Pages; mobile QA fixes

- GitHub Pages now shows HisLovers behind a password. "Read case study" opens a blurred screen with a password form; the right password decrypts and renders the case study in the browser. Wrong passwords are rejected; a correct one stays unlocked for the browser session.
- Encryption: `npm --prefix standalone run encrypt-case-studies` builds the case study as one bundle and writes only AES-256-GCM ciphertext (PBKDF2-SHA-256 key) to `site/locked-case-studies/hislovers/`; `npm --prefix standalone run build` copies it to `outputs/pages/locked/`. Ciphertext is stable between runs when content and password are unchanged.
- The public version hides the prototype buttons and the Other projects section. RMT and bloBrew stay off Pages.
- Case-study sources, assets, drafts and the password file are now gitignored; only the encrypted bundle is publishable. The old draft HisLovers text was removed from `product-board.tsx`.
- Mobile: converted 32 heavy screenshots to right-sized WebP (35 MB → 3 MB); visitors no longer see "soon" prototype buttons; the old-product clip starts right before the page loads; the repeated "The problem" block was removed from sections 5.1–5.7; the 50-coin costs moved into the Before ↔ After card; pause buttons and footer links are 44 px tap targets; back-to-top shows only while scrolling up or at the end.
- Seed data: fixed "bloBrew is a blockchain-based…" in `data/projects.json`.
- Local Pages preview no longer rebuilds in a loop on macOS (it ignores read-only file events).

## 2026-12-01 — bloBrew back-to-top control

- Added the same fixed circular back-to-top control used by the HisLovers case study, recolored with the bloBrew lime accent and respecting reduced-motion preferences.

## 2026-12-01 — bloBrew Brand Identity evidence

- Replaced the bloBrew Brand Identity placeholder with a real, accessible ten-page gallery covering the mission, mark, brand book, logo anatomy and variants, colors, typography, responsive navigation and print/bottle applications.
- Updated the bloBrew hero and project narrative to record the verified Brand Identity contribution while leaving the broader product role, timeline and impact unclaimed.
- Added the official palette tokens and optimized the supplied 4096×3072 exports for the local web case study.

## 2026-12-01 — Case studies local-only; RMT QA fixes

- Case studies (HisLovers, RoadManTech - RMT, bloBrew) now open only on a local development host (`localhost`, `127.0.0.1`, `::1`, `*.localhost`); elsewhere `?case=` is ignored and the "Read case study" entry points are hidden.
- The GitHub Pages / downloadable HTML build aliases `@/components/case-study/*` to `public-build-stub.tsx`, so case-study components and RMT content no longer ship in `outputs/pages/index.html` or `outputs/notion-product-badge.html`.
- Case-study deep links such as `?case=RoadManTech+-+RMT#rmt-challenge` now land on that chapter instead of the top.
- Reloading a case-study deep link now returns to that chapter (browser scroll restore is disabled only for `?case=…#chapter` entries), and closing a case study drops its chapter hash from the URL (`#admin=` hashes are kept).
- RMT: removed "supplied" from the legacy screenshot caption and the privacy note.
- RMT: removed author-facing draft copy (the "Evidence-first opening version" note, the "Evidence to add" chapter, "To be documented" placeholders and the "Local preview" footer label); Reflection is now chapter 06 with reader-facing copy. The legacy screenshot reserves its size to avoid layout shift.

## 2026-11-30 — RMT link from HisLovers

- Made the RoadManTech card under HisLovers → Other projects open the local RMT case study in the same tab instead of the external Figma file.

## 2026-11-30 — Featured filter by default

- Added a star-shaped Featured filter before `All` that shows only featured projects.
- Made Featured the default selection for a new session while preserving category choices within that session.

## 2026-11-30 — bloBrew case-study template

- Added a dedicated `?case=bloBrew` page with a HisLovers-inspired motion and layout system.
- Added an animated hero and a four-step auto-advancing Web3 product tour with accessible pause/manual controls and reduced-motion behavior.
- Added responsive placeholder chapters for context, challenge, product journey, design system and impact without inventing project evidence.
- Connected both the main bloBrew project card and the HisLovers “Other projects” bloBrew card to the new case study.

## 2026-11-30 — RMT final-product gallery

- Expanded the local-only RMT final-product gallery to 97 optimized screenshots across fifteen flows: Login, Forgot password, Road segment quickview, Pen tool · Map view, Preservation Treatment Edit, Road Creator, PCI Scores, Task Overview, AI Assistant, Notifications, Create Organization, User Manager + email invitation, Impersonation, Profile view, and 24 permission-aware navigation states.
- Presented the evidence in a compact thirteen-tab gallery with a large full-resolution link and thumbnail navigation instead of a long wall of images.
- Documented the intentional desktop-only scope for secured organization-managed workflows, SSO configuration and operational administration.
- Added an explicit redaction and security-review warning because the supplied screens include names, contact details, configuration values and invitation credentials.

## 2026-11-30 — RMT opening case study

- Added a dedicated responsive RoadManTech case study that opens from the RMT card on `localhost:5173`.
- Built the opening narrative around the supplied legacy Project Planner screenshot: product context, four interface observations, challenge, design direction, connected platform scope, and explicit evidence gaps.
- Kept unverified role, timeline, process, shipped UI and outcome claims out of the narrative until project artifacts are supplied.
- Rebuilt the production and standalone variants and passed desktop/390px visual QA.

## 2026-11-28 — HisLovers Problem: the original product on video

- The Problem chapter now shows the original desktop Explore page (staging recording from April 2023) playing in the MacBook mockup, with a note that the desktop-first layout adapted poorly to mobile. The recording was trimmed before the browser tab bar and a media notification appeared, and the address bar was cropped out.

## 2026-11-28 — HisLovers: Other projects instead of "in progress"

- The "Full case study in progress" block at the end of HisLovers was replaced by "Other projects": RoadManTech (RMT) and bloBrew cards with preview art, tag, and description from the board. On hover a "View project" pill follows the cursor (touch screens show a static label); clicking opens the product link from the board (copying its password first if one is stored).

## 2026-11-28 — HisLovers Reflection: constraints and learnings

- Reflection now shows three challenges (research without a full program, monetization without breaking trust, quality through delivery), each with what I did, plus two key learnings, a "what I'd do next" card, and a closing statement. Content uses only facts already in the case study.

## 2026-11-28 — HisLovers Impact rebuilt around the top wins

- Impact now leads with product growth (950 → 3,000+ MAU, +115% users) and the three decisions that moved the product most, each with its metric, before and after, and a link to its solution. The biggest win (+15 pp onboarding conversion) spans the full width with the shipped onboarding flow playing in the MacBook and iPhone mockups.

## 2026-11-28 — HisLovers in 7 chapters

- The case study now follows Context → Problem → Research → Process → Solution → Impact → Reflection instead of 11 flat sections. A new Problem chapter names four problems and links each to its solution; the feature sections became Solution 5.1–5.7 with a jump index; the design-system and QA section became Process.
- The headline metrics row under the product tour (duplicating the opener's Results) moved into the new Impact chapter. Contents and the section pill now list the 7 chapters.

## 2026-11-28 — HisLovers compact opener and key tasks

- The opener card is more compact (prototype buttons beside the logo, smaller statement and lists) and the product tour is tighter, so on a desktop screen the tour tabs and devices start in the first view.
- Section 01 "Context and ownership" now lists six key tasks (research, onboarding, monetization and consent, conversation and AI, design system and QA, beyond the app), the end-to-end ownership path, and the team.

## 2026-11-28 — HisLovers opener as a business card

- The case study opener now reads like a business card: one statement of what the product is and what I did, then "My role" and "Results" lists side by side (one column on mobile), with the prototype buttons below. The Role/Product side column was removed.

## 2026-11-27 — HisLovers prototype links in owner mode

- The owner can now set the desktop and mobile prototype link and password from the case study header (pencil next to the buttons). For visitors, a prototype button copies the password, then opens the prototype; without a link it shows "soon". Stored server-side through a new owner-only API.

## 2026-11-27 — HisLovers research gallery

- The Research section now shows how the work was done: tabs for the information architecture, competitor analysis, iteration rounds, and the cold email cycle. Each tab states what was studied, how, and why before the image.

## 2026-11-27 — HisLovers research quote with a character

- The research section's central job now reads as if a person is saying it: a HisLovers design-system character waves beside the quote, with large quote marks and the caption "The central job · synthesized from interviews".

## 2026-11-27 — HisLovers section pill and back-to-top fix

- A floating section pill at the top shows where you are in the case study (with reading progress) and opens a list of all sections on every screen size. Content keeps its full width.
- The back-to-top arrow is visible again; the page-open animation had been hiding it.

## 2026-11-27 — Case study header: Open Project

- When a case study is open, the header shows an Open Project button instead of the LinkedIn and portfolio badges. It opens the project's link the same way the card's Open button does, copying the password first. The category filter stays hidden until the case study is closed.
- Opening and closing a case study now fades the page in smoothly, and the close (✕) button is one clean button matching Open Project instead of an orange square inside a frame.

## 2026-11-27 — HisLovers prototype buttons

- The case study header now has Desktop prototype and Mobile prototype buttons under the description. They show "soon" until the Figma prototype links are added.

## 2026-11-27 — HisLovers proportional iPhone frame

- All iPhone frames in the case study now scale their corners and bezel with the phone size. On phones and in small thumbnails they no longer look over-rounded and keep the same shape as on desktop. The product tour also adds the missing notch on Explore and Chat.

## 2026-11-27 — HisLovers consent auto-play and back-to-top

- Private-content consent now steps through its three states automatically (about 4.5 s each) while on screen, with a progress line and a pause/play control. Picking a step takes manual control.
- A floating arrow button appears after the first screen and smoothly returns to the top of the case study.
- The hero glow now drifts slowly, and the hero tags add Web app, Mobile responsive, Design System, Ads, Email, and Dashboard.

## 2026-11-27 — HisLovers problem + decision everywhere

- Every feature section (03–10) now opens with the same box: the problem in one sentence, then the design decision. Onboarding activation uses the box too, and its Outcome shows only the result.

## 2026-11-27 — HisLovers design decision in every feature section

- Every feature section (03–10) now opens with its design decision in one sentence, right after the intro. Contextual paywall pairs it with the problem it solves. Monetization's decision moved from the end of the section to the top.

## 2026-11-27 — HisLovers onboarding outcome + decision

- Onboarding activation now has one block for result and rationale: +15 pp onboarding conversion, then the design decision in one sentence. The separate Design decision card and its four chips, which repeated the After checklist, are gone.

## 2026-11-27 — HisLovers onboarding facts as checklists

- The Before and After onboarding cards now list four key facts each instead of a paragraph, with ✕ for Before and ✓ for After (for example 7–10 min setup and 55–60% dropped off, versus 3–5 min setup and details completed later). The video story no longer repeats these points.

## 2026-11-27 — HisLovers onboarding story, clearer header

- Each step of the onboarding story now reads as a title, a path (for example Phone → Preferences → 1 photo → Email (optional) → Explore), and three key points. The badge and long paragraph are gone, and auto-play is a pause/play icon next to the tabs.

## 2026-11-27 — HisLovers onboarding story, step 3

- The onboarding story gained a third step, "Complete later". It shows Edit profile on desktop (photo crop, drag-to-reorder, interest tags, Preview) and the mobile photo gallery, the progressive completion that the new onboarding defers to.

## 2026-11-27 — HisLovers onboarding story

- The two video blocks in Onboarding activation are now one: a single laptop + phone that plays the new onboarding, then automatically moves to the first profile, with Stories-style progress bars. Picking a step takes manual control (with a "Resume auto-play" option). This halves the scroll length of the section.

## 2026-11-27 — HisLovers contextual paywall, simplified

- Contextual paywall now opens with the problem in one sentence, followed by three numbered decisions, each with one screen: cost shown at the moment of intent, buying without leaving the chat, and buying isn't spending. The profile-browsing videos moved to Onboarding activation, where they show the first value users reach right after onboarding.

## 2026-11-27 — HisLovers AI openers explainer

- AI-assisted messaging now explains the feature in three steps: shared interests → three optional openers → the user decides (tap to send for the standard 50-coin fee, or write your own). Clicking an opener or "write your own" highlights the same spot on the real phone screen. The desktop chat appears smaller as "Same openers on desktop". An animated three-heart HisLovers mark labelled "AI openers" floats above the phone and pulses when an opener is picked; it stays still for reduced-motion users.

## 2026-11-27 — HisLovers auto-refill flow

- Repeat purchase now reads as a flow: default off → explicit opt-in → auto-refill completed. A dashed arrow links the auto-refill checkbox across the first two screens, the confirmation toast is highlighted, and a short rule strip covers 0 coins, 1–49 coins, and recoverable payment failure. The separate tag row is gone: its points now sit on the screens they describe, and "Validated with 10 users" heads the flow.

## 2026-11-27 — HisLovers private-content consent stepper

- Section 06 now shows one phone with three steps beside it: price before commitment, purchase ≠ consent (purchase confirmation over a still-blurred photo), and deliberate reveal, with a "Second action" marker. Clicking a step or using the arrow keys crossfades the screen, so this section no longer looks like the three-phone row in section 07.

## 2026-11-27 — HisLovers screens in device frames

- Contextual paywall, private-content consent, repeat purchase, and AI-assisted messaging screens now sit in the same iPhone frame used elsewhere in the case study. The desktop AI chat sits in the MacBook frame, so no screenshot floats as a bare cutout on a dark card.

## 2026-11-27 — HisLovers Beyond the app and logo

- New section 10, "Beyond the app", with tabs for Landing page, Emails, Ads, and CRM dashboard (in an iPad frame). Reflection moved to 11, and the table of contents lists 11 sections. The HisLovers logo now opens the case study header. The Responsive design-system image no longer shows the stray purple block.

## 2026-11-27 — HisLovers profile videos and device showcase

- Contextual paywall opens with desktop and mobile videos of browsing a profile up to Send message, which is the moment of intent before the coin explanation. Both video blocks (03 and 05) play inside a Space Black MacBook Pro (the camera sits in the bezel, so nothing in the video is covered) with an iPhone 14 Pro Max in front of it, matching the case study's phone frames.

## 2026-11-27 — HisLovers onboarding videos

- Onboarding activation now shows the shipped flow in motion: desktop and mobile recordings sit side by side at equal height, autoplay muted while on screen, and have a play/pause button. Reduced-motion users see the poster until they press play.

## 2026-11-27 — HisLovers Premium before/after slider

- Monetization model now compares the original mixed offer and the focused Premium screen in one draggable before/after slider (mouse, touch, and keyboard). The coin purchase screen has its own card. All iPhone screenshots in the case study share one phone frame, without the extra painted notch and side buttons.

## 2026-11-27 — HisLovers onboarding copy for recruiters

- Section 03 now leads with the +15 pp outcome right after the intro. Before/After use comparable metrics (7 steps + 6-screen tour → 4 required steps). The 55–60% drop-off and 7–10 → 3–5 minute setup time are back in the copy, and the After flow shows email as optional.

## 2026-11-27 — HisLovers onboarding phone frames

- Onboarding Before/After mobile screenshots now sit in a dark phone frame with the screenshot's exact aspect ratio, so no light edges show. Desktop/Mobile labels moved above the images instead of covering the status bar.

## 2026-11-27 — Monetization comparison and iPhone mockups

- Reframed the HisLovers monetization evidence as a clear Before → After comparison and placed all three mobile screens in a consistent iPhone/Safari-style device frame.

## 2026-11-27 — Clearer onboarding Before/After

- Reframed onboarding as a Before → After sequence, paired desktop and mobile evidence in each state, and highlighted where first product value moved in the journey.

## 2026-11-27 — Compact HisLovers delivery path

- In section 09, the Design → Final approval path and the 450+ note are now one compact text block in the body column, so the Foundations / Components / Responsive tabs sit closer to the intro.

## 2026-11-27 — HisLovers design-system evidence

- Added foundations, component states, and responsive-pattern screens to a compact tabbed gallery in the local HisLovers case study. Each screen can be opened at full resolution.

## 2026-11-26 — HisLovers table of contents

- The HisLovers case study now opens with a Contents block listing all 10 sections. Clicking an item scrolls to that section.

## 2026-10-27 — Case study image galleries

- HisLovers Solution now has design-screen slots (onboarding, match preview, home, CRM). Impact has result slots (before, after, live). Drop PNG/JPG files into `site/public/case-studies/hislovers/` using the filenames on the placeholders.

## 2026-10-20 — Footer profile links

- The board footer now links to Behance, GitHub, and Dribbble.

## 2026-10-01 — Removed Case Study badge

- Dropped the CASE STUDY badge on HisLovers. The `Read case study →` action and Compact icon remain.

## 2026-09-30 — Case Study as a page

- HisLovers case study is a full board page instead of a modal: `?case=HisLovers`, title `HisLovers - Case Study.`, work dates under the headline, and an X control in the Cards/Compact capsule to return home.

## 2026-09-30 — Case Study button placement

- Cards: CASE STUDY stays a label; `Read case study →` is a centered full-width ghost action under a divider. Compact: a 36px book-icon slot sits left of every access pill so link rows stay aligned.

## 2026-09-30 — HisLovers Case Study popup

- Case Study sits beside the HisLovers title. The modal is 1180px wide (same as the board) over a blurred backdrop, with an 11-section case study (hero/outcome through reflection). Fieldnode no longer has this control.

## 2026-09-30 — Fieldnode Case Study popup

- The Fieldnode card has a Case Study button. Clicking it blurs the board and opens a dark popup with a short Problem / Approach / Outcome summary. Other cards are unchanged.

## 2026-09-29 — Cards fill left to right

- Cards view no longer masonry-packs into the shorter column. The third card in a two-column row (for example Samsung ADS under B2B) sits on the left of the next row.

## 2026-09-29 — Brand Identity titles on live board

- Live cards 9 and 10 now use `bloBrew - Brand Identity` and `Tom Yum - Brand Identity`. Web3 `bloBrew` is unchanged.

## 2026-09-29 — Owner mode on localhost:5173

- Opening `http://localhost:5173/#admin=` with the production token now checks and saves against the live Sites API, so Owner edits from Vinext update the same board as chatgpt.site. Non-ASCII tokens are rejected instead of throwing a `fetch` header error. Pasting `#admin=` into an already-open tab is applied on hashchange.

## 2026-09-29 — Brand Identity card titles

- In `data/projects.json`, renamed the Brand Identity cards to `bloBrew - Brand Identity` and `Tom Yum - Brand Identity`. The Web3 `bloBrew` card is unchanged.

## 2026-09-29 — Password as link-row actions (local Vinext)

- On localhost:5173, no card has a Copy button. Click the URL to copy the link. Figma/Prototype Open copies the password in the same click (`Password copied` toast). The key icon remains a manual fallback when a password exists. GitHub Pages is unchanged until this is confirmed.

## 2026-09-29 — Pages uses the Vinext React board

- GitHub Pages and local 4173 now compile `site/components/product-board.tsx` instead of a separate CSS clone, so Cards, Compact, lucide icons, and buttons match localhost:5173. Off-Vinext hosts call the live Sites API.

## 2026-09-29 — Standalone CSS matches Vinext card chrome

- Replaced layered standalone CSS with one Vinext-aligned sheet: 32px ghost Copy, 36px Open, 16/18px card padding, visible footer, 1180px wrap, two-column Cards from 768px. GitHub Pages will pick this up after the rebuilt `outputs/pages/index.html` is pushed.

## 2026-09-27 — Local Vinext mirrors live board data

- `localhost:5173` now loads products and the owner profile from the live Sites API (same source as GitHub Pages), and replaces leftover local fixture cards if the live API is unreachable.

## 2026-09-27 — Same Pages artifact locally and on GitHub

- Local `npm run dev` builds and serves `outputs/pages/index.html`, the same file GitHub Actions uploads to Pages. `localhost:5173` remains the Vinext Sites app with a separate local database.

## 2026-09-27 — Board favicon

- Replaced the board favicon with a peach four-point sparkle on a dark brown square, matching the provided mark.

## 2026-09-27 — Full live catalog in JSON

- Copied all 10 live board products into `data/projects.json` so Storybook, empty-database seed, and the standalone fallback match production.

## 2026-09-27 — Compact responsive layout

- Stopped compact rows from crushing titles and stretching Figma URLs: identity and actions sit in a two-column grid from 768px and stack on phones.
- Truncated visible links to host plus short path segments (Figma file keys omitted); the full URL remains in the tooltip. Copy stays off the compact row on small screens.

## 2026-09-27 — JSON card catalog

- Moved project card content into `data/projects.json`.
- Storybook, empty-database seeding, and the standalone board fallback now read that file instead of hardcoded card arrays.

## 2026-09-27 — Cursor skills and rules from source

- Added always-on and file-scoped Cursor rules from `Docs/` and the current `site/`, `standalone/`, and `project-ui` layout.
- Added an `align-board-surfaces` skill for shared visitor UI.
- Refreshed New Changes skill/rule validation paths and reset the Codex New Changes template to a generic prompt.

## 2026-09-27 — Cursor New Changes

- Moved the New Changes launcher into Cursor as `.cursor/skills/new-changes/` and `.cursor/rules/new-changes.mdc`.
- Removed the root `New Changes.webloc`.

## 2026-09-27 — Centralized Docs

- Moved product documentation into `Docs/` (`PROJECT_SPEC`, `STATUS`, `CHANGELOG`, `WORKFLOW`).
- Left `AGENTS.md` and `README.md` at the repository root so agents and GitHub still find them.

## 2026-09-27 — Card skeletons

- Replaced the solid loading blocks with card-shaped skeletons that mirror logo, title, idea, tags, and the link row in Cards and Compact views.

## 2026-09-27 — Project UI Storybook

- Added React Project components (`ProjectCard`, filters, link/password rows) in `project-ui/`.
- Added Storybook (Vite + React) and a workflow that builds it.

## 2026-09-27 — TypeScript Pages pipeline

- Moved the static board into `standalone/src/` TypeScript and CSS.
- GitHub Actions now installs Node, builds that source, and publishes the generated HTML.

## 2026-09-27 — GitHub Pages visual match

- Aligned the standalone GitHub Pages HTML with the live board typography, lucide-style icons, and button treatment.

## 2026-09-27 — GitHub Pages workflow

- Enabled Pages from the workflow, switched to Node 24 action majors, and pinned `ubuntu-24.04`.

## 2026-09-27 — Repository layout

- Moved the production app to `site/` and stopped treating it as a nested git repository.
- Added a root `.gitignore` so caches, build output, `.DS_Store`, and `archive/` stay out of git.
- Kept product docs, GitHub Actions, and the Notion HTML at the repository root.

## 2026-09-27 — GitHub Pages

- Added a GitHub Actions workflow that publishes the standalone board HTML to GitHub Pages.

## 2026-09-27 — Version 11

- Prevented the centered board container from resizing or shifting when category filtering removes the page scrollbar.
- Added a `My portfolio` badge linked to `vitaliydiduh.com` with the portfolio favicon.
- Matched the Cards/Compact selector height to the profile badges and aligned the header controls with the `Recent Projects.` headline.
- Updated the standalone Notion HTML to match.

## 2026-09-27 — Version 10

- Added favicons and `Site`, `Figma`, or `Prototype` badges to project links.
- Made the visible URL copy the full address, with truncation and a full-URL tooltip for long links.
- Removed the redundant `LINK` label from Cards view and placed password rows before project links.
- Made `Open` copy an available password before opening the resource, with toast confirmation.
- Placed the Cards/Compact selector beside the owner badge in the responsive header.
- Updated the standalone Notion HTML to match.

## 2026-09-25 — Version 9

- Added Cards and Compact view modes.
- Made Cards the default for a new browser session.
- Persisted view mode, category selection, and scroll position within the session.
- Added explicit Open actions, full URL tooltips, and transient `Copied ✓` feedback.
- Moved smaller industry tags beneath Product Idea.
- Reduced desktop category badge sizing and corrected the active orange state.
- Renamed the owner badge from `My LinkedIn` to `Vitaliy Diduh` while keeping the LinkedIn mark.
- Updated the standalone Notion HTML to match.

## 2026-09-24 — Versions 7–8

- Added Featured projects, Featured badges, and featured-first ordering.
- Added owner avatar and editable LinkedIn profile.
- Added dynamic category filters generated from industry tags.

## 2026-09-22 to 2026-09-24 — Versions 1–6

- Created the public Notion-embeddable project board.
- Added Owner mode with product creation, editing, and deletion.
- Added optional passwords with reveal and copy controls.
- Added responsive two-column desktop and one-column mobile layouts.
- Added multi-tag industries, card colors, and logo uploads.
- Added create-first insertion and drag-and-drop ordering.
- Added D1 synchronization, R2 uploads, and the downloadable standalone HTML.
