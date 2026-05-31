import { createContext, useContext, useMemo, useState } from "react";

const CommandContext = createContext(null);

export function CommandProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);

  const value = useMemo(
    () => ({
      isOpen,
      open: () => setIsOpen(true),
      close: () => setIsOpen(false),
      toggle: () => setIsOpen((current) => !current),
    }),
    [isOpen]
  );

  return <CommandContext.Provider value={value}>{children}</CommandContext.Provider>;
}

export function useCommand() {
  const context = useContext(CommandContext);

  if (!context) {
    throw new Error("useCommand must be used within a CommandProvider");
  }

  return context;
}
