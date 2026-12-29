import { GenericSection } from "./GenericSection";
import { blogConfig } from "../modules/content";

export function Blog() {
  return <GenericSection config={blogConfig} />;
}
