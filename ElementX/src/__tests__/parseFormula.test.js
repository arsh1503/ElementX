import { parseFormula, molarMassOf } from "../utils/parseFormula.js";

describe("parseFormula & molarMassOf", () => {
  test("parses simple molecular formula H2O", () => {
    const res = parseFormula("H2O");
    expect(res.counts).toEqual({ H: 2, O: 1 });
    expect(res.unknown).toEqual([]);
    expect(molarMassOf("H2O")).toBeCloseTo(18.02, 1);
  });

  test("parses nested brackets like Ca(OH)2 and Al2(SO4)3", () => {
    expect(parseFormula("Ca(OH)2").counts).toEqual({ Ca: 1, O: 2, H: 2 });
    expect(parseFormula("Al2(SO4)3").counts).toEqual({ Al: 2, S: 3, O: 12 });
    expect(molarMassOf("Ca(OH)2")).toBeCloseTo(74.1, 1);
  });

  test("flags unknown element symbols", () => {
    const res = parseFormula("Xz2O");
    expect(res.unknown).toContain("Xz");
  });
});
