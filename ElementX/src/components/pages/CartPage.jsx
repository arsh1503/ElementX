import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Plus, Minus, Trash2, ShoppingCart } from "../../icons/index.jsx";
import { selectCartItems, selectCartTotal, increment, decrement, removeFromCart, clearCart } from "../../store/cartSlice.js";
import { useTheme } from "../../context/ThemeContext.jsx";
import { useDocumentTitle } from "../../hooks/useDocumentTitle.js";
import GlassCard from "../common/GlassCard.jsx";

const GST_RATE = 0.18;
const fmt = (n) => `₹${n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export default function CartPage() {
  const { T } = useTheme();
  useDocumentTitle("Lab Cart");
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const subtotal = useSelector(selectCartTotal);
  const gst = subtotal * GST_RATE;

  const qtyBtn = { color: T.textHi, border: `1px solid ${T.border}`, width: 28, height: 28 };

  return (
    <section className="max-w-5xl mx-auto px-5 sm:px-8 py-14">
      <p style={{ color: T.accent, fontFamily: "'JetBrains Mono',monospace" }} className="text-xs tracking-widest uppercase mb-2">your order</p>
      <h1 style={{ color: T.textHi, fontFamily: "'Space Grotesk',sans-serif" }} className="text-3xl font-semibold mb-2">Lab Cart</h1>
      <p style={{ color: T.textMid }} className="text-sm mb-8">Each unit is 100 g. Your cart is saved in this browser.</p>

      {items.length === 0 ? (
        <GlassCard T={T} className="rounded-2xl p-10 text-center">
          <ShoppingCart size={30} style={{ color: T.textLow, margin: "0 auto" }} />
          <p style={{ color: T.textHi }} className="font-semibold mt-3">Your cart is empty</p>
          <p style={{ color: T.textMid }} className="text-sm mt-1 mb-5">Browse the compounds and add a few.</p>
          <Link to="/compounds" style={{ background: T.accent, color: T.bg }} className="inline-flex rounded-xl px-5 py-2.5 text-sm font-medium">Browse compounds</Link>
        </GlassCard>
      ) : (
        <div className="grid gap-4">
          <GlassCard T={T} className="rounded-2xl p-2">
            {items.map((item, i) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3"
                style={{ padding: "14px 16px", flexWrap: "wrap", borderTop: i ? `1px solid ${T.borderSoft}` : "none" }}
              >
                <div style={{ minWidth: 140 }}>
                  <p style={{ color: T.textHi }} className="font-semibold text-sm">{item.name}</p>
                  <p style={{ color: T.textLow, fontFamily: "'JetBrains Mono',monospace", fontSize: 11 }}>{item.formula} · ₹{item.price} / 100 g</p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    <button onClick={() => dispatch(decrement(item.id))} aria-label={`Decrease ${item.name}`} style={qtyBtn} className="rounded-lg flex items-center justify-center"><Minus size={13} /></button>
                    <span style={{ color: T.textHi, fontFamily: "'JetBrains Mono',monospace", minWidth: 20, textAlign: "center" }} className="text-sm">{item.qty}</span>
                    <button onClick={() => dispatch(increment(item.id))} aria-label={`Increase ${item.name}`} style={qtyBtn} className="rounded-lg flex items-center justify-center"><Plus size={13} /></button>
                  </div>
                  <p style={{ color: T.textHi, fontFamily: "'JetBrains Mono',monospace", minWidth: 80, textAlign: "right" }} className="text-sm">{fmt(item.price * item.qty)}</p>
                  <button onClick={() => dispatch(removeFromCart(item.id))} aria-label={`Remove ${item.name}`} style={{ ...qtyBtn, color: "#FF6B6B" }} className="rounded-lg flex items-center justify-center"><Trash2 size={13} /></button>
                </div>
              </div>
            ))}
          </GlassCard>

          <GlassCard T={T} className="rounded-2xl p-6">
            <div className="flex justify-between mb-2"><span style={{ color: T.textMid }} className="text-sm">Subtotal</span><span style={{ color: T.textHi, fontFamily: "'JetBrains Mono',monospace" }} className="text-sm">{fmt(subtotal)}</span></div>
            <div className="flex justify-between mb-3"><span style={{ color: T.textMid }} className="text-sm">GST (18%)</span><span style={{ color: T.textHi, fontFamily: "'JetBrains Mono',monospace" }} className="text-sm">{fmt(gst)}</span></div>
            <div className="flex justify-between pt-3" style={{ borderTop: `1px solid ${T.border}` }}>
              <span style={{ color: T.textHi }} className="font-semibold">Total</span>
              <span style={{ color: T.accent, fontFamily: "'JetBrains Mono',monospace" }} className="text-lg font-semibold">{fmt(subtotal + gst)}</span>
            </div>
            <div className="flex gap-2 mt-5" style={{ justifyContent: "flex-end", flexWrap: "wrap" }}>
              <button onClick={() => dispatch(clearCart())} style={{ color: T.textMid, border: `1px solid ${T.border}` }} className="rounded-xl px-5 py-2.5 text-sm">Clear cart</button>
              <Link to="/checkout" style={{ background: T.accent, color: T.bg }} className="inline-flex rounded-xl px-5 py-2.5 text-sm font-medium">Checkout</Link>
            </div>
          </GlassCard>
        </div>
      )}
    </section>
  );
}
