import { createContext, useContext, useCallback, useMemo } from "react";
import { useDispatch, useStore } from "react-redux";
import { useLocalStorage } from "../hooks/useLocalStorage.js";
import { addUser } from "../store/usersSlice.js";
import { makeSalt, hashPassword } from "../utils/passwordHash.js";

// Global state #3: who is signed in (the "session").
// DEMO: there is no server. Registered users live in the Redux `users` slice (saved in localStorage);
// the session below only keeps safe fields (never the password hash).
const AuthContext = createContext(null);

const toSession = (u) => ({ id: u.id, name: u.name, email: u.email, role: u.role });

export function AuthProvider({ children }) {
  const [user, setUser] = useLocalStorage("elementx.user", null);
  const dispatch = useDispatch();
  const store = useStore();

  const findUser = (email) => store.getState().users.items.find((u) => u.email === email.trim().toLowerCase());

  // Create an account. Returns { ok: true } or { ok: false, error }.
  const register = useCallback(async ({ name, email, password }) => {
    if (findUser(email)) return { ok: false, error: "An account with this email already exists." };
    const salt = makeSalt();
    const passwordHash = await hashPassword(password, salt);
    dispatch(addUser({ name, email, salt, passwordHash }));
    setUser(toSession(findUser(email)));
    return { ok: true };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch, setUser]);

  // Check email + password against the stored hash.
  const login = useCallback(async (email, password) => {
    const found = findUser(email);
    const hash = found ? await hashPassword(password, found.salt) : null;
    if (!found || hash !== found.passwordHash) {
      // Same message for "no such user" and "wrong password" so we don't reveal which emails exist.
      return { ok: false, error: "Incorrect email or password." };
    }
    setUser(toSession(found));
    return { ok: true };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [setUser]);

  const logout = useCallback(() => setUser(null), [setUser]);

  const value = useMemo(
    () => ({ user, isAdmin: user?.role === "admin", register, login, logout }),
    [user, register, login, logout]
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
