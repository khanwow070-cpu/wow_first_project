import { createContext, useContext, useState, type ReactNode } from "react";
import { QuoteModal } from "./QuoteModal";

const QuoteCtx = createContext<{ open: () => void; close: () => void; openWithService: (s: string) => void }>({
  open: () => {},
  close: () => {},
  openWithService: () => {},
});
export const useQuote = () => useContext(QuoteCtx);

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [presetService, setPresetService] = useState("");
  const open = () => { setPresetService(""); setIsOpen(true); };
  const close = () => setIsOpen(false);
  const openWithService = (s: string) => { setPresetService(s); setIsOpen(true); };
  return (
    <QuoteCtx.Provider value={{ open, close, openWithService }}>
      {children}
      <QuoteModal isOpen={isOpen} onClose={close} presetService={presetService} />
    </QuoteCtx.Provider>
  );
}
