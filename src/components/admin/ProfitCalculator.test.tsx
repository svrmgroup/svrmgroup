import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ProfitCalculator from "./ProfitCalculator";

describe("admin profit calculation flow", () => {
  it("updates an estimate from entered amounts and resets it", () => {
    render(<ProfitCalculator />);
    fireEvent.change(screen.getByLabelText("Revenue"), { target: { value: "10000" } });
    fireEvent.change(screen.getByLabelText("Total expenses"), { target: { value: "7500" } });
    const results = document.querySelector('[aria-live="polite"]');
    expect(results?.textContent).toContain("2,500.00");
    expect(results?.textContent).toContain("25.00%");
    fireEvent.click(screen.getByRole("button", { name: "Reset profit calculator" }));
    expect(screen.getByLabelText("Revenue")).toHaveValue(null);
    expect(screen.getByLabelText("Total expenses")).toHaveValue(null);
    expect(results?.textContent).toContain("0.00");
    expect(results?.textContent).not.toContain("25.00%");
  });
});