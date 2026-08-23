// elements and other basic constants
const ELEMENTS = [
    { number: 1, symbol: "H", name: "Hydrogen", mass: 1.008, category: "nonmetal", period: 1, group: 1, state: "gas", electroneg: 2.2, radius: 25, ionization: 1312.0, melt: -259.16, boil: -252.87, density: 8.988e-05, econfig: "1s\u00b9", discovered: "1766", discoverer: "Henry Cavendish", summary: "Hydrogen is the lightest and most abundant element in the universe, forming the bulk of stars and powering nuclear fusion in the Sun.", uses: ["Ammonia production", "Rocket fuel", "Fuel cells", "Hydrogenation of fats"], facts: ["Makes up about 75% of the universe's elemental mass.", "The only element with a neutron-free isotope (protium).", "Highly flammable in its diatomic gas form."] },
    { number: 2, symbol: "He", name: "Helium", mass: 4.0026, category: "noble-gas", period: 1, group: 18, state: "gas", electroneg: null, radius: 120, ionization: 2372.3, melt: -272.2, boil: -268.93, density: 0.0001786, econfig: "1s\u00b2", discovered: "1868", discoverer: "Pierre Janssen / Norman Lockyer", summary: "Helium is an inert noble gas first detected in the Sun's spectrum before being found on Earth, prized for its extremely low boiling point.", uses: ["Cryogenics and MRI magnets", "Balloons and airships", "Deep-sea diving gas mixtures", "Inert shielding gas for welding"], facts: ["Second most abundant element in the universe.", "Never solidifies at standard pressure, even near absolute zero.", "First discovered on the Sun before Earth."] },
    { number: 3, symbol: "Li", name: "Lithium", mass: 6.94, category: "alkali-metal", period: 2, group: 1, state: "solid", electroneg: 0.98, radius: 145, ionization: 520.2, melt: 180.5, boil: 1342, density: 0.534, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 4, symbol: "Be", name: "Beryllium", mass: 9.0122, category: "alkaline-earth-metal", period: 2, group: 2, state: "solid", electroneg: 1.57, radius: 105, ionization: 899.5, melt: 1287, boil: 2470, density: 1.85, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 5, symbol: "B", name: "Boron", mass: 10.81, category: "metalloid", period: 2, group: 13, state: "solid", electroneg: 2.04, radius: 85, ionization: 800.6, melt: 2076, boil: 4000, density: 2.34, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 6, symbol: "C", name: "Carbon", mass: 12.011, category: "nonmetal", period: 2, group: 14, state: "solid", electroneg: 2.55, radius: 70, ionization: 1086.5, melt: 3550, boil: 4027, density: 2.267, econfig: "1s\u00b2 2s\u00b2 2p\u00b2", discovered: "Ancient", discoverer: "Known since antiquity", summary: "Carbon is the structural backbone of all known life, capable of forming millions of compounds through its versatile four bonding sites.", uses: ["Steel production", "Organic chemistry & life", "Graphite and diamond tools", "Carbon fiber composites"], facts: ["Forms more compounds than any other element.", "Diamond and graphite are both pure carbon.", "Basis of organic chemistry and all known life."] },
    { number: 7, symbol: "N", name: "Nitrogen", mass: 14.007, category: "nonmetal", period: 2, group: 15, state: "gas", electroneg: 3.04, radius: 65, ionization: 1402.3, melt: -210.0, boil: -195.79, density: 0.0012506, econfig: "1s\u00b2 2s\u00b2 2p\u00b3", discovered: "1772", discoverer: "Daniel Rutherford", summary: "Nitrogen makes up most of Earth's atmosphere and is essential to amino acids, proteins, and fertilizers that sustain agriculture.", uses: ["Fertilizer production", "Inert atmosphere for packaging", "Cryogenic freezing", "Explosives manufacturing"], facts: ["Comprises about 78% of Earth's atmosphere.", "Triple bond in N2 makes it very unreactive.", "Essential component of amino acids and DNA."] },
    { number: 8, symbol: "O", name: "Oxygen", mass: 15.999, category: "nonmetal", period: 2, group: 16, state: "gas", electroneg: 3.44, radius: 60, ionization: 1313.9, melt: -218.79, boil: -182.95, density: 0.001429, econfig: "1s\u00b2 2s\u00b2 2p\u2074", discovered: "1774", discoverer: "Carl Wilhelm Scheele / Joseph Priestley", summary: "Oxygen is a highly reactive nonmetal essential for cellular respiration in most living organisms and for combustion reactions on Earth.", uses: ["Respiration and medical oxygen", "Steel manufacturing", "Water treatment", "Rocket propellant oxidizer"], facts: ["Makes up about 21% of Earth's atmosphere by volume.", "Most abundant element in the Earth's crust by mass.", "Exists as both O2 and the reactive form ozone, O3."] },
    { number: 9, symbol: "F", name: "Fluorine", mass: 18.998, category: "halogen", period: 2, group: 17, state: "gas", electroneg: 3.98, radius: 50, ionization: 1681.0, melt: -219.67, boil: -188.11, density: 0.001696, econfig: "1s\u00b2 2s\u00b2 2p\u2075", discovered: "1886", discoverer: "Henri Moissan", summary: "Fluorine is the most electronegative and reactive element on the periodic table, used widely in refrigerants, polymers, and dental care.", uses: ["Toothpaste (fluoride)", "Teflon and refrigerants", "Uranium enrichment", "Pharmaceuticals"], facts: ["Most reactive and electronegative element known.", "So reactive it attacks glass and most metals.", "Isolating it took chemists nearly 74 years."] },
    { number: 10, symbol: "Ne", name: "Neon", mass: 20.18, category: "noble-gas", period: 2, group: 18, state: "gas", electroneg: null, radius: 160, ionization: 2080.7, melt: -248.59, boil: -246.05, density: 0.0008999, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 11, symbol: "Na", name: "Sodium", mass: 22.99, category: "alkali-metal", period: 3, group: 1, state: "solid", electroneg: 0.93, radius: 180, ionization: 495.8, melt: 97.79, boil: 882.9, density: 0.971, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 12, symbol: "Mg", name: "Magnesium", mass: 24.305, category: "alkaline-earth-metal", period: 3, group: 2, state: "solid", electroneg: 1.31, radius: 150, ionization: 737.7, melt: 650, boil: 1090, density: 1.738, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 13, symbol: "Al", name: "Aluminium", mass: 26.982, category: "post-transition-metal", period: 3, group: 13, state: "solid", electroneg: 1.61, radius: 125, ionization: 577.5, melt: 660.32, boil: 2470, density: 2.7, econfig: "[Ne] 3s\u00b2 3p\u00b9", discovered: "1825", discoverer: "Hans Christian \u00d8rsted", summary: "Aluminium is a lightweight, corrosion-resistant metal that became one of the most widely used structural metals of the modern era.", uses: ["Aircraft and vehicle bodies", "Packaging and cans", "Electrical wiring", "Construction framing"], facts: ["Most abundant metal in the Earth's crust.", "Once more valuable than gold before modern extraction.", "Naturally forms a protective oxide layer."] },
    { number: 14, symbol: "Si", name: "Silicon", mass: 28.085, category: "metalloid", period: 3, group: 14, state: "solid", electroneg: 1.9, radius: 110, ionization: 786.5, melt: 1414, boil: 3265, density: 2.33, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 15, symbol: "P", name: "Phosphorus", mass: 30.974, category: "nonmetal", period: 3, group: 15, state: "solid", electroneg: 2.19, radius: 100, ionization: 1011.8, melt: 44.15, boil: 280.5, density: 1.823, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 16, symbol: "S", name: "Sulfur", mass: 32.06, category: "nonmetal", period: 3, group: 16, state: "solid", electroneg: 2.58, radius: 100, ionization: 999.6, melt: 115.21, boil: 444.6, density: 2.07, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 17, symbol: "Cl", name: "Chlorine", mass: 35.45, category: "halogen", period: 3, group: 17, state: "gas", electroneg: 3.16, radius: 100, ionization: 1251.2, melt: -101.5, boil: -34.04, density: 0.003214, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 18, symbol: "Ar", name: "Argon", mass: 39.948, category: "noble-gas", period: 3, group: 18, state: "gas", electroneg: null, radius: 71, ionization: 1520.6, melt: -189.34, boil: -185.85, density: 0.001784, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 19, symbol: "K", name: "Potassium", mass: 39.098, category: "alkali-metal", period: 4, group: 1, state: "solid", electroneg: 0.82, radius: 220, ionization: 418.8, melt: 63.38, boil: 759, density: 0.862, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 20, symbol: "Ca", name: "Calcium", mass: 40.078, category: "alkaline-earth-metal", period: 4, group: 2, state: "solid", electroneg: 1.0, radius: 180, ionization: 589.8, melt: 842, boil: 1484, density: 1.55, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 21, symbol: "Sc", name: "Scandium", mass: 44.956, category: "transition-metal", period: 4, group: 3, state: "solid", electroneg: 1.36, radius: 160, ionization: 633.1, melt: 1541, boil: 2836, density: 2.985, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 22, symbol: "Ti", name: "Titanium", mass: 47.867, category: "transition-metal", period: 4, group: 4, state: "solid", electroneg: 1.54, radius: 140, ionization: 658.8, melt: 1668, boil: 3287, density: 4.506, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 23, symbol: "V", name: "Vanadium", mass: 50.942, category: "transition-metal", period: 4, group: 5, state: "solid", electroneg: 1.63, radius: 135, ionization: 650.9, melt: 1910, boil: 3407, density: 6.11, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 24, symbol: "Cr", name: "Chromium", mass: 51.996, category: "transition-metal", period: 4, group: 6, state: "solid", electroneg: 1.66, radius: 140, ionization: 652.9, melt: 1907, boil: 2671, density: 7.15, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 25, symbol: "Mn", name: "Manganese", mass: 54.938, category: "transition-metal", period: 4, group: 7, state: "solid", electroneg: 1.55, radius: 140, ionization: 717.3, melt: 1246, boil: 2061, density: 7.44, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 26, symbol: "Fe", name: "Iron", mass: 55.845, category: "transition-metal", period: 4, group: 8, state: "solid", electroneg: 1.83, radius: 140, ionization: 762.5, melt: 1538, boil: 2862, density: 7.874, econfig: "[Ar] 3d\u2076 4s\u00b2", discovered: "Ancient", discoverer: "Known since antiquity", summary: "Iron is a strong, magnetic transition metal that forms the core of the Earth and the backbone of global steel production.", uses: ["Steel and construction", "Tools and machinery", "Hemoglobin in blood", "Magnets and electronics"], facts: ["Makes up most of Earth's inner and outer core.", "Essential for oxygen transport in blood via hemoglobin.", "Most widely used metal on Earth by tonnage."] },
    { number: 27, symbol: "Co", name: "Cobalt", mass: 58.933, category: "transition-metal", period: 4, group: 9, state: "solid", electroneg: 1.88, radius: 135, ionization: 760.4, melt: 1495, boil: 2927, density: 8.9, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 28, symbol: "Ni", name: "Nickel", mass: 58.693, category: "transition-metal", period: 4, group: 10, state: "solid", electroneg: 1.91, radius: 135, ionization: 737.1, melt: 1455, boil: 2913, density: 8.908, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 29, symbol: "Cu", name: "Copper", mass: 63.546, category: "transition-metal", period: 4, group: 11, state: "solid", electroneg: 1.9, radius: 135, ionization: 745.5, melt: 1084.62, boil: 2562, density: 8.96, econfig: "[Ar] 3d\u00b9\u2070 4s\u00b9", discovered: "Ancient", discoverer: "Known since antiquity", summary: "Copper is a highly conductive, corrosion-resistant metal that has been used by humans for thousands of years, from ancient tools to modern wiring.", uses: ["Electrical wiring", "Plumbing pipes", "Alloys like bronze and brass", "Electronics and circuitry"], facts: ["One of the few metals with a natural reddish color.", "Excellent conductor of both heat and electricity.", "Antimicrobial surface properties."] },
    { number: 30, symbol: "Zn", name: "Zinc", mass: 65.38, category: "transition-metal", period: 4, group: 12, state: "solid", electroneg: 1.65, radius: 135, ionization: 906.4, melt: 419.53, boil: 907, density: 7.14, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 31, symbol: "Ga", name: "Gallium", mass: 69.723, category: "post-transition-metal", period: 4, group: 13, state: "solid", electroneg: 1.81, radius: 130, ionization: 578.8, melt: 29.76, boil: 2204, density: 5.91, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 32, symbol: "Ge", name: "Germanium", mass: 72.63, category: "metalloid", period: 4, group: 14, state: "solid", electroneg: 2.01, radius: 125, ionization: 762.2, melt: 938.25, boil: 2833, density: 5.323, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 33, symbol: "As", name: "Arsenic", mass: 74.922, category: "metalloid", period: 4, group: 15, state: "solid", electroneg: 2.18, radius: 115, ionization: 947.0, melt: 817, boil: 614, density: 5.727, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 34, symbol: "Se", name: "Selenium", mass: 78.971, category: "nonmetal", period: 4, group: 16, state: "solid", electroneg: 2.55, radius: 115, ionization: 941.0, melt: 221, boil: 685, density: 4.81, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 35, symbol: "Br", name: "Bromine", mass: 79.904, category: "halogen", period: 4, group: 17, state: "liquid", electroneg: 2.96, radius: 115, ionization: 1139.9, melt: -7.2, boil: 58.8, density: 3.122, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 36, symbol: "Kr", name: "Krypton", mass: 83.798, category: "noble-gas", period: 4, group: 18, state: "gas", electroneg: 3.0, radius: 88, ionization: 1350.8, melt: -157.36, boil: -153.22, density: 0.003749, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 37, symbol: "Rb", name: "Rubidium", mass: 85.468, category: "alkali-metal", period: 5, group: 1, state: "solid", electroneg: 0.82, radius: 235, ionization: 403.0, melt: 39.31, boil: 688, density: 1.532, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 38, symbol: "Sr", name: "Strontium", mass: 87.62, category: "alkaline-earth-metal", period: 5, group: 2, state: "solid", electroneg: 0.95, radius: 200, ionization: 549.5, melt: 777, boil: 1382, density: 2.64, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 39, symbol: "Y", name: "Yttrium", mass: 88.906, category: "transition-metal", period: 5, group: 3, state: "solid", electroneg: 1.22, radius: 180, ionization: 600, melt: 1526, boil: 3336, density: 4.472, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 40, symbol: "Zr", name: "Zirconium", mass: 91.224, category: "transition-metal", period: 5, group: 4, state: "solid", electroneg: 1.33, radius: 155, ionization: 640.1, melt: 1855, boil: 4409, density: 6.52, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 41, symbol: "Nb", name: "Niobium", mass: 92.906, category: "transition-metal", period: 5, group: 5, state: "solid", electroneg: 1.6, radius: 145, ionization: 652.1, melt: 2477, boil: 4744, density: 8.57, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 42, symbol: "Mo", name: "Molybdenum", mass: 95.95, category: "transition-metal", period: 5, group: 6, state: "solid", electroneg: 2.16, radius: 145, ionization: 684.3, melt: 2623, boil: 4639, density: 10.28, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 43, symbol: "Tc", name: "Technetium", mass: 98, category: "transition-metal", period: 5, group: 7, state: "solid", electroneg: 1.9, radius: 135, ionization: 702, melt: 2157, boil: 4265, density: 11.0, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 44, symbol: "Ru", name: "Ruthenium", mass: 101.07, category: "transition-metal", period: 5, group: 8, state: "solid", electroneg: 2.2, radius: 130, ionization: 710.2, melt: 2334, boil: 4150, density: 12.45, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 45, symbol: "Rh", name: "Rhodium", mass: 102.91, category: "transition-metal", period: 5, group: 9, state: "solid", electroneg: 2.28, radius: 135, ionization: 719.7, melt: 1964, boil: 3695, density: 12.41, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 46, symbol: "Pd", name: "Palladium", mass: 106.42, category: "transition-metal", period: 5, group: 10, state: "solid", electroneg: 2.2, radius: 140, ionization: 804.4, melt: 1554.9, boil: 2963, density: 12.02, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 47, symbol: "Ag", name: "Silver", mass: 107.87, category: "transition-metal", period: 5, group: 11, state: "solid", electroneg: 1.93, radius: 160, ionization: 731.0, melt: 961.78, boil: 2162, density: 10.49, econfig: "[Kr] 4d\u00b9\u2070 5s\u00b9", discovered: "Ancient", discoverer: "Known since antiquity", summary: "Silver is a lustrous precious metal with the highest electrical and thermal conductivity of any element, valued in jewelry and electronics alike.", uses: ["Jewelry and silverware", "Electrical contacts", "Photography (historically)", "Antibacterial coatings"], facts: ["Has the highest electrical conductivity of any element.", "Tarnishes when exposed to sulfur compounds.", "Used in coinage for millennia."] },
    { number: 48, symbol: "Cd", name: "Cadmium", mass: 112.41, category: "transition-metal", period: 5, group: 12, state: "solid", electroneg: 1.69, radius: 155, ionization: 867.8, melt: 321.07, boil: 767, density: 8.65, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 49, symbol: "In", name: "Indium", mass: 114.82, category: "post-transition-metal", period: 5, group: 13, state: "solid", electroneg: 1.78, radius: 155, ionization: 558.3, melt: 156.6, boil: 2072, density: 7.31, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 50, symbol: "Sn", name: "Tin", mass: 118.71, category: "post-transition-metal", period: 5, group: 14, state: "solid", electroneg: 1.96, radius: 145, ionization: 708.6, melt: 231.93, boil: 2602, density: 7.287, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 51, symbol: "Sb", name: "Antimony", mass: 121.76, category: "metalloid", period: 5, group: 15, state: "solid", electroneg: 2.05, radius: 145, ionization: 834.0, melt: 630.63, boil: 1587, density: 6.685, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 52, symbol: "Te", name: "Tellurium", mass: 127.6, category: "metalloid", period: 5, group: 16, state: "solid", electroneg: 2.1, radius: 140, ionization: 869.3, melt: 449.51, boil: 988, density: 6.232, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 53, symbol: "I", name: "Iodine", mass: 126.9, category: "halogen", period: 5, group: 17, state: "solid", electroneg: 2.66, radius: 140, ionization: 1008.4, melt: 113.7, boil: 184.3, density: 4.933, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 54, symbol: "Xe", name: "Xenon", mass: 131.29, category: "noble-gas", period: 5, group: 18, state: "gas", electroneg: 2.6, radius: 108, ionization: 1170.4, melt: -111.75, boil: -108.1, density: 0.005894, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 55, symbol: "Cs", name: "Caesium", mass: 132.91, category: "alkali-metal", period: 6, group: 1, state: "solid", electroneg: 0.79, radius: 260, ionization: 375.7, melt: 28.44, boil: 671, density: 1.873, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 56, symbol: "Ba", name: "Barium", mass: 137.33, category: "alkaline-earth-metal", period: 6, group: 2, state: "solid", electroneg: 0.89, radius: 215, ionization: 502.9, melt: 727, boil: 1897, density: 3.594, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 57, symbol: "La", name: "Lanthanum", mass: 138.91, category: "lanthanide", period: 6, group: 3, state: "solid", electroneg: 1.1, radius: 195, ionization: 538.1, melt: 920, boil: 3464, density: 6.145, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 58, symbol: "Ce", name: "Cerium", mass: 140.12, category: "lanthanide", period: 6, group: 3, state: "solid", electroneg: 1.12, radius: 185, ionization: 534.4, melt: 798, boil: 3443, density: 6.77, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 59, symbol: "Pr", name: "Praseodymium", mass: 140.91, category: "lanthanide", period: 6, group: 3, state: "solid", electroneg: 1.13, radius: 185, ionization: 527, melt: 931, boil: 3520, density: 6.77, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 60, symbol: "Nd", name: "Neodymium", mass: 144.24, category: "lanthanide", period: 6, group: 3, state: "solid", electroneg: 1.14, radius: 185, ionization: 533.1, melt: 1021, boil: 3074, density: 7.01, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 61, symbol: "Pm", name: "Promethium", mass: 145, category: "lanthanide", period: 6, group: 3, state: "solid", electroneg: null, radius: 185, ionization: 540, melt: 1042, boil: 3000, density: 7.26, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 62, symbol: "Sm", name: "Samarium", mass: 150.36, category: "lanthanide", period: 6, group: 3, state: "solid", electroneg: 1.17, radius: 185, ionization: 544.5, melt: 1074, boil: 1794, density: 7.52, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 63, symbol: "Eu", name: "Europium", mass: 151.96, category: "lanthanide", period: 6, group: 3, state: "solid", electroneg: null, radius: 185, ionization: 547.1, melt: 822, boil: 1529, density: 5.264, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 64, symbol: "Gd", name: "Gadolinium", mass: 157.25, category: "lanthanide", period: 6, group: 3, state: "solid", electroneg: 1.2, radius: 180, ionization: 593.4, melt: 1313, boil: 3273, density: 7.9, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 65, symbol: "Tb", name: "Terbium", mass: 158.93, category: "lanthanide", period: 6, group: 3, state: "solid", electroneg: null, radius: 175, ionization: 565.8, melt: 1356, boil: 3230, density: 8.23, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 66, symbol: "Dy", name: "Dysprosium", mass: 162.5, category: "lanthanide", period: 6, group: 3, state: "solid", electroneg: 1.22, radius: 175, ionization: 573.0, melt: 1412, boil: 2567, density: 8.55, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 67, symbol: "Ho", name: "Holmium", mass: 164.93, category: "lanthanide", period: 6, group: 3, state: "solid", electroneg: 1.23, radius: 175, ionization: 581.0, melt: 1474, boil: 2700, density: 8.8, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 68, symbol: "Er", name: "Erbium", mass: 167.26, category: "lanthanide", period: 6, group: 3, state: "solid", electroneg: 1.24, radius: 175, ionization: 589.3, melt: 1529, boil: 2868, density: 9.07, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 69, symbol: "Tm", name: "Thulium", mass: 168.93, category: "lanthanide", period: 6, group: 3, state: "solid", electroneg: 1.25, radius: 175, ionization: 596.7, melt: 1545, boil: 1950, density: 9.32, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 70, symbol: "Yb", name: "Ytterbium", mass: 173.05, category: "lanthanide", period: 6, group: 3, state: "solid", electroneg: null, radius: 175, ionization: 603.4, melt: 824, boil: 1196, density: 6.9, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 71, symbol: "Lu", name: "Lutetium", mass: 174.97, category: "lanthanide", period: 6, group: 3, state: "solid", electroneg: 1.27, radius: 175, ionization: 523.5, melt: 1652, boil: 3402, density: 9.84, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 72, symbol: "Hf", name: "Hafnium", mass: 178.49, category: "transition-metal", period: 6, group: 4, state: "solid", electroneg: 1.3, radius: 155, ionization: 658.5, melt: 2233, boil: 4603, density: 13.31, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 73, symbol: "Ta", name: "Tantalum", mass: 180.95, category: "transition-metal", period: 6, group: 5, state: "solid", electroneg: 1.5, radius: 145, ionization: 761.0, melt: 3017, boil: 5458, density: 16.65, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 74, symbol: "W", name: "Tungsten", mass: 183.84, category: "transition-metal", period: 6, group: 6, state: "solid", electroneg: 2.36, radius: 135, ionization: 770.0, melt: 3422, boil: 5555, density: 19.25, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 75, symbol: "Re", name: "Rhenium", mass: 186.21, category: "transition-metal", period: 6, group: 7, state: "solid", electroneg: 1.9, radius: 135, ionization: 760.0, melt: 3186, boil: 5596, density: 21.02, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 76, symbol: "Os", name: "Osmium", mass: 190.23, category: "transition-metal", period: 6, group: 8, state: "solid", electroneg: 2.2, radius: 130, ionization: 840.0, melt: 3033, boil: 5012, density: 22.59, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 77, symbol: "Ir", name: "Iridium", mass: 192.22, category: "transition-metal", period: 6, group: 9, state: "solid", electroneg: 2.2, radius: 135, ionization: 880.0, melt: 2446, boil: 4428, density: 22.56, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 78, symbol: "Pt", name: "Platinum", mass: 195.08, category: "transition-metal", period: 6, group: 10, state: "solid", electroneg: 2.28, radius: 135, ionization: 870.0, melt: 1768.3, boil: 3825, density: 21.45, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 79, symbol: "Au", name: "Gold", mass: 196.97, category: "transition-metal", period: 6, group: 11, state: "solid", electroneg: 2.54, radius: 135, ionization: 890.1, melt: 1064.18, boil: 2856, density: 19.3, econfig: "[Xe] 4f\u00b9\u2074 5d\u00b9\u2070 6s\u00b9", discovered: "Ancient", discoverer: "Known since antiquity", summary: "Gold is a dense, malleable precious metal prized throughout history for its resistance to corrosion and its use in currency and adornment.", uses: ["Jewelry", "Electronics connectors", "Currency reserves", "Dentistry"], facts: ["So malleable a single gram can be beaten into a sheet 1 square meter.", "Virtually immune to corrosion and tarnish.", "All the gold ever mined would fit in roughly three Olympic pools."] },
    { number: 80, symbol: "Hg", name: "Mercury", mass: 200.59, category: "transition-metal", period: 6, group: 12, state: "liquid", electroneg: 2.0, radius: 150, ionization: 1007.1, melt: -38.83, boil: 356.73, density: 13.534, econfig: "[Xe] 4f\u00b9\u2074 5d\u00b9\u2070 6s\u00b2", discovered: "Ancient", discoverer: "Known since antiquity", summary: "Mercury is the only metal that is liquid at room temperature, historically used in thermometers and now handled carefully due to toxicity.", uses: ["Thermometers (historically)", "Fluorescent lighting", "Dental amalgams", "Scientific instruments"], facts: ["The only metallic element liquid at room temperature.", "Highly toxic, leading to phase-out in many products.", "Named after the swift-moving Roman god."] },
    { number: 81, symbol: "Tl", name: "Thallium", mass: 204.38, category: "post-transition-metal", period: 6, group: 13, state: "solid", electroneg: 1.62, radius: 190, ionization: 589.4, melt: 304, boil: 1473, density: 11.85, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 82, symbol: "Pb", name: "Lead", mass: 207.2, category: "post-transition-metal", period: 6, group: 14, state: "solid", electroneg: 2.33, radius: 180, ionization: 715.6, melt: 327.46, boil: 1749, density: 11.34, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 83, symbol: "Bi", name: "Bismuth", mass: 208.98, category: "post-transition-metal", period: 6, group: 15, state: "solid", electroneg: 2.02, radius: 160, ionization: 703.0, melt: 271.4, boil: 1564, density: 9.78, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 84, symbol: "Po", name: "Polonium", mass: 209, category: "post-transition-metal", period: 6, group: 16, state: "solid", electroneg: 2.0, radius: 190, ionization: 812.1, melt: 254, boil: 962, density: 9.2, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 85, symbol: "At", name: "Astatine", mass: 210, category: "halogen", period: 6, group: 17, state: "solid", electroneg: 2.2, radius: null, ionization: 920, melt: 302, boil: 337, density: 7.0, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 86, symbol: "Rn", name: "Radon", mass: 222, category: "noble-gas", period: 6, group: 18, state: "gas", electroneg: 2.2, radius: null, ionization: 1037, melt: -71, boil: -61.7, density: 0.00973, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 87, symbol: "Fr", name: "Francium", mass: 223, category: "alkali-metal", period: 7, group: 1, state: "solid", electroneg: 0.7, radius: null, ionization: 380, melt: 27, boil: 677, density: 1.87, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 88, symbol: "Ra", name: "Radium", mass: 226, category: "alkaline-earth-metal", period: 7, group: 2, state: "solid", electroneg: 0.9, radius: 215, ionization: 509.3, melt: 700, boil: 1737, density: 5.5, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 89, symbol: "Ac", name: "Actinium", mass: 227, category: "actinide", period: 7, group: 3, state: "solid", electroneg: 1.1, radius: 195, ionization: 499, melt: 1050, boil: 3200, density: 10.07, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 90, symbol: "Th", name: "Thorium", mass: 232.04, category: "actinide", period: 7, group: 3, state: "solid", electroneg: 1.3, radius: 180, ionization: 608.5, melt: 1750, boil: 4788, density: 11.72, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 91, symbol: "Pa", name: "Protactinium", mass: 231.04, category: "actinide", period: 7, group: 3, state: "solid", electroneg: 1.5, radius: 180, ionization: 568, melt: 1568, boil: 4027, density: 15.37, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 92, symbol: "U", name: "Uranium", mass: 238.03, category: "actinide", period: 7, group: 3, state: "solid", electroneg: 1.38, radius: 175, ionization: 597.6, melt: 1132, boil: 4131, density: 19.05, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 93, symbol: "Np", name: "Neptunium", mass: 237, category: "actinide", period: 7, group: 3, state: "solid", electroneg: 1.36, radius: 175, ionization: 604.5, melt: 644, boil: 3902, density: 20.45, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 94, symbol: "Pu", name: "Plutonium", mass: 244, category: "actinide", period: 7, group: 3, state: "solid", electroneg: 1.28, radius: 175, ionization: 584.7, melt: 639, boil: 3228, density: 19.82, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 95, symbol: "Am", name: "Americium", mass: 243, category: "actinide", period: 7, group: 3, state: "solid", electroneg: 1.13, radius: 175, ionization: 578, melt: 1176, boil: 2011, density: 12.0, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 96, symbol: "Cm", name: "Curium", mass: 247, category: "actinide", period: 7, group: 3, state: "solid", electroneg: 1.28, radius: null, ionization: 581, melt: 1345, boil: 3110, density: 13.51, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 97, symbol: "Bk", name: "Berkelium", mass: 247, category: "actinide", period: 7, group: 3, state: "solid", electroneg: 1.3, radius: null, ionization: 601, melt: 1050, boil: null, density: 14.78, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 98, symbol: "Cf", name: "Californium", mass: 251, category: "actinide", period: 7, group: 3, state: "solid", electroneg: 1.3, radius: null, ionization: 608, melt: 900, boil: null, density: 15.1, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 99, symbol: "Es", name: "Einsteinium", mass: 252, category: "actinide", period: 7, group: 3, state: "solid", electroneg: 1.3, radius: null, ionization: 619, melt: 860, boil: null, density: 8.84, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 100, symbol: "Fm", name: "Fermium", mass: 257, category: "actinide", period: 7, group: 3, state: "solid", electroneg: 1.3, radius: null, ionization: 627, melt: 1527, boil: null, density: null, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 101, symbol: "Md", name: "Mendelevium", mass: 258, category: "actinide", period: 7, group: 3, state: "solid", electroneg: 1.3, radius: null, ionization: 635, melt: 828, boil: null, density: null, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 102, symbol: "No", name: "Nobelium", mass: 259, category: "actinide", period: 7, group: 3, state: "solid", electroneg: 1.3, radius: null, ionization: 642, melt: 830, boil: null, density: null, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 103, symbol: "Lr", name: "Lawrencium", mass: 266, category: "actinide", period: 7, group: 3, state: "solid", electroneg: null, radius: null, ionization: 470, melt: 1627, boil: null, density: null, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 104, symbol: "Rf", name: "Rutherfordium", mass: 267, category: "transition-metal", period: 7, group: 4, state: "solid", electroneg: null, radius: null, ionization: null, melt: null, boil: null, density: null, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 105, symbol: "Db", name: "Dubnium", mass: 268, category: "transition-metal", period: 7, group: 5, state: "solid", electroneg: null, radius: null, ionization: null, melt: null, boil: null, density: null, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 106, symbol: "Sg", name: "Seaborgium", mass: 269, category: "transition-metal", period: 7, group: 6, state: "solid", electroneg: null, radius: null, ionization: null, melt: null, boil: null, density: null, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 107, symbol: "Bh", name: "Bohrium", mass: 270, category: "transition-metal", period: 7, group: 7, state: "solid", electroneg: null, radius: null, ionization: null, melt: null, boil: null, density: null, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 108, symbol: "Hs", name: "Hassium", mass: 269, category: "transition-metal", period: 7, group: 8, state: "solid", electroneg: null, radius: null, ionization: null, melt: null, boil: null, density: null, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 109, symbol: "Mt", name: "Meitnerium", mass: 278, category: "transition-metal", period: 7, group: 9, state: "solid", electroneg: null, radius: null, ionization: null, melt: null, boil: null, density: null, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 110, symbol: "Ds", name: "Darmstadtium", mass: 281, category: "transition-metal", period: 7, group: 10, state: "solid", electroneg: null, radius: null, ionization: null, melt: null, boil: null, density: null, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 111, symbol: "Rg", name: "Roentgenium", mass: 282, category: "transition-metal", period: 7, group: 11, state: "solid", electroneg: null, radius: null, ionization: null, melt: null, boil: null, density: null, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 112, symbol: "Cn", name: "Copernicium", mass: 285, category: "transition-metal", period: 7, group: 12, state: "solid", electroneg: null, radius: null, ionization: null, melt: null, boil: null, density: null, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 113, symbol: "Nh", name: "Nihonium", mass: 286, category: "post-transition-metal", period: 7, group: 13, state: "solid", electroneg: null, radius: null, ionization: null, melt: null, boil: null, density: null, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 114, symbol: "Fl", name: "Flerovium", mass: 289, category: "post-transition-metal", period: 7, group: 14, state: "solid", electroneg: null, radius: null, ionization: null, melt: null, boil: null, density: null, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 115, symbol: "Mc", name: "Moscovium", mass: 290, category: "post-transition-metal", period: 7, group: 15, state: "solid", electroneg: null, radius: null, ionization: null, melt: null, boil: null, density: null, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 116, symbol: "Lv", name: "Livermorium", mass: 293, category: "post-transition-metal", period: 7, group: 16, state: "solid", electroneg: null, radius: null, ionization: null, melt: null, boil: null, density: null, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 117, symbol: "Ts", name: "Tennessine", mass: 294, category: "halogen", period: 7, group: 17, state: "solid", electroneg: null, radius: null, ionization: null, melt: null, boil: null, density: null, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
    { number: 118, symbol: "Og", name: "Oganesson", mass: 294, category: "noble-gas", period: 7, group: 18, state: "gas", electroneg: null, radius: null, ionization: null, melt: null, boil: null, density: null, econfig: null, discovered: null, discoverer: null, summary: null, uses: null, facts: null },
];

const CATEGORY_LABELS = {
    "alkali-metal": "Alkali Metal",
    "alkaline-earth-metal": "Alkaline Earth Metal",
    "transition-metal": "Transition Metal",
    "post-transition-metal": "Post-Transition Metal",
    "metalloid": "Metalloid",
    "nonmetal": "Nonmetal",
    "halogen": "Halogen",
    "noble-gas": "Noble Gas",
    "lanthanide": "Lanthanide",
    "actinide": "Actinide"
};

const FILTER_GROUPS = {
    all: null,
    metal: ["alkali-metal", "alkaline-earth-metal", "transition-metal", "post-transition-metal"],
    nonmetal: ["nonmetal"],
    metalloid: ["metalloid"],
    "noble-gas": ["noble-gas"],
    halogen: ["halogen"],
    lanthanide: ["lanthanide"],
    actinide: ["actinide"]
};

const QUIZ_QUESTIONS = [
    { q: "Which element has the atomic number 8?", options: ["Nitrogen", "Oxygen", "Carbon", "Fluorine"], answer: 1 },
    { q: "What is the chemical symbol for Gold?", options: ["Ag", "Go", "Au", "Gd"], answer: 2 },
    { q: "Which of these is a noble gas?", options: ["Chlorine", "Neon", "Sodium", "Sulfur"], answer: 1 },
    { q: "What is the most abundant element in the universe?", options: ["Oxygen", "Carbon", "Helium", "Hydrogen"], answer: 3 },
    { q: "Which element is liquid at room temperature (besides bromine)?", options: ["Mercury", "Iron", "Lead", "Zinc"], answer: 0 },
    { q: "Iron belongs to which category of elements?", options: ["Alkali Metal", "Transition Metal", "Metalloid", "Halogen"], answer: 1 },
    { q: "What is the atomic number of Carbon?", options: ["4", "6", "8", "12"], answer: 1 },
    { q: "Which element has the chemical symbol 'Na'?", options: ["Nitrogen", "Neon", "Sodium", "Nickel"], answer: 2 },
    { q: "Which of these elements is a halogen?", options: ["Argon", "Chlorine", "Calcium", "Chromium"], answer: 1 },
    { q: "What is the approximate electronegativity of Fluorine on the Pauling scale?", options: ["1.0", "2.2", "3.0", "4.0"], answer: 3 }
];

// periodic table making
function gridPositionFor(el) {
    if (el.category === "lanthanide") return { row: 9, col: (el.number - 57) + 3 };
    if (el.category === "actinide") return { row: 10, col: (el.number - 89) + 3 };
    return { row: el.period, col: el.group };
}

function buildTile(el, opts = {}) {
    const tile = document.createElement("button");

    tile.className = `el-tile cat-${el.category}`;

    tile.dataset.number = el.number;
    tile.dataset.period = el.period;

    tile.setAttribute(
        "aria-label",
        `${el.name}, atomic number ${el.number}`
    );

    tile.innerHTML = `
        <span class="el-tile__num">${el.number}</span>
        <span class="el-tile__sym">${el.symbol}</span>
        <span class="el-tile__name">${el.name}</span>
    `;

    tile.addEventListener("click", () => {
        showView("element", { elementNumber: el.number });
    });

    const pos = gridPositionFor(el);
    tile.style.gridRow = pos.row;
    tile.style.gridColumn = pos.col;

    return tile;
}
function renderFullPeriodicGrid(container) {
    container.innerHTML = "";
    ELEMENTS.forEach(el => {
        const tile = buildTile(el);
        container.appendChild(tile);
    });
    observeTiles(container);
}

// Home showcase: smaller preview, still full 118 for the "assembling" effect
function renderShowcaseTable() {
    const container = document.getElementById("showcaseTable");
    renderFullPeriodicGrid(container);
}

let currentFilter = "all";
function renderExploreTable() {
    const container = document.getElementById("periodicTable");
    if (!container.dataset.built) {
        renderFullPeriodicGrid(container);
        container.dataset.built = "true";
    }
    applyExploreFilters();
}

function applyExploreFilters() {
    const container = document.getElementById("periodicTable");
    const tiles = container.querySelectorAll(".el-tile");
    let visibleCount = 0;
    tiles.forEach(tile => {
        const el = getElement(Number(tile.dataset.number));
        const allowedCats = FILTER_GROUPS[currentFilter];
        const matchesFilter = !allowedCats || allowedCats.includes(el.category);
        const matchesQuery = !query ||
            el.name.toLowerCase().includes(query) ||
            el.symbol.toLowerCase() === query ||
            el.symbol.toLowerCase().startsWith(query) ||
            String(el.number) === query;
        const visible = matchesFilter && matchesQuery;
        tile.classList.toggle("el-tile--dim", !visible);
        if (visible) visibleCount++;
    });
    document.getElementById("exploreCount").textContent = `Showing ${visibleCount} of 118 elements`;
}

// hero
function buildHeroParticles() {
    const container = document.getElementById("heroParticles");
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const count = prefersReduced ? 0 : 24;
    for (let i = 0; i < count; i++) {
        const p = document.createElement("span");
        p.className = "hero__particle";
        p.style.left = Math.random() * 100 + "%";
        p.style.top = Math.random() * 100 + "%";
        p.style.animationDuration = (6 + Math.random() * 8) + "s";
        p.style.animationDelay = (Math.random() * 6) + "s";
        container.appendChild(p);
    }
}

let revealObserver;
function initRevealObserver() {
    revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15, rootMargin: "0px 0px -60px 0px" });

    document.querySelectorAll("[data-reveal]").forEach(el => revealObserver.observe(el));
}

