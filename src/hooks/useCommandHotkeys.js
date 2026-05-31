import { useEffect } from "react";
import { useCommand } from "../context/CommandContext";

export function useCommandHotkeys() {
  const { toggle, close, isOpen } = useCommand();

  useEffect(() => {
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
  }, [close, isOpen, toggle]);
}
