# Product Badge Board — Product Specification

## Purpose

Create a public, Notion-embeddable project access board that lets recruiters and other visitors quickly understand each product and open or copy its access details. Only the owner can create, edit, delete, feature, color, and reorder projects.

## Audience

- Primary viewer: recruiters and hiring managers reviewing Vitaliy Diduh's work.
- Owner: Vitaliy Diduh, who manages the board through Owner mode.
- Host surface: a public Sites URL embedded inside a public Notion page.

## Product data

Each project supports:

- Product name.
- Role and timeline, shown under the name. Defaults are Lead Product Designer and 2024–2025.
- Product idea/short description.
- Optional impact, shown only in Cards view under the idea as a quiet plate: a small orange trend icon and the outcome, wrapping onto the next line on a narrow card. Compact view does not show Impact.
- One or more industry/category tags, entered as comma-separated values.
- Optional Figma link and optional website link. The original link remains a fallback when those are empty.
- Optional password.
- Optional uploaded logo.
- Selectable card color: orange, blue, emerald, violet, rose, or cyan.
- Featured state.
- Manual sort position.

## Viewer experience

- All UI copy is English.
- Header title: `Recent Projects.`
- Browser tab uses a peach four-point sparkle on a dark brown square.
- Owner badge: avatar, `Vitaliy Diduh`, and LinkedIn `in` mark in the header action row.
- A matching `My portfolio` badge links to `https://vitaliydiduh.com/` and uses the portfolio site's favicon.
- The footer links to Behance (`https://www.behance.net/vilento_belet`), GitHub (`https://github.com/vilentobelet`), and Dribbble (`https://dribbble.com/Belet`).
- Categories are generated from all unique project tags and include `All`.
- Selecting a category shows only matching projects.
- Category pills are compact on desktop; the selected pill has a clean orange fill without glow.
- Cards view is the default for a new browser session.
- The owner badge, portfolio badge, and Cards/Compact toggle are equal-height controls aligned with the `Recent Projects.` headline on desktop.
- View mode, selected category, and scroll position persist within the browser session. In a new session, the star-shaped Featured filter before `All` is selected by default and shows only featured projects.
- Cards view uses two columns on desktop and one column on mobile. Cards fill left to right, then the next row (not masonry).
- Compact view uses a two-column row from 768px (identity | actions) and stacks on phones. Titles and the idea stay on one truncated line. Impact is not shown. Phones hide the tag row and use the same action row as Cards: one link button stretches across the card, and a case-study button shares the row equally with Figma or Website. Desktop compact keeps the labeled buttons and the tag row.
- Industry tags appear under the idea, after the Impact plate when one is set, and remain visually secondary.
- Featured projects appear before regular projects and display a Featured badge.
- Cards view actions sit on one row: an orange `Read case study` button when a case study exists, otherwise that slot is empty; `Case study soon` when the study is still unpublished off localhost; a Figma button and a Website button when those links exist. A password-gated public case study shows a lock on Read case study. The Figma button keeps a key that copies the stored password. Website opens in a new tab and does not copy a password.
- Password copy uses a toast only, so the row does not shift.
- Empty passwords render no key control.
- The HisLovers card uses a centered `Read case study →` action in Cards view and a reserved icon slot left of the access pill in Compact view. Opening it navigates to a case-study page (`?case=HisLovers`) with the title `HisLovers - Case Study.`, the period `Mar 2023 - Aug 2024 · 1 yr 6 mos`, and an X control that returns to the board.
- The HisLovers case study includes image galleries in Solution (design screens) and Impact (results). Files live in `site/public/case-studies/hislovers/`; missing files show labeled placeholders.
- The `RoadManTech - RMT` card also opens a local case study (`?case=RoadManTech+-+RMT`) inside the same board shell. The RMT card under HisLovers → Other projects opens this case study in the same tab instead of the external Figma file. It uses the supplied legacy Project Planner screenshot, verified public product context and an interactive final-product gallery with 97 screenshots across fifteen groups: Login, Forgot password, Road segment quickview, Pen tool · Map view, Preservation Treatment Edit, Road Creator, PCI Scores, Task Overview, AI Assistant, Notifications, Create Organization, User Manager + email invitation, Impersonation, Profile view, and 24 role-based navigation states. Each image opens at full resolution. RMT was intentionally scoped as desktop-only for secured organization-managed workflows, SSO configuration and operational administration. Supplied screens containing personal data, chat content, API/configuration values, passwords, reset URLs or invitation credentials must be redacted and security-reviewed before any public release. The owner role, timeline, process evidence and outcomes remain pending documentation. RMT assets live in `site/public/case-studies/rmt/`.
- The `bloBrew` card opens a dedicated local case study at `?case=bloBrew`. Its complete layout mirrors HisLovers: compact opener, four-screen product tour, seven-chapter Contents (Context, Problem, Research, Process, Solution, Impact, Reflection, like HisLovers and RMT; Brand identity and the Design System sit under Process, Product model, Product experience and Purchase flow under Solution, the promo landing page under Impact). The header period reads Apr 2022 - Jan 2023 · 9 mos, floating section switcher, shared section intro/divider rhythm, evidence galleries and reflection. The opener records the verified role (Product Designer), remote collaboration and team (2 Founders, Backend Developer, Frontend Developer, Email Marketer). The narrative explains the NFT-bottle model and its three post-purchase paths: resell, hold as an asset, or redeem the physical bottle with 7–14 day delivery. Real Figma exports document the desktop Homepage, Marketplace, Product and Collection views, the mobile Homepage, a component page from the dedicated bloBrew Design System, ten supplied Brand Identity pages, and process and flow evidence from the Figma file: inspiration board, site map, wireframes, and the product/offer, collection and three-step redeem screens (assets in `site/public/case-studies/blobrew-flow/`, cropped so no leftover bitStill template footer, contact address or wallet string appears). The hero shows the real bloBrew logo. No performance metrics are claimed without validated evidence. On GitHub Pages the same page opens behind the shared case-study password; the public artifact is the encrypted bundle in `site/locked-case-studies/blobrew/`. Localhost still opens it directly.

