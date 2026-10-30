import { createSlice, nanoid } from "@reduxjs/toolkit";

const USERS_KEY = "elementx.users";

// The built-in admin account (so there is always someone who can open /admin).
// Email: admin@elementx.com   Password: Admin@123   (only the salted hash is stored here)
export const ADMIN_SEED = {
  id: "admin-seed",
  name: "Administrator",
  email: "admin@elementx.com",
  role: "admin",
  salt: "elementx-admin-seed",
  passwordHash: "e845cba7a17a33cc4702d38588c8f5ef64a9d3293dabf2138a522a78fee44cae",
  createdAt: "2026-01-01T00:00:00.000Z",
};

export const loadUsers = () => {
  let saved = [];
  try {
    const parsed = JSON.parse(localStorage.getItem(USERS_KEY));
    if (Array.isArray(parsed)) saved = parsed;
  } catch { /* corrupted or blocked storage — start fresh */ }
  // Always keep the admin seed first, never duplicated.
  return [ADMIN_SEED, ...saved.filter((u) => u.id !== ADMIN_SEED.id)];
};
export const saveUsers = (list) => {
  try {
    localStorage.setItem(USERS_KEY, JSON.stringify(list));
  } catch { /* ignore */ }
};

// Registered users. A user is only added AFTER the sign-up form passes validation,
// so the admin page only ever shows valid details.
const usersSlice = createSlice({
  name: "users",
  initialState: { items: [] },
  reducers: {
    addUser: {
      reducer(state, { payload }) {
        state.items.push(payload);
      },
      prepare({ name, email, salt, passwordHash }) {
        return {
          payload: {
            id: nanoid(),
            name: name.trim(),
            email: email.trim().toLowerCase(),
            role: "user",
            salt,
            passwordHash,
            createdAt: new Date().toISOString(),
          },
        };
      },
    },
    removeUser(state, { payload: id }) {
      if (id === ADMIN_SEED.id) return; // the admin can't be deleted
      state.items = state.items.filter((u) => u.id !== id);
    },
  },
});

export const { addUser, removeUser } = usersSlice.actions;

export const selectUsers = (s) => s.users.items;
export const selectUserByEmail = (email) => (s) =>
  s.users.items.find((u) => u.email === email.trim().toLowerCase());

export default usersSlice.reducer;
