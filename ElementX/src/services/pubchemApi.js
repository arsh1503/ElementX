import axios from "axios";
import { ENV } from "../config/env.js";

// Third-party REST API client (PubChem PUG REST) using axios with retry support.
const apiClient = axios.create({
  baseURL: ENV.PUBCHEM_API_URL,
  timeout: 8000,
});

function inferCategory(title = "", iupac = "") {
  const text = `${title} ${iupac}`.toLowerCase();
  if (text.includes("acid")) return "Acid";
  if (text.includes("hydroxide")) return "Base";
  if (text.includes("oxide")) return "Oxide";
  if (text.includes("chloride") || text.includes("sulfate") || text.includes("nitrate")) return "Salt";
  return "Organic";
}

export async function fetchWithRetry(requestFn, retries = ENV.API_RETRY_COUNT) {
  let lastError;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await requestFn();
    } catch (err) {
      lastError = err;
      // Don't retry 404 (compound not found)
      if (err?.response?.status === 404 || attempt === retries) {
        break;
      }
      await new Promise((r) => setTimeout(r, 300 * (attempt + 1)));
    }
  }
  throw lastError;
}

export async function lookupPubChemCompound(nameOrFormula) {
  const query = nameOrFormula.trim();
  if (!query) throw new Error("Enter a compound name to search PubChem.");

  try {
    const response = await fetchWithRetry(() =>
      apiClient.get(
        `/compound/name/${encodeURIComponent(query)}/property/MolecularFormula,MolecularWeight,IUPACName,Title/JSON`
      )
    );
    const props = response.data?.PropertyTable?.Properties?.[0];
    if (!props) {
      throw new Error(`No PubChem record found for "${query}".`);
    }

    const molarMass = Number(Number(props.MolecularWeight || 0).toFixed(2));
    const displayName = (props.Title || query).slice(0, 40);
    return {
      cid: props.CID,
      name: displayName,
      formula: props.MolecularFormula || "",
      molarMass,
      iupacName: props.IUPACName || "",
      category: inferCategory(props.Title, props.IUPACName),
      uses: props.IUPACName
        ? `PubChem CID ${props.CID} · ${props.IUPACName.slice(0, 90)}`
        : `Imported from PubChem (CID ${props.CID})`,
    };
  } catch (err) {
    if (err?.response?.status === 404) {
      throw new Error(`"${query}" was not found on PubChem.`);
    }
    throw new Error(err?.message || "Failed to reach PubChem REST API.");
  }
}
