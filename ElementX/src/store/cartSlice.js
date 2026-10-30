import { createSlice } from "@reduxjs/toolkit";

const CART_KEY = "elementx.cart";

export const loadCart = () => {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
};
export const saveCart = (items) => {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  } catch { /* ignore */ }
};

// "Lab Cart": chemicals the user wants to order. Each unit = 100 g.
const cartSlice = createSlice({
  name: "cart",
  initialState: { items: [] },
  reducers: {
    addToCart(state, { payload: c }) {
      const existing = state.items.find((i) => i.id === c.id);
      if (existing) existing.qty += 1;
      else state.items.push({ id: c.id, name: c.name, formula: c.formula, price: c.price, qty: 1 });
    },
    increment(state, { payload: id }) {
      const item = state.items.find((i) => i.id === id);
      if (item) item.qty += 1;
    },
    decrement(state, { payload: id }) {
      const item = state.items.find((i) => i.id === id);
      if (!item) return;
      if (item.qty <= 1) state.items = state.items.filter((i) => i.id !== id);
      else item.qty -= 1;
    },
    removeFromCart(state, { payload: id }) {
      state.items = state.items.filter((i) => i.id !== id);
    },
    clearCart(state) {
      state.items = [];
    },
  },
});

export const { addToCart, increment, decrement, removeFromCart, clearCart } = cartSlice.actions;

// Selectors (derived state)
export const selectCartItems = (s) => s.cart.items;
export const selectCartCount = (s) => s.cart.items.reduce((n, i) => n + i.qty, 0);
export const selectCartTotal = (s) => s.cart.items.reduce((sum, i) => sum + i.price * i.qty, 0);

export default cartSlice.reducer;
