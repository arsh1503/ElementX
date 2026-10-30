import { parseFormula } from "./parseFormula.js";
import { COMPOUND_CATS } from "../data/compounds.js";

// Each validator takes the whole form `values` and returns an error string ("" = valid).
export function validateName(name, existing = []) {
  const v = name.trim();
  if (!v) return "Name is required.";
  if (v.length < 2) return "Name must be at least 2 characters.";
  if (v.length > 40) return "Name must be 40 characters or fewer.";
  if (!/^[A-Za-z][A-Za-z0-9 \-']*$/.test(v)) return "Use letters, numbers, spaces or hyphens only.";
  if (existing.some((c) => c.name.toLowerCase() === v.toLowerCase())) return "A compound with this name already exists.";
  return "";
}

export function validateFormula(formula) {
  const v = formula.replace(/\s/g, "");
  if (!v) return "Formula is required.";
  if (!/^[A-Za-z0-9()]+$/.test(v)) return "Only letters, digits and brackets are allowed.";
  if (!/^[A-Z(]/.test(v)) return "A formula must start with a capital letter, e.g. H2O.";
  let depth = 0;
  for (const ch of v) {
    if (ch === "(") depth++;
    if (ch === ")") depth--;
    if (depth < 0) break;
  }
  if (depth !== 0) return "Brackets are not balanced.";
  const { counts, unknown } = parseFormula(v);
  if (!Object.keys(counts).length) return "Could not read any elements from this formula.";
  if (unknown.length) return `Unknown element symbol: ${unknown.join(", ")}.`;
  return "";
}

export function validateCategory(category) {
  if (!category) return "Please choose a category.";
  if (!COMPOUND_CATS[category]) return "Invalid category.";
  return "";
}

export function validatePrice(price) {
  if (String(price).trim() === "") return "Price is required.";
  const n = Number(price);
  if (Number.isNaN(n)) return "Price must be a number.";
  if (n <= 0) return "Price must be greater than 0.";
  if (n > 100000) return "Price must be 1,00,000 or less.";
  return "";
}

export function validateUses(uses) {
  const v = uses.trim();
  if (!v) return "Please describe what it is used for.";
  if (v.length < 10) return "Description must be at least 10 characters.";
  if (v.length > 120) return "Description must be 120 characters or fewer.";
  return "";
}

export function validateCompound(values, existing) {
  const errors = {
    name: validateName(values.name, existing),
    formula: validateFormula(values.formula),
    category: validateCategory(values.category),
    price: validatePrice(values.price),
    uses: validateUses(values.uses),
  };
  // keep only fields that actually have an error
  return Object.fromEntries(Object.entries(errors).filter(([, msg]) => msg));
}

export function validateEmail(email) {
  const v = email.trim();
  if (!v) return "Email is required.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return "Enter a valid email address.";
  return "";
}

export function validatePassword(password) {
  if (!password) return "Password is required.";
  if (password.length < 6) return "Password must be at least 6 characters.";
  return "";
}

// ---------- Sign-up / login validation ----------

export function validateFullName(name) {
  const v = name.trim();
  if (!v) return "Full name is required.";
  if (v.length < 2) return "Name must be at least 2 characters.";
  if (v.length > 40) return "Name must be 40 characters or fewer.";
  if (!/^[A-Za-z][A-Za-z .'-]*$/.test(v)) return "Use letters, spaces, dots, hyphens or apostrophes only.";
  return "";
}

// `users` is the list of already-registered users, used to reject duplicate emails.
export function validateSignupEmail(email, users = []) {
  const base = validateEmail(email);
  if (base) return base;
  const v = email.trim().toLowerCase();
  if (users.some((u) => u.email === v)) return "An account with this email already exists.";
  return "";
}

export function validateNewPassword(password) {
  if (!password) return "Password is required.";
  if (password.length < 8) return "Password must be at least 8 characters.";
  if (password.length > 64) return "Password must be 64 characters or fewer.";
  if (/\s/.test(password)) return "Password cannot contain spaces.";
  if (!/[a-z]/.test(password)) return "Add at least one lowercase letter.";
  if (!/[A-Z]/.test(password)) return "Add at least one uppercase letter.";
  if (!/[0-9]/.test(password)) return "Add at least one number.";
  if (!/[^A-Za-z0-9]/.test(password)) return "Add at least one symbol, e.g. ! @ # $.";
  return "";
}

export function validateConfirmPassword(confirm, password) {
  if (!confirm) return "Please confirm your password.";
  if (confirm !== password) return "Passwords do not match.";
  return "";
}

// At login we only check that the field isn't empty — the real check is against the stored hash.
export function validateLoginPassword(password) {
  return password ? "" : "Password is required.";
}

export function validateSignup(values, users) {
  const errors = {
    name: validateFullName(values.name),
    email: validateSignupEmail(values.email, users),
    password: validateNewPassword(values.password),
    confirm: validateConfirmPassword(values.confirm, values.password),
  };
  return Object.fromEntries(Object.entries(errors).filter(([, msg]) => msg));
}

export function validateLogin(values) {
  const errors = { email: validateEmail(values.email), password: validateLoginPassword(values.password) };
  return Object.fromEntries(Object.entries(errors).filter(([, msg]) => msg));
}
