import reducer, {
  addCompound,
  updateCompound,
  removeCompound,
  fetchCompounds,
} from "../store/compoundsSlice.js";

describe("compoundsSlice CRUD & async lifecycle", () => {
  test("supports Create, Update, and Delete reducers", () => {
    const initial = { items: [], status: "succeeded", error: null };

    const afterAdd = reducer(
      initial,
      addCompound({
        name: "Nitric Acid",
        formula: "HNO3",
        category: "Acid",
        uses: "Strong mineral acid used in nitration.",
        molarMass: 63.01,
      })
    );
    expect(afterAdd.items).toHaveLength(1);
    const id = afterAdd.items[0].id;
    expect(afterAdd.items[0].custom).toBe(true);

    const afterUpdate = reducer(
      afterAdd,
      updateCompound({
        id,
        changes: { name: "Fuming Nitric Acid", uses: "Concentrated nitrating reagent." },
      })
    );
    expect(afterUpdate.items[0].name).toBe("Fuming Nitric Acid");
    expect(afterUpdate.items[0].uses).toBe("Concentrated nitrating reagent.");

    const afterDelete = reducer(afterUpdate, removeCompound(id));
    expect(afterDelete.items).toHaveLength(0);
  });

  test("handles fetchCompounds pending, fulfilled, and rejected", () => {
    const base = { items: [], status: "idle", error: null };
    const loading = reducer(base, { type: fetchCompounds.pending.type });
    expect(loading.status).toBe("loading");

    const loaded = reducer(loading, {
      type: fetchCompounds.fulfilled.type,
      payload: [{ id: "1", name: "Water", formula: "H2O", category: "Oxide", molarMass: 18.02 }],
    });
    expect(loaded.status).toBe("succeeded");
    expect(loaded.items).toHaveLength(1);

    const failed = reducer(loading, {
      type: fetchCompounds.rejected.type,
      payload: "Network error",
    });
    expect(failed.status).toBe("failed");
    expect(failed.error).toBe("Network error");
  });
});
