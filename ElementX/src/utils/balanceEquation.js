import { parseFormula } from "./parseFormula.js";

function gcd(a, b) {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function lcm(a, b) {
  return Math.abs(a * b) / gcd(a, b);
}

// Fraction helpers [numerator, denominator]
function simplify([n, d]) {
  if (n === 0) return [0, 1];
  const sign = d < 0 ? -1 : 1;
  const g = gcd(n, d);
  return [(sign * n) / g, Math.abs(d) / g];
}

function subFrac(a, b) {
  return simplify([a[0] * b[1] - b[0] * a[1], a[1] * b[1]]);
}

function mulFrac(a, b) {
  return simplify([a[0] * b[0], a[1] * b[1]]);
}

function divFrac(a, b) {
  return simplify([a[0] * b[1], a[1] * b[0]]);
}

function stripLeadingCoeff(term) {
  return term.trim().replace(/^\d+\s*/, "");
}

// Balance a chemical equation like "Fe + O2 -> Fe2O3" using exact rational RREF.
export function balanceEquation(rawInput) {
  const input = (rawInput || "").trim();
  if (!input) return { error: "Enter an equation like H2 + O2 -> H2O." };

  const arrowMatch = input.split(/->|=>|=/);
  if (arrowMatch.length !== 2) {
    return { error: 'Separate reactants and products with "->" or "=".' };
  }

  const reactants = arrowMatch[0].split("+").map(stripLeadingCoeff).filter(Boolean);
  const products = arrowMatch[1].split("+").map(stripLeadingCoeff).filter(Boolean);

  if (!reactants.length || !products.length) {
    return { error: "Include at least one reactant and one product." };
  }

  const terms = [...reactants, ...products];
  const parsed = terms.map((t) => parseFormula(t));
  for (let i = 0; i < parsed.length; i++) {
    if (parsed[i].unknown.length) {
      return { error: `Unknown element symbol in "${terms[i]}": ${parsed[i].unknown.join(", ")}.` };
    }
    if (!Object.keys(parsed[i].counts).length) {
      return { error: `Could not parse formula "${terms[i]}".` };
    }
  }

  const elements = Array.from(
    new Set(parsed.flatMap((p) => Object.keys(p.counts)))
  );
  const numCols = terms.length;
  const numRows = elements.length;

  // Build matrix M where reactants are + and products are -
  const mat = elements.map((el) =>
    terms.map((_, col) => {
      const count = parsed[col].counts[el] || 0;
      const signed = col < reactants.length ? count : -count;
      return [signed, 1];
    })
  );

  // Reduced Row Echelon Form (RREF)
  let pivotRow = 0;
  const pivotCols = [];
  for (let col = 0; col < numCols && pivotRow < numRows; col++) {
    let sel = -1;
    for (let r = pivotRow; r < numRows; r++) {
      if (mat[r][col][0] !== 0) {
        sel = r;
        break;
      }
    }
    if (sel === -1) continue;

    [mat[pivotRow], mat[sel]] = [mat[sel], mat[pivotRow]];
    const pivotVal = mat[pivotRow][col];
    for (let c = col; c < numCols; c++) {
      mat[pivotRow][c] = divFrac(mat[pivotRow][c], pivotVal);
    }

    for (let r = 0; r < numRows; r++) {
      if (r !== pivotRow && mat[r][col][0] !== 0) {
        const factor = mat[r][col];
        for (let c = col; c < numCols; c++) {
          mat[r][c] = subFrac(mat[r][c], mulFrac(factor, mat[pivotRow][c]));
        }
      }
    }
    pivotCols.push(col);
    pivotRow++;
  }

  const freeCols = [];
  for (let c = 0; c < numCols; c++) {
    if (!pivotCols.includes(c)) freeCols.push(c);
  }

  if (freeCols.length === 0) {
    return { error: "This equation has no non-trivial balance solution." };
  }
  if (freeCols.length > 1) {
    return { error: "Equation has multiple independent reactions; simplify to one reaction." };
  }

  const freeCol = freeCols[0];
  const coeffsFrac = Array(numCols).fill([0, 1]);
  coeffsFrac[freeCol] = [1, 1];

  pivotCols.forEach((pCol, rIdx) => {
    const val = mat[rIdx][freeCol];
    coeffsFrac[pCol] = simplify([-val[0], val[1]]);
  });

  // Scale fractions to smallest positive integers
  const commonDen = coeffsFrac.reduce((acc, [, d]) => lcm(acc, d), 1);
  let ints = coeffsFrac.map(([n, d]) => (n * commonDen) / d);
  if (ints[0] < 0) ints = ints.map((v) => -v);

  if (ints.some((v) => v <= 0 || !Number.isInteger(v))) {
    return { error: "Could not balance with positive integer coefficients." };
  }

  const totalGcd = ints.reduce((acc, v) => gcd(acc, v), ints[0]);
  ints = ints.map((v) => v / totalGcd);

  const fmtSide = (list, offset) =>
    list
      .map((term, idx) => {
        const k = ints[offset + idx];
        return k === 1 ? term : `${k}${term}`;
      })
      .join(" + ");

  const balancedString = `${fmtSide(reactants, 0)} -> ${fmtSide(products, reactants.length)}`;
  const atomChecks = elements.map((el) => {
    const lhs = reactants.reduce((sum, _, i) => sum + ints[i] * (parsed[i].counts[el] || 0), 0);
    const rhs = products.reduce(
      (sum, _, i) => sum + ints[reactants.length + i] * (parsed[reactants.length + i].counts[el] || 0),
      0
    );
    return { element: el, lhs, rhs };
  });

  return {
    reactants,
    products,
    coefficients: ints,
    balancedString,
    atomChecks,
  };
}
