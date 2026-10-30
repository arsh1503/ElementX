import { createContext, useContext, useState, useCallback, useMemo } from "react";

// Global state #2: the list of up to 3 elements being compared.
// (The *selected* element now lives in the URL — see the /element/:symbol route.)
const ElementContext = createContext(null);

export function ElementProvider({ children }) {
  const [compare, setCompare] = useState([]);

  // useCallback keeps these functions stable between renders, so memoised
  // children (like ElementTile) don't re-render needlessly.
  const toggleCompare = useCallback((el) => {
    setCompare((c) => {
      if (c.find((x) => x.number === el.number)) return c.filter((x) => x.number !== el.number);
      if (c.length >= 3) return c;
      return [...c, el];
    });
  }, []);

  const removeCompare = useCallback((el) => setCompare((c) => c.filter((x) => x.number !== el.number)), []);

  const value = useMemo(() => ({ compare, toggleCompare, removeCompare }), [compare, toggleCompare, removeCompare]);

  return <ElementContext.Provider value={value}>{children}</ElementContext.Provider>;
}

export function useElements() {
  const ctx = useContext(ElementContext);
  if (!ctx) throw new Error("useElements must be used inside <ElementProvider>");
  return ctx;
}
