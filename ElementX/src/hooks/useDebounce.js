import { useState, useEffect } from "react";

// Custom hook: returns `value` only after it has stopped changing for `delay` ms.
// Used so searching doesn't re-filter on every single keystroke.
export function useDebounce(value, delay = 250) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id); // cleanup cancels the previous timer
  }, [value, delay]);
  return debounced;
}