## Owner experience

- Owner mode is enabled by a valid admin token and is retained only in session storage.
- New projects are inserted first in the ordering.
- Project forms support all product fields, multiple tags, featured state, color, and logo upload.
- Edit and Delete actions appear at the top-right of cards.
- Drag-and-drop reordering works in Owner mode, including touch/pointer interaction.
- The owner can upload and edit the avatar and LinkedIn URL.
- Changes synchronize across devices through the hosted database and object storage.

## Design system

- Modern dark interface using black and charcoal surfaces with orange as the primary accent.
- Compact cards with content-driven height; avoid unnecessary empty space.
- While products load, the grid shows card-shaped skeletons that match Cards and Compact layouts.
- Switching a category filter briefly shows the same skeletons over the incoming cards. Desktop Cards view keeps one card height across filters; long descriptions clamp to five lines with the full text on hover.
- Rounded surfaces, subtle borders, minimal shadow, and strong accessible contrast.
- Responsive at phone and desktop widths inside a Notion embed.
- Filtering must not resize or horizontally shift the centered content container when the page becomes shorter than the viewport.

## Architecture

- Frontend/full-stack framework: React 19, Next-compatible Vinext, TypeScript, Tailwind CSS.
- Hosting: OpenAI Sites / Cloudflare Worker runtime.
- Static GitHub Pages mirror and local `npm run dev` both use `outputs/pages/index.html`, a Vite build of the same `site/components/product-board.tsx` UI as localhost:5173, talking to the hosted API. localhost:5173 also reads and writes that hosted API so Owner mode (`#admin=`) edits the live board.
- Repository layout: product docs in `Docs/`, card catalog in `data/projects.json`, Vinext app in `site/`, Pages SPA entry in `site/pages-spa/` (built by `standalone/scripts/build.mjs`), React Project components and Storybook in `project-ui/`, Cursor skills and rules in `.cursor/`.
- Cards are defined in `data/projects.json`, not in component source. An empty database is seeded from that file. Owner edits persist in D1.
- Database: D1 with Drizzle-managed migrations.
- Image storage: R2 binding `BUCKET`.
- Database binding: `DB`.
- Owner authorization: runtime secret `ADMIN_TOKEN`, supplied as `x-admin-token` for write requests.
- Public API reads: products and owner profile.
- Owner-only writes: product create/update/delete/reorder, profile update, and image upload.
- Downloadable standalone file: `outputs/notion-product-badge.html`, a byte copy of `outputs/pages/index.html`.

## API surface

- `GET /api/products`
- `POST /api/products`
- `PATCH /api/products/:id`
- `DELETE /api/products/:id`
- `POST /api/products/reorder`
- `GET /api/profile`
- `PUT /api/profile`
- `GET /api/case-studies/prototypes?case=HisLovers` (public: desktop and mobile prototype link + password)
- `PUT /api/case-studies/prototypes?case=HisLovers` (owner only, `x-admin-token`)
- `POST /api/logos`
- `GET /api/logos/:key`
- `GET /api/admin/check`

## Security boundary

The Site is public and viewers are intentionally able to reveal and copy project passwords. These values must therefore be treated as low-sensitivity demo/access credentials, not personal passwords, production secrets, API keys, or confidential customer credentials.

## Acceptance criteria

- Public visitors can filter, inspect, open, and copy project access data without entering Owner mode.
- Public visitors cannot call protected write endpoints successfully.
- Owner changes survive refresh and appear on another device.
- A card without a password has no password row.
- Featured ordering and manual ordering are stable after refresh.
- Cards and Compact views work on desktop and phone widths.
- Production build succeeds.
- Downloadable HTML has valid inline JavaScript and matches the production experience for shared behaviors.
