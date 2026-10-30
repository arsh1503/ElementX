export const FACTS = {
  H: "The most abundant element in the universe — powers every star, including our Sun.",
  He: "Too light to stay put: it slips through Earth's gravity and drifts into space over time.",
  C: "The backbone of every known living thing, and the hardest natural substance in diamond form.",
  N: "Makes up 78% of the air you're breathing right now.",
  O: "The element you can't hold your breath without, and the one rust is made of.",
  Ne: "Glows fiery orange-red when electrified — the original neon sign gas.",
  Na: "Explosive in water alone, yet essential to your nerves as part of table salt.",
  Al: "Once pricier than gold — Napoleon III reportedly reserved it for his most honoured guests.",
  Si: "The literal foundation of the Information Age — every chip starts as sand.",
  Cl: "A pale green gas that keeps swimming pools safe and was tragically weaponised in WWI.",
  Fe: "Forged in the cores of dying stars; the element at the centre of Earth itself.",
  Cu: "One of the few metals with a natural colour other than silver or grey.",
  Ag: "The best electrical conductor of any element — better than copper or gold.",
  Au: "So unreactive it's been found untarnished in 3,000-year-old tombs.",
  Hg: "The only metal that's liquid at room temperature.",
  Pb: "Once used in pipes, paint, and petrol — now known to be dangerously toxic.",
  I: "Named for its violet vapour — 'iodes' is Greek for violet.",
  U: "Powers nuclear reactors and, in a former life, painted glassware a glowing green.",
  Pt: "So dense a fist-sized lump weighs more than a bowling ball.",
  W: "Has the highest melting point of any metal — used in old incandescent filaments.",
  Ti: "Stronger than steel, lighter than aluminium — found in jet engines and hip implants.",
};

export const DISCOVERED = {
  H: "1766 · Henry Cavendish", He: "1868 · solar spectrum", Li: "1817 · J. A. Arfwedson",
  C: "Known since antiquity", N: "1772 · Daniel Rutherford", O: "1774 · Joseph Priestley",
  F: "1886 · Henri Moissan", Ne: "1898 · Ramsay & Travers", Na: "1807 · Humphry Davy",
  Mg: "1755 · Joseph Black", Al: "1825 · H. C. Ørsted", Si: "1824 · J. J. Berzelius",
  P: "1669 · Hennig Brand", S: "Known since antiquity", Cl: "1774 · C. W. Scheele",
  Ar: "1894 · Rayleigh & Ramsay", K: "1807 · Humphry Davy", Ca: "1808 · Humphry Davy",
  Fe: "Known since antiquity", Cu: "Known since antiquity", Zn: "~1746 · A. Marggraf",
  Ag: "Known since antiquity", Sn: "Known since antiquity", Au: "Known since antiquity",
  Hg: "Known since antiquity", Pb: "Known since antiquity", U: "1789 · Martin Klaproth",
  Pt: "1735 · Antonio de Ulloa", Ti: "1791 · William Gregor", W: "1783 · Elhuyar brothers",
  I: "1811 · Bernard Courtois",
};

export function discoveredFor(el) {
  if (DISCOVERED[el.symbol]) return DISCOVERED[el.symbol];
  if (el.number > 103) return "Synthetic · 21st century";
  if (el.number >= 95) return "Synthetic · mid 20th century";
  if (el.category === "lanthanide" || el.category === "actinide") return "Isolated · 19th–20th century";
  return "Documented · 18th–19th century";
}
