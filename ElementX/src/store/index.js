import { configureStore } from "@reduxjs/toolkit";
import compoundsReducer, { saveCustomCompounds } from "./compoundsSlice.js";
import usersReducer, { loadUsers, saveUsers } from "./usersSlice.js";

export const store = configureStore({
  reducer: {
    compounds: compoundsReducer,
    users: usersReducer,
  },
  // Restore registered users from the previous visit.
  preloadedState: { users: { items: loadUsers() } },
});

// Persist user-added compounds and registered users whenever they change.
let lastCompounds = store.getState().compounds.items;
let lastUsers = store.getState().users.items;
store.subscribe(() => {
  const { compounds, users } = store.getState();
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
