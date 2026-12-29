import { GenericSection } from "./GenericSection";
import { messagesConfig } from "../modules/inbox";

export function Messages() {
  return <GenericSection config={messagesConfig} />;
}
