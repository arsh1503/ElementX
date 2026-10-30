import { configureStore } from "@reduxjs/toolkit";
import compoundsReducer, { saveCustomCompounds } from "./compoundsSlice.js";
import cartReducer, { loadCart, saveCart } from "./cartSlice.js";
import usersReducer, { loadUsers, saveUsers } from "./usersSlice.js";

export const store = configureStore({
  reducer: {
    compounds: compoundsReducer,
    cart: cartReducer,
    users: usersReducer,
  },
  // Restore the cart and registered users from the previous visit.
  preloadedState: { cart: { items: loadCart() }, users: { items: loadUsers() } },
});

// Persist the cart, user-added compounds and registered users whenever they change.
let lastCart = store.getState().cart.items;
let lastCompounds = store.getState().compounds.items;
let lastUsers = store.getState().users.items;
store.subscribe(() => {
  const { cart, compounds, users } = store.getState();
  if (cart.items !== lastCart) {
    lastCart = cart.items;
    saveCart(cart.items);
  }
  // Only save once the list has really loaded, so we never wipe saved data.
  if (compounds.items !== lastCompounds && compounds.status === "succeeded") {
    lastCompounds = compounds.items;
    saveCustomCompounds(compounds.items.filter((c) => c.custom));
  }
  if (users.items !== lastUsers) {
    lastUsers = users.items;
    saveUsers(users.items);
  }
});
