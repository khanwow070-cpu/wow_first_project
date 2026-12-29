import { GenericSection } from "./GenericSection";
import { jobsConfig } from "../modules/people";

export function Jobs() {
  return <GenericSection config={jobsConfig} />;
}
