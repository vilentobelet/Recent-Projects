// Public builds (GitHub Pages / downloadable HTML) alias the local-only case-study modules
// (RMT, bloBrew) to this stub, so their content never ships. HisLovers ships encrypted instead:
// see ./hislovers-locked.tsx and site/vite.pages.config.ts.
export function RmtCaseStudy(_props: { onClose?: () => void } = {}) {
  return null;
}

export function BloBrewCaseStudy() {
  return null;
}
