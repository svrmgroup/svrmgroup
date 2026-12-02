import { describe, expect, it } from "vitest";
import { calculateProfit } from "./profitCalculator";

describe("profit calculator", () => {
  it("subtracts expenses from revenue and calculates margin on revenue", () => {
    expect(calculateProfit(10000, 7500)).toEqual({ profit: 2500, margin: 25 });
  });
  it("shows a loss without hiding negative profit", () => {
    expect(calculateProfit(1000, 1500)).toEqual({ profit: -500, margin: -50 });
  });
  it("does not divide by zero when there is no revenue", () => {
    expect(calculateProfit(0, 500)).toEqual({ profit: -500, margin: null });
  });
  it("rejects invalid or negative amounts", () => {
    expect(calculateProfit(-1, 0)).toBeNull();
    expect(calculateProfit(10, -1)).toBeNull();
    expect(calculateProfit(Infinity, 1)).toBeNull();
    expect(calculateProfit(10, NaN)).toBeNull();
  });
});