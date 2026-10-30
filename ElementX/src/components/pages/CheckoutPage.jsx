import { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { selectCartItems, selectCartTotal, clearCart } from "../../store/cartSlice.js";
import { useTheme } from "../../context/ThemeContext.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { useDocumentTitle } from "../../hooks/useDocumentTitle.js";
import GlassCard from "../common/GlassCard.jsx";

const fmt = (n) => `₹${n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

// Protected page: only reachable when signed in (see ProtectedRoute).
export default function CheckoutPage() {
  const { T } = useTheme();
  useDocumentTitle("Checkout");
  const dispatch = useDispatch();
  const { user, logout } = useAuth();
  const items = useSelector(selectCartItems);
  const subtotal = useSelector(selectCartTotal);
  const total = subtotal * 1.18; // includes 18% GST
  const [orderId, setOrderId] = useState(null);

  const placeOrder = () => {
    setOrderId(`EX-${Date.now().toString(36).toUpperCase()}`);
    dispatch(clearCart());
  };

  return (
    <section className="max-w-xl mx-auto px-5 sm:px-8 py-14">
      <p style={{ color: T.accent, fontFamily: "'JetBrains Mono',monospace" }} className="text-xs tracking-widest uppercase mb-2">almost there</p>
      <h1 style={{ color: T.textHi, fontFamily: "'Space Grotesk',sans-serif" }} className="text-3xl font-semibold mb-2">Checkout</h1>
      <p style={{ color: T.textMid }} className="text-sm mb-8">
        Signed in as {user.email} ·{" "}
        <button onClick={logout} style={{ color: T.accent }} className="text-sm underline">Sign out</button>
      </p>

      {orderId ? (
        <GlassCard T={T} className="rounded-2xl p-8 text-center">
          <p style={{ color: T.textHi }} className="font-semibold">Order placed — thank you!</p>
          <p style={{ color: T.textMid, fontFamily: "'JetBrains Mono',monospace" }} className="text-sm mt-2 mb-5">Reference: {orderId}</p>
          <p style={{ color: T.textLow }} className="text-xs mb-5">Demo only — no payment was taken.</p>
          <Link to="/compounds" style={{ background: T.accent, color: T.bg }} className="inline-flex rounded-xl px-5 py-2.5 text-sm font-medium">Keep browsing</Link>
        </GlassCard>
      ) : items.length === 0 ? (
        <GlassCard T={T} className="rounded-2xl p-8 text-center">
          <p style={{ color: T.textMid }} className="text-sm mb-4">Your cart is empty.</p>
          <Link to="/compounds" style={{ background: T.accent, color: T.bg }} className="inline-flex rounded-xl px-5 py-2.5 text-sm font-medium">Browse compounds</Link>
        </GlassCard>
      ) : (
        <GlassCard T={T} className="rounded-2xl p-6">
          {items.map((i) => (
            <div key={i.id} className="flex justify-between mb-2">
              <span style={{ color: T.textMid }} className="text-sm">{i.name} × {i.qty}</span>
              <span style={{ color: T.textHi, fontFamily: "'JetBrains Mono',monospace" }} className="text-sm">{fmt(i.price * i.qty)}</span>
            </div>
          ))}
          <div className="flex justify-between pt-3 mt-3" style={{ borderTop: `1px solid ${T.border}` }}>
            <span style={{ color: T.textHi }} className="font-semibold">Total (incl. GST)</span>
            <span style={{ color: T.accent, fontFamily: "'JetBrains Mono',monospace" }} className="font-semibold">{fmt(total)}</span>
          </div>
          <div className="flex gap-2 mt-5" style={{ justifyContent: "flex-end", flexWrap: "wrap" }}>
            <Link to="/cart" style={{ color: T.textMid, border: `1px solid ${T.border}` }} className="inline-flex rounded-xl px-5 py-2.5 text-sm">Back to cart</Link>
            <button onClick={placeOrder} style={{ background: T.accent, color: T.bg }} className="rounded-xl px-5 py-2.5 text-sm font-medium">Place order</button>
          </div>
        </GlassCard>
      )}
    </section>
  );
}
