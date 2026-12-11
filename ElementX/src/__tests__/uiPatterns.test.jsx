import { render, screen, fireEvent } from "@testing-library/react";
import { THEMES } from "../data/themes.js";
import { ThemeProvider } from "../context/ThemeContext.jsx";
import { ToastProvider, useToast } from "../context/ToastContext.jsx";
import Tabs from "../components/common/Tabs.jsx";
import Dropdown from "../components/common/Dropdown.jsx";
import Pagination from "../components/common/Pagination.jsx";
import FlashcardsPage from "../components/pages/FlashcardsPage.jsx";
import QuizPage from "../components/pages/QuizPage.jsx";

const T = THEMES.dark;

function ToastHarness() {
  const { showToast } = useToast();
  return (
    <button type="button" onClick={() => showToast("Compound saved!", "success")}>
      Trigger Toast
    </button>
  );
}

describe("Reusable UI Patterns (Tabs, Dropdown, Pagination, Toast, Flashcards filter)", () => {
  test("Tabs switch active panel on click", () => {
    render(
      <Tabs
        T={T}
        tabs={[
          { id: "one", label: "First Tab", content: <p>First panel body</p> },
          { id: "two", label: "Second Tab", content: <p>Second panel body</p> },
        ]}
      />
    );

    expect(screen.getByText("First panel body")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("tab", { name: "Second Tab" }));
    expect(screen.getByText("Second panel body")).toBeInTheDocument();
  });

  test("Dropdown opens menu and calls onChange on selection", () => {
    const onChange = jest.fn();
    render(
      <Dropdown
        T={T}
        label="Sort"
        value="a"
        options={[
          { value: "a", label: "Name A–Z" },
          { value: "b", label: "Price Low–High" },
        ]}
        onChange={onChange}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "Sort" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Price Low–High" }));
    expect(onChange).toHaveBeenCalledWith("b");
  });

  test("Pagination calls onPageChange when clicking Next or page number", () => {
    const onPageChange = jest.fn();
    render(
      <Pagination
        T={T}
        page={1}
        totalPages={3}
        totalItems={15}
        pageSize={6}
        onPageChange={onPageChange}
      />
    );

    expect(screen.getByText("Showing 1–6 of 15")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Next page" }));
    expect(onPageChange).toHaveBeenCalledWith(2);
    fireEvent.click(screen.getByRole("button", { name: "3" }));
    expect(onPageChange).toHaveBeenCalledWith(3);
  });

  test("ToastProvider shows and dismisses notifications", () => {
    render(
      <ThemeProvider>
        <ToastProvider>
          <ToastHarness />
        </ToastProvider>
      </ThemeProvider>
    );

    fireEvent.click(screen.getByRole("button", { name: "Trigger Toast" }));
    expect(screen.getByRole("status")).toHaveTextContent("Compound saved!");
    fireEvent.click(screen.getByRole("button", { name: "Dismiss notification" }));
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });

  test("FlashcardsPage filters deck by category when category pill is clicked", () => {
    render(
      <ThemeProvider>
        <FlashcardsPage />
      </ThemeProvider>
    );

    expect(screen.getByText("Card 1 / 118")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Noble Gas/i }));
    expect(screen.getByText("Card 1 / 7")).toBeInTheDocument();
  });

  test("QuizPage displays and clears recent quiz history", () => {
    localStorage.setItem(
      "elementx.quizHistory",
      JSON.stringify([
        { id: 1, category: "Symbols & Elements", score: 4, total: 5, durationMs: 25000 },
      ])
    );
    render(
      <ThemeProvider>
        <QuizPage />
      </ThemeProvider>
    );
    expect(screen.getByText("Recent Attempts")).toBeInTheDocument();
    expect(screen.getByText("4/5 (80%)")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Clear history" }));
    expect(screen.queryByText("Recent Attempts")).not.toBeInTheDocument();
  });
});
