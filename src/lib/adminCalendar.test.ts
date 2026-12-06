import { describe, expect, it } from "vitest";
import { isUpcomingPaidWork, paidBookingDateKeys } from "./adminCalendar";

const booking = {
  start_date: "2026-12-10",
  end_date: "2026-12-12",
  amount_paid: 1,
  status: "deposit_paid",
};

describe("upcoming paid calendar work", () => {
  it("includes future work when any amount has been paid", () => {
    expect(isUpcomingPaidWork(booking, "2026-12-06")).toBe(true);
  });

  it("includes paid work already underway", () => {
    expect(isUpcomingPaidWork({ ...booking, start_date: "2026-12-01" }, "2026-12-06")).toBe(true);
  });

  it("excludes unpaid work", () => {
    expect(isUpcomingPaidWork({ ...booking, amount_paid: 0 }, "2026-12-06")).toBe(false);
  });

  it("excludes cancelled and completed work", () => {
    expect(isUpcomingPaidWork({ ...booking, status: "cancelled" }, "2026-12-06")).toBe(false);
    expect(isUpcomingPaidWork({ ...booking, status: "completed" }, "2026-12-06")).toBe(false);
  });

  it("excludes work whose final day has passed", () => {
    expect(isUpcomingPaidWork(booking, "2026-12-13")).toBe(false);
  });

  it("uses the start date when no end date is stored", () => {
    expect(isUpcomingPaidWork({ ...booking, end_date: null }, "2026-12-10")).toBe(true);
    expect(isUpcomingPaidWork({ ...booking, end_date: null }, "2026-12-11")).toBe(false);
  });
});

describe("paid booking calendar dates", () => {
  it("places multi-day work on every scheduled day", () => {
    expect(paidBookingDateKeys(booking)).toEqual(["2026-12-10", "2026-12-11", "2026-12-12"]);
  });

  it("places single-day work on its start date", () => {
    expect(paidBookingDateKeys({ ...booking, end_date: null })).toEqual(["2026-12-10"]);
  });
});
