// Entry for the encrypted bloBrew bundle (see standalone/scripts/encrypt-case-studies.mjs).
import "./blobrew-bundle.css";

import { BloBrewCaseStudy } from "@/components/case-study/blobrew-case-study";

export function PublicBloBrew(props: { otherProjects?: readonly { name: string; idea: string }[] }) {
  return <BloBrewCaseStudy otherProjects={props.otherProjects} />;
}
