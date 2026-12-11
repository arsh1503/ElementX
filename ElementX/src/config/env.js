// Centralized environment configuration (Vite injects VITE_* at build time)
export const ENV = {
  APP_NAME: import.meta.env.VITE_APP_NAME || "ElementX",
  PUBCHEM_API_URL: import.meta.env.VITE_PUBCHEM_API_URL || "https://pubchem.ncbi.nlm.nih.gov/rest/pug",
  API_RETRY_COUNT: Number(import.meta.env.VITE_API_RETRY_COUNT ?? 2),
  PAGE_SIZE: Number(import.meta.env.VITE_PAGE_SIZE ?? 6),
  BASE_URL: import.meta.env.BASE_URL || "/",
};
