# Product Badge Board — Changelog

## 2026-12-04 — Compact actions match Cards on phones

- On a phone, Compact uses the Cards action row. A lone Figma or Website button stretches across the card, and a case study sits beside Figma or Website as two equal buttons. The Figma password key stays on the Figma button. Desktop Compact is unchanged.

## 2026-12-04 — Owner-mode card lines ship on the public board

- Role, dates, and Impact entered for HisLovers, RoadManTech, bloBrew, Fieldnode, and Fieldnode Design System now travel with the GitHub Pages board, so a phone shows the same lines as Owner mode on the computer.

## 2026-12-04 — Impact wraps in Cards and stays out of Compact

- Cards view lets the Impact line wrap on a narrow screen. Compact view no longer shows Impact on desktop or on a phone.

## 2026-12-04 — Impact travels with the public board

- The live product API does not return Impact, so a phone never saw lines that existed only in the computer browser. The Fieldnode Design System outcome now ships in the public board and shows on every device.

## 2026-12-04 — Impact and a simpler Compact view on phones

- Compact view shows the same Impact plate as Cards. On phones the idea is one line, tags are hidden, and Figma, the password key, and Website are icon buttons next to the case-study action.

## 2026-12-04 — Impact callout on cards

- Impact sits under the idea in a quiet plate: a small orange trend icon and one line of text, with the full line on hover.

## 2026-12-04 — Cards show role, impact, and separate links

- Each card shows the role and dates under the name, and an Impact line when one is set. The actions are Read case study (or Case study soon), plus Figma and Website when those links exist. A locked public case study shows a lock on the button. The Figma password key stays on the Figma button.

## 2026-12-03 — bloBrew case study opens from GitHub Pages

- bloBrew on the public board opens its case study behind the same password gate as HisLovers, instead of the "Case study in progress" notice. The page is the encrypted bundle in `site/locked-case-studies/blobrew/`. Localhost still opens the case study directly.

## 2026-12-03 — HisLovers More recent work on GitHub Pages

- The password-protected HisLovers case study now ends with More recent work: RoadManTech and bloBrew, with the same covers, tags, and logos as the local page. Prototype buttons stay hidden. The encrypted bundle is rebuilt.

## 2026-12-03 — RMT password gate matches HisLovers

- The RoadManTech password screen uses the same lock, blurred page skeleton, and orange Unlock button as HisLovers.

## 2026-12-03 — RMT case study opens from GitHub Pages

- RoadManTech on the public board opens its case study behind the same password gate as HisLovers, instead of the "Case study in progress" notice. The page is the encrypted bundle in `site/locked-case-studies/rmt/`. bloBrew stays in progress. Localhost still opens the case study directly.

## 2026-12-03 — HisLovers: new bloBrew cover

- The bloBrew card under "Other projects" uses the new laptop + phone mockup on white; the live tag and animated logo stay above it. The encrypted bundle is rebuilt.

## 2026-12-03 — RMT: new bloBrew cover on its card
- The bloBrew card in "More recent work" uses the new laptop + phone mockup, framed like the HisLovers card; the animated wordmark and tag sit on its white top area.

## 2026-12-03 — RMT: matching tags on the "More recent work" cards
- Category filters are slightly larger and span the full board width on desktop; switching a filter shows skeletons over the incoming cards; desktop Cards view keeps one card height across filters (descriptions clamp to five lines, full text on hover).
- The bloBrew card now has the same tag shape and type as the HisLovers card ("Web3 - Web app"), drawn over the tag baked into its cover.

## 2026-12-03 — RMT: animated bloBrew logo on its card
- The bloBrew card in "More recent work" draws the wordmark from the bloBrew case study over the static one in the cover, with the same blur-in and lime shine every 5 s (off under reduced motion).

## 2026-12-03 — Animated bloBrew logo on the HisLovers cover

- The bloBrew card under "Other projects" shows the logo from the bloBrew case study (black on the white cover) with its fade-in and lime shine; off under reduced motion. The encrypted bundle is rebuilt.

## 2026-12-03 — RMT "More recent work" behaves like bloBrew's
- With a mouse the pointer turns into a "Read case study" pill that follows it; "Read case study" text shows only on touch devices; the HisLovers tag and logo scale and zoom with the cover; descriptions are clamped to two lines.

## 2026-12-03 — HisLovers "Other projects" covers work like bloBrew

- The cover tags are live HTML that scales with the cover, and the RMT cover uses the same art as the bloBrew case study with its spinning logo mark (still under reduced motion). The encrypted bundle is rebuilt.

## 2026-12-03 — bloBrew: clean RMT cover mark

- The spinning RMT mark on the cover is now a vector, removing the jagged ring edges.

## 2026-12-03 — bloBrew: spinning RMT cover mark

- The RMT mark on the Other projects cover rotates slowly, as in the RMT case study header; reduced motion stops it.

## 2026-12-03 — bloBrew: RMT cover logo

- The RMT cover in Other projects uses the logo artwork from the RMT case study, with a dark ring for the white background.

## 2026-12-03 — bloBrew: cover tags

- Both Other projects covers use the same rounded pill tag.

## 2026-12-03 — bloBrew: Other projects hover and cover tag

