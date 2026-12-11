import { render, screen, fireEvent } from "@testing-library/react";
import { THEMES } from "../data/themes.js";
import { ThemeProvider } from "../context/ThemeContext.jsx";
import { balanceEquation } from "../utils/balanceEquation.js";
import ToolsPage from "../components/pages/ToolsPage.jsx";
import EquationBalancer from "../components/tools/EquationBalancer.jsx";
import PercentComposition from "../components/tools/PercentComposition.jsx";
import SolubilityTable from "../components/tools/SolubilityTable.jsx";
import MolarityCalculator from "../components/tools/MolarityCalculator.jsx";
import DilutionCalculator from "../components/tools/DilutionCalculator.jsx";
import OrbitalAtlas from "../components/tools/OrbitalAtlas.jsx";

const T = THEMES.dark;

describe("Chemistry Tools (All 7 Tools Working)", () => {
  test("balanceEquation balances simple and complex equations accurately", () => {
    expect(balanceEquation("Fe + O2 -> Fe2O3").balancedString).toBe("4Fe + 3O2 -> 2Fe2O3");
    expect(balanceEquation("CH4 + O2 -> CO2 + H2O").balancedString).toBe("CH4 + 2O2 -> CO2 + 2H2O");
    expect(balanceEquation("Ca(OH)2 + H3PO4 -> Ca3(PO4)2 + H2O").balancedString).toBe(
      "3Ca(OH)2 + 2H3PO4 -> Ca3(PO4)2 + 6H2O"
    );
  });

  test("EquationBalancer updates balanced output dynamically", () => {
    render(<EquationBalancer T={T} />);
    fireEvent.change(screen.getByLabelText("Chemical equation"), {
      target: { value: "H2 + O2 -> H2O" },
    });
    expect(screen.getByText("2H2 + O2 -> 2H2O")).toBeInTheDocument();
  });

  test("PercentComposition computes element mass percentages", () => {
    render(<PercentComposition T={T} />);
    fireEvent.change(screen.getByLabelText("Percent composition formula"), {
      target: { value: "H2O" },
    });
    expect(screen.getByText("11.19%")).toBeInTheDocument();
    expect(screen.getByText("88.81%")).toBeInTheDocument();
  });

  test("SolubilityTable evaluates soluble vs insoluble ionic pairs", () => {
    render(<SolubilityTable T={T} />);
    expect(screen.getByText("Insoluble")).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Cation (+)"), { target: { value: "Na+" } });
    expect(screen.getByText("Soluble")).toBeInTheDocument();
  });

  test("MolarityCalculator computes molarity from mass and volume", () => {
    render(<MolarityCalculator T={T} />);
    // Default: 5.844 g NaCl (58.44 g/mol -> 0.1 mol) in 500 mL (0.5 L) => 0.2000 M
    expect(screen.getByText("0.2000 M")).toBeInTheDocument();
  });

  test("DilutionCalculator solves C1V1 = C2V2", () => {
    render(<DilutionCalculator T={T} />);
    // Default: C1=2.0, C2=0.5, V2=200 -> V1 = 50.000 mL
    expect(screen.getByText("50.000 mL")).toBeInTheDocument();
  });

  test("OrbitalAtlas switches between s, p, d, f subshells", () => {
    render(<OrbitalAtlas T={T} />);
    expect(screen.getByText("s-Orbital (Sharp)")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "d" }));
    expect(screen.getByText("d-Orbital (Diffuse)")).toBeInTheDocument();
    expect(screen.getByText("Max 10 e⁻")).toBeInTheDocument();
  });

  test("ToolsPage renders all 7 live tools and filters by group", () => {
    render(
      <ThemeProvider>
        <ToolsPage />
      </ThemeProvider>
    );
    expect(screen.getByText("Molar Mass Calculator")).toBeInTheDocument();
    expect(screen.getByText("Equation Balancer")).toBeInTheDocument();
    expect(screen.getByText("Percent Composition")).toBeInTheDocument();
    expect(screen.getByText("Molarity Calculator")).toBeInTheDocument();
    expect(screen.getByText("Dilution Calculator")).toBeInTheDocument();
    expect(screen.getByText("Solubility Table")).toBeInTheDocument();
    expect(screen.getByText("SPDF Orbital Atlas")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Atomic Structure" }));
    expect(screen.getByText("SPDF Orbital Atlas")).toBeInTheDocument();
    expect(screen.queryByText("Dilution Calculator")).not.toBeInTheDocument();
  });
});
