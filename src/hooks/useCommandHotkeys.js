import { useEffect } from "react";
import { useCommand } from "../context/CommandContext";

export function useCommandHotkeys(enabled = true) {
  const { toggle, close, isOpen } = useCommand();

  useEffect(() => {
    if (!enabled) {
      return undefined;
    }

    function onKeyDown(event) {
      const isModifier = event.metaKey || event.ctrlKey;

      if (isModifier && event.key.toLowerCase() === "k") {
        event.preventDefault();
        toggle();
        return;
      }

      if (event.key === "Escape" && isOpen) {
        event.preventDefault();
        close();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [close, enabled, isOpen, toggle]);
}
