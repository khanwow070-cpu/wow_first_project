import { GenericSection } from "./GenericSection";
import { applicationsConfig } from "../modules/inbox";

export function Applications() {
  return <GenericSection config={applicationsConfig} />;
}
