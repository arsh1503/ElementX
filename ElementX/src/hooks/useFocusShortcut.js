import { useEffect } from "react";

// Custom hook: pressing a key (default "/") focuses the element held in `ref`,
// unless the user is already typing in a field.
export function useFocusShortcut(ref, key = "/") {
  useEffect(() => {
    const onKey = (e) => {
      const tag = document.activeElement?.tagName;
      if (e.key === key && tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT") {
        e.preventDefault();
        ref.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [ref, key]);
}
