// Entry for the encrypted RoadManTech bundle (see standalone/scripts/encrypt-case-studies.mjs).
import "./rmt-bundle.css";

import { RmtCaseStudy } from "@/components/case-study/rmt-case-study";

export function PublicRmt(props: { otherProjects?: readonly { name: string; idea: string }[] }) {
  return <RmtCaseStudy otherProjects={props.otherProjects} />;
}