function refreshRevealObserver() {
    if (!revealObserver) return;
    document.querySelectorAll("[data-reveal]:not(.is-visible)").forEach(el => revealObserver.observe(el));
    document.querySelectorAll("[data-reveal-child]:not(.is-visible)").forEach(el => revealObserver.observe(el));
}

function observeTiles(container) {
    const tileObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, idx) => {
            if (entry.isIntersecting) {
                const num = Number(entry.target.dataset.number);
                setTimeout(() => entry.target.classList.add("is-visible"), (num % 24) * 18);
                tileObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.05 });
    container.querySelectorAll(".el-tile").forEach(tile => tileObserver.observe(tile));
}

function triggerHeroReveal() {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.querySelectorAll(".reveal-item").forEach(el => {
        const delay = prefersReduced ? 0 : Number(el.dataset.delay || 0) * 220 + 2000;
        setTimeout(() => el.classList.add("is-visible"), delay);
    });
}

function initFeatureCardReveal() {
    const cards = document.querySelectorAll("[data-reveal-child]");
    const obs = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => entry.target.classList.add("is-visible"), i * 90);
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });
    cards.forEach(c => obs.observe(c));
}

// navigation and routing
const views = document.querySelectorAll(".view");
const navLinks = document.querySelectorAll(".navbar__link, .drawer__link, [data-view]");
let currentView = "home";
let lastElementNumber = 8;

