// Entry for the encrypted HisLovers bundle (see standalone/scripts/encrypt-case-studies.mjs).
// Renders the real case study in its public form: no prototype buttons, no Other projects.
import "./hislovers-bundle.css";

import { HisLoversCaseStudy } from "@/components/case-study/hislovers-case-study";

export function PublicHisLovers() {
  return <HisLoversCaseStudy publicView />;
}
