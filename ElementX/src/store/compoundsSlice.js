import { createSlice, createAsyncThunk, nanoid } from "@reduxjs/toolkit";
import { ENV } from "../config/env.js";

const CUSTOM_KEY = "elementx.customCompounds";

export const loadCustomCompounds = () => {
  try {
    return JSON.parse(localStorage.getItem(CUSTOM_KEY)) || [];
  } catch {
    return [];
  }
};
export const saveCustomCompounds = (list) => {
  try {
    localStorage.setItem(CUSTOM_KEY, JSON.stringify(list));
  } catch { /* storage full / blocked — ignore */ }
};

// Async state: load the compound list with the Fetch API (async/await + Promises).
// Lifecycle: pending -> fulfilled | rejected (handled in extraReducers below).
// Pass { fail: true } to request a file that doesn't exist and see the error state.
export const fetchCompounds = createAsyncThunk(
  "compounds/fetch",
  async ({ fail = false } = {}, { rejectWithValue }) => {
    try {
      const url = `${ENV.BASE_URL}${fail ? "missing-file.json" : "compounds.json"}`;
      await new Promise((resolve) => setTimeout(resolve, 600)); // short pause so the loading spinner is visible in demos
      const response = await fetch(url);
      if (!response.ok) throw new Error(`Server responded with ${response.status}`);
      const data = await response.json(); // parse JSON (throws if the body isn't JSON)
      if (!Array.isArray(data)) throw new Error("Unexpected data format");
      return [...data, ...loadCustomCompounds()];
    } catch (err) {
      return rejectWithValue(`Couldn't reach the compound database (${err.message}).`);
    }
  },
  {
    // Don't start a second request while one is running or data is already loaded.
    condition: (_, { getState }) => !["loading", "succeeded"].includes(getState().compounds.status),
  }
);

const compoundsSlice = createSlice({
  name: "compounds",
  initialState: { items: [], status: "idle", error: null }, // status: idle | loading | succeeded | failed
  reducers: {
    addCompound: {
      reducer(state, action) {
        state.items.unshift(action.payload);
      },
      prepare(data) {
        return { payload: { ...data, id: nanoid(), custom: true } };
      },
    },
    updateCompound(state, action) {
      const { id, changes } = action.payload;
      const idx = state.items.findIndex((c) => c.id === id);
      if (idx !== -1) {
        state.items[idx] = { ...state.items[idx], ...changes };
      }
    },
    removeCompound(state, action) {
      state.items = state.items.filter((c) => c.id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCompounds.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchCompounds.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchCompounds.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      });
  },
});

export const { addCompound, updateCompound, removeCompound } = compoundsSlice.actions;
export default compoundsSlice.reducer;
