// Entry for the encrypted HisLovers bundle (see standalone/scripts/encrypt-case-studies.mjs).
// Renders the real case study in its public form: no prototype buttons. More recent work stays.
import "./hislovers-bundle.css";

import { HisLoversCaseStudy, type OtherProject } from "@/components/case-study/hislovers-case-study";

export function PublicHisLovers(props: { otherProjects?: readonly OtherProject[] }) {
  return <HisLoversCaseStudy publicView otherProjects={props.otherProjects} />;
}