- Cards show a pointer-following "Read case study" pill on hover, as in HisLovers; the HisLovers cover tag matches the RMT one.

## 2026-12-03 — bloBrew: More recent work

- The bloBrew case study ends with an Other projects section linking to the RoadManTech (RMT) and HisLovers case studies.

## 2026-12-03 — RMT: "More recent work" at the bottom
- The RMT case study ends with an Other projects section like HisLovers has, showing HisLovers (owner's cover in `public/case-studies/rmt/other-hislovers.jpg`, with the label and logo overlaid) and bloBrew. Each card opens that case study; descriptions come from the board products. Local preview only.

## 2026-12-03 — bloBrew phone usability fixes

- Buy Now opens in Mobile mode on phones; Desktop mode keeps MetaMask windows and has a full-size link.
- The mobile-screens carousel supports swipe, the Brand identity cover no longer shows a dead Play button, and tour tabs fit 320px.

## 2026-12-03 — RMT keyboard fixes: Escape and arrow keys
- With "More screens" or the UI kit panel open, Escape now closes that panel (one per press) and returns focus to its toggle; the case study closes only when no panel is open.
- The Road Creator thumbnail strip and the gallery thumbnails are one Tab stop each, with Arrow/Home/End to move and select.

## 2026-12-03 — bloBrew: Escape closes only the section menu

- Escape on an open section menu no longer closes the whole bloBrew case study.

## 2026-12-03 — Escape closes only the HisLovers section menu

- With the section pill menu open, Escape now closes the menu and keeps the reading position. A second Escape closes the case study as before. The encrypted bundle is rebuilt.

## 2026-12-03 — Arrow keys in HisLovers tabs

- Arrow keys now select and focus the previous or next tab in Product Tour, Research, Design System, Onboarding and Growth, matching the private photo steps. Product Tour and Onboarding keep one Tab stop on the selected tab. The encrypted bundle is rebuilt.

## 2026-12-03 — RMT: compact team card on phones
- Below 640 px the Cross-functional team card uses smaller chips and spacing, with "Back-end" / "Front-end" as short labels. Tablet and desktop are unchanged.

## 2026-12-03 — RMT: shorter on phones
- Below 640 px only: the five stakeholder changes are compact rows that open on tap (the first starts open); Context shows three key tasks with "Show all", the team as chips and "How I owned it" in two columns; each Alternatives card keeps its title and status visible and opens its details on tap. Tablet and desktop are unchanged. At 375 px the case went from about 28 screens to 24.5.

## 2026-12-03 — bloBrew shorter on phones

- Below 640px: Reflection challenges collapse to tappable titles, the three purchase flows share one tabbed block, and the desktop screen gallery in 5.2 is hidden.

## 2026-12-03 — HisLovers onboarding screens stack on phones

- Onboarding activation Before and After no longer squeeze the desktop screenshot and the phone into one 256px row below 640px. Desktop is a full-width 4:3 frame; the phone sits underneath at a normal width. From 640px they stay side by side.

## 2026-12-03 — RMT Contents matches the HisLovers format on phones
- Contents now reads "Contents · 7 chapters" with a two-column grid of rounded number-plus-title buttons (at least 44 px tall) on phones, four columns from tablet up, keeping the RMT amber accent.

## 2026-12-03 — bloBrew product tour tabs on phones

- The four tour tabs sit in one row with progress bars below 640px, matching the HisLovers tour.

## 2026-12-03 — bloBrew hero tags

- Hero tags wrap onto new lines on phones instead of scrolling sideways.

## 2026-12-03 — RMT hero tags wrap on phones
- The hero tags wrap onto as many rows as needed instead of scrolling sideways; on desktop they still fit on one line.

## 2026-12-03 — bloBrew Design system on phones

- Section 4.2 shows dedicated 4:5 close-up crops below 640px so labels stay readable.

## 2026-12-03 — bloBrew offers table naming

- In the Filters / Table image of section 4.2, "My Grain #9–13" now reads "Dewar's #9–13" (image only; the Figma component is unchanged).

## 2026-12-03 — bloBrew Design system tabs show complexity

- Section 4.2 tabs are now Themes (Light / Dark), Inputs, Filters / Table and Product Cards, each cropped to the viewer's 2.27:1 shape so nothing is cut off.

## 2026-12-03 — bloBrew case study uses the Homepage colors

- Brand colors tags now list the six main Homepage colors under their Design System names (Primary, Secondary, Foreground, Text color, Background, Button color).
- Case study lime changed from #ECFF68 to the Design System Secondary #DFFD6B, with Arctic Lime 700 (#D1F446) on hover.

## 2026-12-03 — bloBrew crops and Brand identity link

- Design system tab images are now close-up crops instead of whole pages.
- Added an Open Brand identity button (Figma prototype) to section 4.1.

## 2026-12-03 — bloBrew Design system tabs

- Section 4.2 now has four tabs exported from the Design System file: Buttons, Product Cards / Articles · Desktop, Accessibility and Navigation (replacing Table of content, Product cards and Breadcrumb).

## 2026-12-03 — bloBrew Mission screen refresh

- Replaced the Brand identity Mission page with the current Figma export (bloBrew name in the statement, updated body typeface).

## 2026-12-03 — bloBrew Brand identity layout

- Page order and tab names follow the Figma deck: Overview, Table of contents, Mission, The brand, Logo anatomy, Logo variations, Colors, Typography, Website, Print.
- Page tabs moved to a left column with pages auto-flipping on the right (pause and manual selection); the large palette became compact color tags (local case study only).

## 2026-12-03 — bloBrew Product model redesign

- Section 5.1 is one compact block: animated NFT, bottle and ETH movement, three synced steps, an outcome summary and the selected path’s details, replacing the three tall cards (local case study only).

## 2026-12-03 — bloBrew full click-through QA

- All galleries (Research, Process, Design System, promo, product screens, Brand identity, tour and mobile carousel captions) now keep a constant height while switching tabs (local case study only).

## 2026-12-03 — bloBrew purchase flow blocks and bottle name

- Flow blocks keep a constant height while switching steps; Make an offer shows its screens whole, ending on the Offers table.
- Cart, collection, offer and redeemed screens now use the bottle name from the product page (including the Offers table, previously "My Grain") (local repaint; Figma unchanged).
- Purchase flow blocks keep the same width as the other blocks, show screens about 20% smaller, and are split into Buy Now, Make an offer and Redeem flows.

## 2026-12-03 — bloBrew purchase walkthrough

- The cart block now starts on the Product page and the Select Edition panel (desktop and mobile), then plays all eight steps to Congrats automatically, with click cues, a pause button and manual selection (local case study only).

## 2026-12-03 — bloBrew Product model animation

- Section 5.1 now animates where the NFT and the bottle go for Resell, Hold and Redeem, highlights the matching card, and offers pause and manual selection (local case study only).

## 2026-12-03 — bloBrew final QA

- Contents chapter buttons are at least 44px tall on phones; status note about the cart screens corrected.

## 2026-12-03 — Sharper "Other projects" covers in the HisLovers case study

- The RMT and bloBrew covers (`other-rmt.webp`, `other-blobrew.webp`, 2160×1564) now use the crisp MacBook/tablet and iPhone mockups at the same framing as before. The black badge is redrawn as text and the logos are sharpened from the old covers. The blurry 1080×782 JPEGs are kept in `site/.case-study-originals/`. The encrypted bundle is rebuilt.

## 2026-12-02 — bloBrew restructured into the seven-chapter format

- Reflection rewritten in the HisLovers shape: three challenges with "What I did", two takeaways, four next steps and a closing statement. First-person wording is drafted from the project's screens and needs Vitaliy's review.
- Purchase flow (5.3) sized to the viewport: the desktop cart screen narrows to follow the screen height (overlays scale with it), the mobile cart phone shrinks the same way, the cart caption is tighter, and the resell/redeem gallery screens are capped by viewport height.
- Design System (4.2) now fits the viewport: the preview height follows the screen (between 12rem and 30rem), and the Open Design System button moved from below the three cards to the gallery caption beside Open full size, so the tabs and the button are visible together.
- Carousel gains a Profile page (now ten): the Update profile sheet from the V3.0 Mobile adaptive frames, composed into a 430×932 phone viewport (status bar and Safari bar from the Product screen). The Figma frame had two typos, "Update profle" and "Firt name", which were repainted as "Update profile" and "First name". The three cart chips are shortened to Payment, Purchase and Congrats so all ten chips and the play button stay on one row. The mobile My profile frame in Figma shows collection cards under the Profile Info heading, so it was not used.
- Carousel phone shadow made smaller: `PhoneFrame` now takes an optional `shadow` class (default unchanged for the tour and the cart), and the carousel phones use `0 4px 10px -2px` at 30% instead of `0 10px 30px` at 45%, so the soft halo around the centre phone is much tighter.
- Carousel shadow fixed: `will-change: transform` on the phones promoted each one to its own layer and clipped the soft phone shadow to a rectangle, which showed as a pale box behind the centre phone. The hint is removed; the transform and opacity transitions are unchanged.
- Carousel: phones out of focus are now darkened with a black shade (42% on the nearest neighbours, 62% on the outer ones, 80% while waiting off to the side) instead of being made transparent, so they stay solid and nothing shows through them.
- Carousel jump fixed: phones beyond the visible ones were unmounted and mounted again, so they popped in and out, most visibly when paging past the last card. All nine phones now stay mounted; the ones outside the view wait to the side at opacity 0 and the ones hidden at small widths fade instead of vanishing, so every move, including the wrap from the last to the first page, is one slide.
- Carousel images: neighbours now load 260×564 JPEG thumbnails (`*-thumb.jpg`, 11–19 KB each, 154 KB for all nine versus 561 KB full-size), and only the centre phone layers the full 430×932 screen over its thumbnail, fading in once loaded. `decoding="async"` added; no blur is used because it is costly to animate.
- Responsive direction made more compact: phones 11rem wide (stage 25.5rem, was 31rem), one-line description, tighter padding, and the page chips shortened to their names so all nine plus the play button fit in one row on desktop. The card is about 646px tall instead of about 760px.
- Responsive direction carousel: the page chips now wrap into rows (no horizontal scroll), the carousel pages itself every 3.6 s while it is on screen (paused on hover, off under reduced motion, and stopped for good by any manual choice until the play button is pressed), and the Menu caption fits on one line.
- Wallet addresses: the `0x510…C164` string on the cart steps (desktop 1, 2, 3, 4 and mobile 1, 2, 3, 4, views and full-length versions) was replaced with one generated random demo value, `0xB9C…AFB7`, and the Metamask fragment on the My account image with a random one. The words were located by template matching and restamped at the same size.
- Responsive direction first became a strip accordion, which looked cut up; it is now a carousel (`MobileAccordion`) that keeps every phone whole: the active phone in the middle, neighbours smaller and dimmed beside it (two each side on wide screens, one on tablets, none on phones), wrap-around, arrows, keyboard and page chips. It shows nine mobile pages (Homepage, Menu, Search, Marketplace, Product, Collection, Cart payment, Cart purchase, Cart congrats), each an exact 430×932 viewport in the HisLovers phone frame. The hovered, focused or tapped strip opens to a full phone and the others stay slim (flex-grow 3 vs 1); arrow keys work, and on phones it becomes a swipeable row. The phone sits in a fixed-width wrapper so its percentage bezel does not follow the strip width.
- TxProgress alignment: the success banner now sits on the measured geometry of the original warning banner (icon at 489,688; text at x 523; subtitle at y 717 on the 1440px capture), the strip width matches the banner (860px), the current stage number is dark on the lime fill, and the overlays use Chakra Petch (Google Fonts, local preview only) like the screenshots.
- Cart process, step 5 (In progress, desktop): the static progress strip is replaced by a live `TxProgress` overlay that loops through the prototype's five stages (ETH transaction initiated, confirmed, funds transferred to previous owner, transferring NFT, NFT ownership confirmed) in about 14 seconds, with a lime fill, a spinner on the current stage and checks on finished ones. It is sized from the 1440px capture (em and cqw units), is hidden under reduced motion (the static strip stays) and is desktop only; the mobile step 5 is still a still image.
- TxProgress v2: each stage has its own duration (1.8 to 2.8 s), the bar fills with moving stripes and a glowing head, finished stages pop a lime check, and when the last stage completes the yellow warning banner crossfades into a green success banner ("The transaction is complete") before the loop restarts after about 3.6 s.
- Fixed a wrong redaction colour on the desktop In progress image (a yellow block where the leftover email line had been painted out).
- Cart process (desktop) now shows the MetaMask Chrome extension window over the top-right of the cart: Give permission on step 1 (Payment method), the permission and fee confirmation on step 3 (Select wallet) and the ETH transaction on step 4 (Purchase), exported from the Provide access frames on the Cart - Desktop page. The Figma windows read blockbar.com / BlockBar, so the exported images were repainted locally (Avenir Next stands in for MetaMask's font) to read blobrew.com, bloBrew and blobrew.eth, with the bloBrew mark in the site avatar; the Figma frames themselves still say BlockBar. The account and address strings in the windows (header account, the granted-to address and the calldata) were replaced with freshly generated random demo values, so no real wallet shows. The clip radius matches the window's own corners (about 8px native). Mobile steps do not show the extension. The windows are drawn at 80% of their native width (about 52% of the cart image width), anchored top-right.
- QA fixes: muted text raised from zinc-500/600 (about 3.6:1) to zinc-400 (about 7:1) in the bloBrew case study and in the shared board's case-study period line and footer; the black/50 and black/60 text on the light Responsive direction card raised to black/70 and black/75. Tour pause button, Desktop/Mobile toggle and tour tabs are now at least 44px tall.
- Product tour phone now shows below lg (centered under the desktop screen) instead of disappearing, and on lg it overlaps the desktop screen by about 68px instead of covering its right panel.
- Ten superseded dialog exports were deleted from `blobrew-flow/`.
- Product tour phone fixed: the original layout is kept (phone overlapping the bottom-right of the desktop screen, hidden below lg), but the phone now shows the matching mobile screen for each step (Homepage, Marketplace, Product, Collection) from the V3.0 Mobile adaptive frames, cropped to exact 430×932 viewports with the Safari bar flush at the bottom. It sits fully inside the stage.
- Dialog screens in Purchase flow (Make an offer, Age, Country, Shipping, Done) fixed: cropped tight to the dialog (no white margins, glow or empty dark area), shown on a dark stage at a readable width. In the Make an offer export, the Figma layout squeezed the global-offer description into a one-word-wide column, so that column was removed and the toggle kept; fix it in Figma if the description should appear.
- Product page screenshot re-exported at native 1440px (was a 775px downscale of a 7,615px frame) from the Release page and cropped to the part above "What is the Project?" (hero, Release Stats, story, tasting notes, price chart, NFT Activity), which also leaves out the partner logos and the bitStill footer.
- Design System block (4.2) now a full-width three-tab gallery: Table of content (system map), Product cards (nine card components, 39 variants with properties, states and usage) and Breadcrumb. The three summary cards sit below it.
- bloBrew now uses the same seven chapters as HisLovers and RMT: 01 Context, 02 Problem, 03 Research, 04 Process, 05 Solution, 06 Impact, 07 Reflection (Contents and the section pill show seven). Brand identity and the Design System moved under Process (4.1, 4.2); Product model, Product experience and Purchase flow are Solution 5.1–5.3; the promo landing page sits in Impact.
- Problem rewritten from the cart terms and flows: the token is not the bottle, one purchase with three futures, checkout is not instant; each card links to its answer, followed by four design goals. The tall homepage screenshot was removed.
- Research states plainly that the file holds no interviews or analytics: moodboard, inspiration board and three patterns taken from the references.
- Product model expanded: a buy → resell / hold / redeem diagram and three cards (the owner, where it lives, rules on screen, what changes), the rule that the NFT is the right to apply for redemption, and the 7–14 day promise.
- Impact records deliverables, the project period (Apr 2022 - Jan 2023 · 9 mos) and the promo landing tests; no metrics are claimed.
- iPhone mockups fixed: screens are exact 430×932 viewports with the Safari bar flush at the bottom (no sliver of content below it); cart mobile is static with an Open full screen link to the long version.
- Brand identity viewport reduced (about 370px high on desktop).
- The board header now shows Apr 2022 - Jan 2023 · 9 mos (the same format as RMT and HisLovers) instead of Case study in progress.

## 2026-12-02 — bloBrew gains Process and Purchase flow chapters

- Purchase flow now leads with the Cart process from the Figma Cart Desktop and Cart Mobile adaptive pages: six steps (payment method, Ethereum wallet, select wallet, purchase, in progress, congrats) with a Desktop/Mobile toggle; mobile screens scroll inside a phone frame. A leftover `contact@bitstill.com` line was painted out and the bitStill footer cropped away.
- Added a Promo landing page block (V1 and V2 from the BitStillery Landing Page Figma page), described as used to test social-media ad launches; no results are claimed, and partner logos and draft legal copy are cropped out.
- All three bloBrew iPhone mockups (tour, responsive direction, cart mobile) now use the HisLovers frame: 1560×3376 ratio, black bezel, proportional corners and the HisLovers notch drawn over screens captured without one.
- Product experience gallery gains a fifth tab, My account (Figma Profile - Wallet Connected, cropped above the community and bitStill footer blocks). The hero tour stays at four screens. On phones an odd last tab now spans the full row.
- Tab accessibility: all six bloBrew tablists (tour, Process, Product experience, Purchase flow, Cart process, Brand identity) support Left/Right/Up/Down/Home/End with wrapping and a single tab stop; the Open full size/screen/page links are 44px tall.
- Hero: removed the green Open project button, logo 35% smaller, with an entrance fade and a slow lime shine (off under reduced motion).
- Process now opens on a Moodboard tab: six of the 28 Figma reference screens (no people or press photos), with the three patterns they show.
- Added chapter 03 Process (28-reference moodboard, 23-page site map, 7 wireframe drafts, 7 design versions; tabbed Inspiration / Site map / Wireframes) and chapter 06 Purchase flow (resell, hold, redeem mapped to real screens: product, make an offer, collection, age, country, shipping, confirmation). The page is now nine chapters.
- Replaced the text wordmark in the hero with the real bloBrew logo (light variant exported from Figma).
- Exports were cropped to exclude leftover bitStill template footers, contact address and wallet string; the cart screens still carry bitStill branding and were not used.

## 2026-12-02 — bloBrew layout aligned with HisLovers

- Rebuilt the full bloBrew page around the HisLovers case-study composition: compact opener, four-screen Product Tour, seven-chapter Contents, floating section switcher, common intro/divider rhythm and reflection ending.
- Moved the large Homepage evidence out of the opener and into the tour/problem chapters, keeping the first viewport concise for recruiter scanning.
- Preserved bloBrew's lime identity, Figma product evidence, Brand Identity gallery and dedicated Design System chapter.

## 2026-12-02 — bloBrew rebuilt from verified product and Figma evidence

- Reframed the local bloBrew case study around the NFT-bottle product model, Product Designer role, remote team and the three post-purchase paths: resell, hold or redeem with 7–14 day delivery.
- Reworked the hero to match the compact HisLovers/RMT case-study language while preserving bloBrew's monochrome and electric-lime identity.
- Replaced product and Design System placeholders with local exports from the supplied Figma product and dedicated Design System files: desktop Homepage, Marketplace, Product, Collection, mobile Homepage and documented component states.
- Kept the ten-page Brand Identity gallery and avoided unverified outcome claims.

## 2026-12-02 — RMT: aligned Research photos; the legacy screenshot is always the original
- The two Research visuals use the same 16:9 box, so they are the same size and their captions line up. The legacy screenshot is the original full screenshot (browser window and all) and the drawn browser frame was removed.
- Everywhere the legacy Project Planner appears (Problem, Research, Before/After crops), it is the owner's original screenshot (`legacy-project-planner.jpg`, shown as the 1600 px copy). The Problem markers were re-placed on it. The cropped, name-masked copy made earlier was deleted.

## 2026-12-02 — RMT Research re-laid out
- The six research bullets now run across three columns, and the two visuals sit side by side underneath at about the same height (the old product in a browser tab, and the competitor call), each with its own caption. The chapter is about 30% shorter at 1280 px; on tablets the bullets use two columns and the visuals stack.

## 2026-12-02 — RMT Research: competitor analysis shot
- Research gains a "Competitor analysis" bullet and a full-width team-call screenshot of the competing map editor (`competitor-analysis.jpg`). The owner's version was cleaned further before use: the fourth participant's photo was replaced by a blank avatar, the macOS menu bar and the browser tab strip (internal tool titles) were removed, the browser profile avatar and a private business label on the map were hidden, and the bottom attribution bar with editor handles was cropped. No names, faces or internal tools remain.

## 2026-12-02 — RMT: production proof, merged Road Creator change, new Reflection
- Impact now opens with an "In production" panel: the redesigned product is live, with the roadman.tech customer cards (Cape Coral, Kitsap County, Impact of Reclamite) as evidence (`rmt-customers.jpg`); the hero Results line says it is in production and used by public organizations. Heading: "Live in production, shaped by feedback."
- The two overlapping feedback rows (Road Creator colors and how road segments open) are merged into one, so the list has five changes; it points to Solution · Road Creator for the walkthrough.
- Research notes that moodboards and working files belong to the client and are not shown.
- Reflection is rewritten: two short "what held" lessons and the owner's three "what I would do differently" (a small design system with UI kit, possibly built with Claude's help; examples and proof behind every decision; session recordings to see how organizations use the product). The facts strip and the repeated lessons were removed.
- Scope heading now counts its areas (eight, after the Dashboard area was added by another change).

## 2026-12-02 — RMT Road Creator: always visible, compact
- The collapsed "Deep dive · Road Creator" panel and its two galleries are replaced by one always-open featured card (06 in Solution) that follows the five problem → solution rows: Problem, Solution and the four color states on the left; on the right a single 16:10 viewer with an After (17 states) / Before (10 legacy states) switch and a one-line strip of small thumbnails (`public/case-studies/rmt/rc-thumbs/`, 240 px). It is about 620 px tall at 1280 px instead of two stacked panels. The old state-model block and separate gallery components were removed.

## 2026-12-02 — RMT Problem: no empty column
- The annotated legacy screenshot now spans the full width, with the four problems in a row of four cards under it (two columns on tablets, one on phones), instead of a short image beside a tall list. The chapter is about 1100 px tall at 1280 px.

## 2026-12-02 — RMT QA fixes: problem badges and UI kit facts
- The numbered problem badges use red-600 (white text now 4.77:1). The UI kit facts labels (Constraint / Decision / Coverage) tighten their letter-spacing on narrow screens so they no longer clip.

## 2026-12-02 — RMT Problem chapter made explicit
- Chapter 02 now reads "A powerful workspace that hid the next decision." The legacy Project Planner (cropped to the app) carries four numbered red markers, and a red-toned "Four problems" list beside it uses the same numbers. Below, "What the redesign had to do" lists the three goals as plain text. The Before→After challenge cards were dropped from this chapter because Solution now shows each problem with its fix.

## 2026-12-02 — RMT Solution rebuilt as problem → solution
- Solution now opens with "How each problem was solved": a Before/After summary line, then six static rows (Find the signal, Keep spatial context, Connect the workflow, Account settings, Organization details, Road Creator). Each row states the Problem, the Solution and shows the old screen next to the redesigned one. The click-through Before/After frame and observation cards were removed. Below come the five product flows (with More screens), the collapsed Road Creator deep dive and the Scope chips.

## 2026-12-02 — RMT Process simplified for scanning
- Process now reads: heading ("Four principles, turned into four decisions") → one compact numbered strip of the four design principles → the four key decisions (one short sentence each, with their screens) → the alternatives panel → the UI kit as a collapsed panel (the gallery opens on demand, its text cut to one paragraph). The chapter is roughly 45% shorter at 1280 px.

## 2026-12-02 — RMT Research: bullets plus the old product in a browser tab
- Research now has two columns: on the left "Research carried out" as five bullets (legacy audit, moodboards, stakeholders, design testing, limits mapped); on the right the legacy Project Planner inside a browser-tab frame (tab "RMT · Project Planner", address bar, caption). The framed image is `legacy-project-planner-app.jpg` (2400 px wide): the screenshot cropped to the app, with the user name masked. The original uncropped screenshot stays as it was for the Problem chapter.

## 2026-12-02 — RMT: Challenge and Research made visual
- Problem → The challenge: each of the three cards now opens with a Before → After pair (a region of the legacy planner next to the matching redesigned screen; Connect the workflow ends in two linked screens, Treatment details and Task Overview).
- Research: the Legacy audit card carries a small legacy Project Planner screenshot on its right, opening the full-size image.

## 2026-12-02 — RMT: alternatives panel made prominent
- "What was considered, and what was set aside" is now a framed panel with a lead line. Each of the four options is a card with a status chip (Replaced, Dropped, Worked through, Not approved) and three rows: Considered, Instead, Why. All facts are the owner's.

## 2026-12-02 — RMT: Impersonation and Forgot password cut to key states
- Impersonation now shows 4 of its 10 designed screens (entry, user picker, active session, end confirmation) and Forgot password 4 of 8 (request, email, new password, complete). Both keep `total` so tab labels and the Scope counts still say 10 and 8 (113 overall).

## 2026-12-02 — RMT: role-based navigation as one image
- The 24 near-identical sidebar slides in More screens are replaced by one composite (`final/navigation-states.jpg`) showing the four states that differ most: Compact, Expanded, Roads open, WOM open. The group keeps `total: 24`, so counts still say 24 screens (113 overall); the thumbnail strip is hidden for single-image groups. The 24 source PNGs stay in `final/` and in the Key decisions detail.

## 2026-12-02 — RMT: Road Creator in Impact; Before & after gets a matching Before for every card
- Impact now lists six changes; the first is Road Creator (four color states and the dashed direction overlay), with its screen. Hero "Results" and Reflection follow the new count.
- In Solution, each of the first four observation cards now has its own Before: the legacy Project Planner shown as the full view, the stats column, the map side or the treatment table (a zoomed region of the one legacy screenshot), instead of the same full screenshot every time. Cards now share one pattern: Before and After buttons.

## 2026-12-02 — RMT galleries: one viewport box for every flow
- The big image box in Key flows and More screens is now a fixed 16:10 frame for every flow (it was sized by each screenshot). Square and tall screens, such as Task Overview, sit inside it with the blurred-copy fill, so the thumbnail strip stays at the same place under the box and every screen can be picked without scrolling away.

## 2026-12-02 — RMT: logo in the live-website card; Task Overview screens fit their boxes
- The Context "Live website" card now carries the RMT mark and wordmark so the brand is clear.
- The six Task Overview screens are cropped to remove the black strip under the app (2391×2400 → 2391×2339) and their thumbnails and the mid-size copy were regenerated. The Key flows image box now fills any letterbox with a blurred copy of the same screen, so tall or square screens no longer sit in a bare black frame.

## 2026-12-02 — RMT Solution shortened
- Solution now runs Key flows → Before & after → Scope. Road Creator's state model and its two galleries sit in one collapsed "Deep dive · Road Creator" panel (the redesigned gallery opens inside it). Scope is a row of area chips with screen counts and a total (113 screens, 15 flows) instead of seven image cards. With every panel closed the chapter is roughly half as tall.

## 2026-12-02 — RMT QA fixes: legacy screenshot, tab keyboard, tap targets
- The legacy Project Planner screenshots stay as the original full screenshots (an earlier crop was reverted at the owner's request).
- Tabs in the product tour and the Key flows / More screens galleries follow the tab pattern: one Tab stop, Arrow/Home/End move and select, tabs carry `aria-controls` and the gallery body is a labelled `tabpanel`. Gallery tabs are at least 40px tall.

## 2026-12-02 — RMT hero: My role + Results
- The hero strip now shows My role and Results (screens and flows counted from the data, the UI kit and the five stakeholder-feedback changes) instead of Starting point / Case-study focus. No metrics are claimed because there was no analytics.

## 2026-12-02 — RMT hero keeps "My role"
- The hero strip is now Starting point / Case-study focus / My role (one sentence on what the designer did); the separate role/timeline/team strip stays removed.

## 2026-12-02 — RMT hero: role/timeline/team strip removed
- The hero no longer repeats My role / Timeline / Team; the timeline lives in the header line and the role and team in Context.

## 2026-12-02 — RMT header shows the timeline
- The line under the RMT case-study title now reads "Jun 2025 - Nov 2025 · 5 mos" (same format as HisLovers) instead of "Case study in progress".

## 2026-12-02 — RMT Context: what I did
- Context now explains the owner's part in three blocks under the intro: My key tasks (six tasks from research to production check), Cross-functional team (ten colleagues by role plus the designer, eleven people) and How I owned it (Research, Design, Review, Production). All facts come from the owner.

## 2026-12-02 — RMT Solution: Road Creator galleries start collapsed
- The redesigned Road Creator state gallery now starts collapsed like the legacy one and the platform-foundations panel, so the Solution chapter reads faster.

## 2026-12-02 — RMT restructured into 7 chapters like HisLovers
- Chapters are now Context, Problem, Research, Process, Solution, Impact, Reflection (was ten). Blocks moved, not rewritten: Problem holds the legacy screenshot, observations and the challenge; Research is new and short (legacy audit, moodboards, stakeholders, limits); Process holds design direction, the UI kit, key decisions and alternatives; Solution holds Before & after, Road Creator states, Scope and Key flows; Impact holds the stakeholder-feedback changes and how the design was tested. Old chapter hashes no longer resolve.

## 2026-12-02 — RMT Validation: stakeholder changes lead
- Chapter 09 now opens with one amber-framed panel, "What I did after stakeholder feedback": five numbered rows (number, change, screen). Below it a single quiet "How the design was tested" panel holds the facts (no analytics, three stakeholders, organizations on request) and the how-to-read note. The "What I would measure next" list was dropped because Reflection already covers it.

## 2026-12-02 — RMT: thumbnails match their screens; contrast; Task Overview intro slide removed
- Regenerated three stale Preservation Treatment thumbnails (they still showed the old light theme while the full screens are dark) and six transparent sidebar thumbnails (they were flattened onto white). All 98 thumbnails now match their full images.
- Removed the "Task Overview introduction" title slide; Task Overview has 6 screens, the Scope count is 113 screens in 15 flows.
- Raised text contrast in the RMT case study and section pill: secondary zinc-500/600 text is now zinc-400 (about 6:1 on the card background).

## 2026-12-02 — RMT Reflection expanded; galleries reveal their preview
- Reflection now has a role/timeline/scope facts strip, four lessons drawn from the case (reading order, constraints as inputs, feedback that changed structure, explicit risky moments) and three "where I would take it next" items. The lessons restate facts the owner supplied; the next steps are suggestions to review.
- Key flows, both Road Creator galleries and the UI kit scroll their preview into view after a selection when it is off screen.

## 2026-12-02 — RMT Before & after: picking a card shows the frame
- Choosing a Before/After/Show button on an observation card scrolls the comparison frame into view (smooth, instant under reduced motion) when it is not fully on screen.

## 2026-12-02 — RMT UI kit sheet selector
- The UI kit sheet tabs moved from the bottom of the side column to a row above the sheet (one scrollable line on narrow screens, wrapping on wide ones, 40px tall), so the selector and the preview stay on screen together on small displays.

## 2026-12-02 — RMT scope count includes Road Creator states
- The Scope chapter now counts the 17 redesigned Road Creator states: Road condition & maps shows 31 screens and the summary card shows 114 screens in 15 flows.

## 2026-12-02 — RMT QA fixes
- Minimum text size raised to about 11px in the RMT case study and section pill; Before/After/Show toggles are at least 40px tall; the page meta description is specific to the open RMT case study and returns to the board default on close.

## 2026-12-02 — Button font sizes respect Tailwind utilities
- `button, input, textarea { font: inherit }` moved into `@layer base` in `site/app/globals.css`, so text-size utilities on buttons now apply (they were overridden to 16px). Fixes the RMT UI-kit and Road Creator state buttons.

## 2026-12-02 — RMT: project facts, alternatives and stakeholder changes (local-only)
- Hero shows My role, Timeline (June–November 2025) and Team; Key decisions adds "Alternatives and limits" (UI kit instead of a design system, no login video, condition colours, AI limited to in-product data); Validation now leads with five changes made after stakeholder feedback, with screens. Facts supplied by the owner; no metrics claimed.

## 2026-12-02 — RMT: Scope, Key decisions, Validation and a rotating logo mark

- Added chapter 06 "Scope" (seven product areas with screen counts, plus a 97-screens summary), chapter 07 "Key decisions" (four decisions shown on the real screens) and chapter 09 "Validation" (no analytics, stakeholder testing with three people, organization testing without the designer's access). The case study now has 10 chapters; the section pill and Contents list all of them.
- The hero logo mark now turns slowly and endlessly (24 s per turn); the "RMT" wordmark stays still. The animation is disabled under reduced motion.

## 2026-12-02 — HisLovers logo hearts animate

- The three hearts in the HisLovers case-study logo now beat in a gentle, staggered, infinite loop; the wordmark stays still. The animation lives in the logo SVG and is disabled for visitors who prefer reduced motion. The SVG has an 8-unit safe margin (offset in the layout) so the hearts are never clipped at their peak.

## 2026-12-01 — RMT hero: logo, one-line tags

- Added the RMT logo at the top of the hero card (same position as the HisLovers logo), using a transparent cut-out from the final login screen.
- Put the hero tags on one line (horizontal scroll on narrow screens) and removed the "RoadManTech · RMT" eyebrow above the headline.
- Matched the HisLovers hero: the headline and intro became one statement at the HisLovers opener size, the Live website button moved to the logo row, and the Starting point / Case-study focus side cards became a two-column strip under a divider.

## 2026-12-01 — RMT: no repeated screens, lighter page, floating controls

- Unified the RMT decision path to five steps in both the hero tour and Key flows (Inspect now combines segment quickview and pen-tool map selection), and gave the tour, Before & after and Key flows different screens so nothing repeats on first view.
- Cut the initial image download from ~6.3 MB to ~0.7 MB: the tour mounts only the current and next screens, gallery images lazy-load, thumbnails use 400px JPEGs, and the legacy screenshot uses a 1600px JPEG (full-size JPEG on click) instead of the 3.8 MB PNG.
- Added bottom-right floating Close case study and Back to top buttons after the first screen of scrolling.

## 2026-12-01 — RMT product tour and section navigation

- Added an auto-advancing product tour under the RMT hero: five final screens (Assess, Inspect, Treat, Track, Ask) crossfading in a laptop frame, with progress bars, pause/play and reduced-motion support, matching the HisLovers tour.
- Added the HisLovers-style floating section pill (current chapter, n/7, reading progress, chapter menu) and smooth scrolling from the pill and the Contents links; chapters receive focus and the URL hash follows the chapter.
- Extracted the shared tour timing, laptop frame, smooth scroll and section pill into `site/components/case-study/case-study-shell.tsx`.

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
- Added a "Live website · roadman.tech" button to the RMT hero and relabelled the Context card as "Live website" (both open https://www.roadman.tech/ in a new tab).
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
