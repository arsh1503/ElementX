import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import { configureStore } from "@reduxjs/toolkit";
import compoundsReducer from "../store/compoundsSlice.js";
import usersReducer from "../store/usersSlice.js";
import { ThemeProvider } from "../context/ThemeContext.jsx";
import { ToastProvider } from "../context/ToastContext.jsx";
import CompoundsPage from "../components/pages/CompoundsPage.jsx";
import { lookupPubChemCompound } from "../services/pubchemApi.js";

jest.mock("../services/pubchemApi.js", () => ({
  lookupPubChemCompound: jest.fn(),
}));

const SEED_COMPOUNDS = [
  { id: "1", name: "Hydrochloric Acid", formula: "HCl", category: "Acid", uses: "Strong laboratory acid.", molarMass: 36.46 },
  { id: "2", name: "Sodium Hydroxide", formula: "NaOH", category: "Base", uses: "Strong caustic alkali.", molarMass: 40.0 },
  { id: "3", name: "Sodium Chloride", formula: "NaCl", category: "Salt", uses: "Common ionic salt.", molarMass: 58.44 },
  { id: "4", name: "Magnesium Oxide", formula: "MgO", category: "Oxide", uses: "Refractory basic oxide.", molarMass: 40.3 },
  { id: "5", name: "Ethanol", formula: "C2H5OH", category: "Organic", uses: "Polar organic solvent.", molarMass: 46.07 },
  { id: "6", name: "Sulfuric Acid", formula: "H2SO4", category: "Acid", uses: "Industrial mineral acid.", molarMass: 98.08 },
  { id: "7", name: "Calcium Carbonate", formula: "CaCO3", category: "Salt", uses: "Limestone mineral salt.", molarMass: 100.09 },
];

function renderCompounds() {
  const store = configureStore({
    reducer: {
      compounds: compoundsReducer,
      users: usersReducer,
    },
    preloadedState: {
      compounds: { items: SEED_COMPOUNDS, status: "succeeded", error: null },
      users: { items: [] },
    },
  });

  return render(
    <Provider store={store}>
      <MemoryRouter>
        <ThemeProvider>
          <ToastProvider>
            <CompoundsPage />
          </ToastProvider>
        </ThemeProvider>
      </MemoryRouter>
    </Provider>
  );
}

describe("CompoundsPage (CRUD, Filter, Sort, Pagination, Toasts & PubChem API)", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("filters by category, sorts by molar mass, and paginates results", () => {
    renderCompounds();

    // 7 items with page size 6 -> page 1 shows 6, page 2 shows Calcium Carbonate
    expect(screen.getByText("Showing 1–6 of 7")).toBeInTheDocument();
    expect(screen.queryByText("Calcium Carbonate")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Next page" }));
    expect(screen.getByText("Calcium Carbonate")).toBeInTheDocument();

    // Category filter: Acid -> 2 items
    fireEvent.click(screen.getByRole("button", { name: "Acid" }));
    expect(screen.getByText("Showing 2 of 7 compounds")).toBeInTheDocument();
    expect(screen.getByText("Hydrochloric Acid")).toBeInTheDocument();
    expect(screen.getByText("Sulfuric Acid")).toBeInTheDocument();

    // Reset category to All and sort by Molar Mass (High–Low)
    fireEvent.click(screen.getByRole("button", { name: "All" }));
    fireEvent.click(screen.getByRole("button", { name: "Sort" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Molar Mass (High–Low)" }));
    expect(screen.getByText("Calcium Carbonate")).toBeInTheDocument();
  });

  test("supports Create, Update, and Delete CRUD with toast feedback", () => {
    renderCompounds();

    // Create
    fireEvent.click(screen.getByRole("button", { name: /Add compound/i }));
    fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Potassium Nitrate" } });
    fireEvent.change(screen.getByLabelText("Chemical formula"), { target: { value: "KNO3" } });
    fireEvent.change(screen.getByLabelText("Category"), { target: { value: "Salt" } });
    fireEvent.change(screen.getByLabelText("Uses"), { target: { value: "Used as an oxidizer in lab experiments." } });
    fireEvent.click(screen.getByRole("button", { name: "Save compound" }));

    expect(screen.getByText("Potassium Nitrate")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent('Added "Potassium Nitrate" to compounds');

    // Update
    fireEvent.click(screen.getByRole("button", { name: "Edit Potassium Nitrate" }));
    fireEvent.change(screen.getByLabelText("Uses"), { target: { value: "Updated laboratory reagent description." } });
    fireEvent.click(screen.getByRole("button", { name: "Save changes" }));
    expect(screen.getByText("Updated laboratory reagent description.")).toBeInTheDocument();

    // Delete
    fireEvent.click(screen.getByRole("button", { name: "Delete Potassium Nitrate" }));
    expect(screen.queryByText("Potassium Nitrate")).not.toBeInTheDocument();
  });

  test("handles live PubChem API lookup error + retry and imports compound", async () => {
    lookupPubChemCompound
      .mockRejectedValueOnce(new Error("Temporary network timeout"))
      .mockResolvedValueOnce({
        cid: 2244,
        name: "Aspirin",
        formula: "C9H8O4",
        molarMass: 180.16,
        category: "Organic",
        uses: "PubChem CID 2244 · 2-acetyloxybenzoic acid",
      });

    renderCompounds();

    fireEvent.change(screen.getByLabelText("Search PubChem compound"), {
      target: { value: "Aspirin" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Fetch from PubChem" }));

    await waitFor(() => {
      expect(screen.getByText("Temporary network timeout")).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole("button", { name: "Retry" }));

    await waitFor(() => {
      expect(screen.getByText(/Aspirin/)).toBeInTheDocument();
      expect(screen.getByText(/CID 2244/)).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole("button", { name: /Save to database/i }));
    expect(screen.getByText("Aspirin")).toBeInTheDocument();
  });
});
