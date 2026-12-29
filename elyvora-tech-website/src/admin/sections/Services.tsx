import { GenericSection } from "./GenericSection";
import { servicesConfig } from "../modules/content";

export function Services() {
  return <GenericSection config={servicesConfig} />;
}
