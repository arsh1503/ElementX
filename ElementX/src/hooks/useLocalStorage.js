import { useState, useEffect } from "react";

// Custom hook: like useState, but the value is saved in the browser (localStorage as JSON)
// and restored on the next visit.
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw !== null ? JSON.parse(raw) : initialValue;
    } catch {
      return initialValue; // storage blocked or corrupted JSON
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch { /* storage full / blocked — ignore */ }
  }, [key, value]);

  return [value, setValue];
}
