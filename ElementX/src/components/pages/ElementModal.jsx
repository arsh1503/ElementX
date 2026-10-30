import { Navigate, useNavigate, useParams } from "react-router-dom";
import { useCallback } from "react";
import { useTheme } from "../../context/ThemeContext.jsx";
import { useElements } from "../../context/ElementContext.jsx";
import { useDocumentTitle } from "../../hooks/useDocumentTitle.js";
import { findBySymbol } from "../../data/elements.js";
import DetailPanel from "../common/DetailPanel.jsx";

// Nested + dynamic route: /element/:symbol is rendered inside <HomePage /> via <Outlet />.
export default function ElementModal() {
  const { T } = useTheme();
  const { symbol } = useParams(); // route param
  const navigate = useNavigate();
  const { compare, toggleCompare } = useElements();
  const el = findBySymbol(symbol);
  const close = useCallback(() => navigate("/"), [navigate]);

  useDocumentTitle(el ? `${el.name} (${el.symbol})` : "");

  // Unknown symbol (e.g. /element/xyz) -> send to the 404 page.
  if (!el) return <Navigate to="/not-found" replace />;

  return (
    <DetailPanel
      T={T}
      el={el}
      onClose={close}
      onCompareToggle={toggleCompare}
      inCompare={!!compare.find((c) => c.number === el.number)}
      compareFull={compare.length >= 3}
    />
  );
}
