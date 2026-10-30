import { useEffect } from "react";

// Custom hook: DOM manipulation — keeps the browser tab title in sync with the current page,
// and restores the previous title when the component goes away (e.g. a closed dialog).
export function useDocumentTitle(title) {
  useEffect(() => {
    const previous = document.title;
    document.title = title ? `${title} · ElementX` : "ElementX — Interactive Periodic Table";
    return () => { document.title = previous; };
  }, [title]);
}
