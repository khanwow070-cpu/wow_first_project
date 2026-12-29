import { GenericSection } from "./GenericSection";
import { teamConfig } from "../modules/people";

export function Team() {
  return <GenericSection config={teamConfig} />;
}
