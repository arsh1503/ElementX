import { BY_SYMBOL } from "../data/elements.js";

export function parseFormula(formula) {
  const str = formula.replace(/\s/g, "");
  let i = 0;
  function parseSegment() {
    const counts = {};
    while (i < str.length && str[i] !== ")") {
      if (str[i] === "(") {
        i++;
        const inner = parseSegment();
        i++;
        let num = "";
        while (i < str.length && /\d/.test(str[i])) { num += str[i]; i++; }
        const mult = num ? parseInt(num, 10) : 1;
        for (const el in inner) counts[el] = (counts[el] || 0) + inner[el] * mult;
      } else if (/[A-Z]/.test(str[i])) {
        let sym = str[i]; i++;
        while (i < str.length && /[a-z]/.test(str[i])) { sym += str[i]; i++; }
        let num = "";
        while (i < str.length && /\d/.test(str[i])) { num += str[i]; i++; }
        const count = num ? parseInt(num, 10) : 1;
        counts[sym] = (counts[sym] || 0) + count;
      } else {
        i++;
      }
    }
    return counts;
  }
  if (!str) return { counts: {}, unknown: [] };
  const counts = parseSegment();
  const unknown = Object.keys(counts).filter((s) => !BY_SYMBOL[s]);
  return { counts, unknown };
}

// Total molar mass (g/mol) of a formula, rounded to 2 decimals. Returns 0 if invalid.
export function molarMassOf(formula) {
  const { counts, unknown } = parseFormula(formula);
  if (unknown.length) return 0;
  let total = 0;
  for (const [sym, n] of Object.entries(counts)) total += BY_SYMBOL[sym].mass * n;
  return Math.round(total * 100) / 100;
}
