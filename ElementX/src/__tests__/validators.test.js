import { validateCompound, validateSignup } from "../utils/validators.js";

describe("Form validators", () => {
  test("accepts a valid compound", () => {
    const errors = validateCompound(
      {
        name: "Potassium Nitrate",
        formula: "KNO3",
        category: "Salt",
        uses: "Used as a laboratory oxidizer and fertilizer.",
      },
      []
    );
    expect(errors).toEqual({});
  });

  test("rejects duplicate compound names and unbalanced brackets", () => {
    const errors = validateCompound(
      {
        name: "Water",
        formula: "Ca(OH2",
        category: "Invalid",
        uses: "Short",
      },
      [{ name: "water" }]
    );
    expect(errors.name).toMatch(/already exists/i);
    expect(errors.formula).toMatch(/brackets/i);
    expect(errors.category).toMatch(/invalid/i);
    expect(errors.uses).toMatch(/at least 10/i);
  });

  test("enforces strong password and matching confirmation on signup", () => {
    const errors = validateSignup(
      {
        name: "A",
        email: "bad-email",
        password: "weak",
        confirm: "different",
      },
      []
    );
    expect(errors.name).toBeTruthy();
    expect(errors.email).toBeTruthy();
    expect(errors.password).toBeTruthy();
    expect(errors.confirm).toMatch(/do not match/i);
  });
});