function showView(name, opts = {}) {
    views.forEach(v => v.classList.toggle("is-active", v.dataset.viewPanel === name));
    currentView = name;
    document.querySelectorAll(".navbar__link").forEach(l => l.classList.toggle("is-active", l.dataset.view === name || (name === "element" && l.dataset.view === "explore")));
    updateNavIndicator();
    window.scrollTo({ top: 0, behavior: "auto" });

    if (name === "element" && opts.elementNumber) {
        lastElementNumber = opts.elementNumber;
        renderElementDetail(opts.elementNumber);
        addRecentlyExplored(opts.elementNumber);
    }
    if (name === "explore") renderExploreTable();
    if (name === "compare") initCompareView();
    if (name === "visualize") renderVisualizeChart(currentVisProp);
    if (name === "quiz") startQuiz();
    if (name === "learn") renderLearnTopic(currentLearnTopic);
    if (name === "collection") renderCollection();

    refreshRevealObserver();
}

document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-view]");
    if (!trigger) return;
    e.preventDefault();
    const viewName = trigger.dataset.view;
    const elNum = trigger.dataset.element ? Number(trigger.dataset.element) : (viewName === "element" ? lastElementNumber : undefined);
    showView(viewName, { elementNumber: elNum });
});

/* ---------------- 4. NAVBAR SCROLL + INDICATOR ---------------- */
const navbar = document.getElementById("navbar");
const navIndicator = document.getElementById("navIndicator");

window.addEventListener("scroll", () => {
    navbar.classList.toggle("is-scrolled", window.scrollY > 12);
}, { passive: true });

function updateNavIndicator() {
    const active = document.querySelector(".navbar__link.is-active");
    if (!active || !navIndicator) return;
    const linkRect = active.getBoundingClientRect();
    const parentRect = active.parentElement.getBoundingClientRect();
    navIndicator.style.width = linkRect.width + "px";
    navIndicator.style.transform = `translateX(${linkRect.left - parentRect.left}px)`;
}
window.addEventListener("resize", updateNavIndicator);


// main
document.addEventListener("DOMContentLoaded", () => {
    renderShowcaseTable();
    buildHeroParticles();
    triggerHeroReveal();
    initRevealObserver();
    initFeatureCardReveal();
    updateNavIndicator();
});
