"use client";

import { createContext, useCallback, useContext, useState } from "react";
import { WaitlistDialog } from "./WaitlistDialog";

type WaitlistContextValue = {
  isOpen: boolean;
  open: () => void;
};

const WaitlistContext = createContext<WaitlistContextValue | null>(null);

export function WaitlistProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const open = useCallback(() => setIsOpen(true), []);

  return (
    <WaitlistContext.Provider value={{ isOpen, open }}>
      {children}
      <WaitlistDialog open={isOpen} onOpenChange={setIsOpen} />
    </WaitlistContext.Provider>
  );
}

export function useWaitlist() {
  const ctx = useContext(WaitlistContext);
  if (!ctx) throw new Error("useWaitlist must be used within WaitlistProvider");
  return ctx;
}
