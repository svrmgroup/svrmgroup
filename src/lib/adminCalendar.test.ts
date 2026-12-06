import { describe, expect, it } from "vitest";
import { isUpcomingWork, workBookingDateKeys } from "./adminCalendar";

const booking = {
  start_date: "2026-12-10",
  end_date: "2026-12-12",
  status: "deposit_paid",
};

describe("upcoming calendar work", () => {
  it("includes future paid work", () => {
    expect(isUpcomingWork(booking, "2026-12-06")).toBe(true);
  });

  it("includes future unpaid work so it is not forgotten", () => {
    expect(isUpcomingWork({ ...booking, status: "draft" }, "2026-12-06")).toBe(true);
  });

  it("includes work already underway", () => {
    expect(isUpcomingWork({ ...booking, start_date: "2026-12-01" }, "2026-12-06")).toBe(true);
  });

  it("excludes cancelled and completed work", () => {
    expect(isUpcomingWork({ ...booking, status: "cancelled" }, "2026-12-06")).toBe(false);
    expect(isUpcomingWork({ ...booking, status: "completed" }, "2026-12-06")).toBe(false);
  });

  it("excludes work whose final day has passed", () => {
    expect(isUpcomingWork(booking, "2026-12-13")).toBe(false);
  });

  it("uses the start date when no end date is stored", () => {
    expect(isUpcomingWork({ ...booking, end_date: null }, "2026-12-10")).toBe(true);
    expect(isUpcomingWork({ ...booking, end_date: null }, "2026-12-11")).toBe(false);
  });

  it("excludes bookings without a work date", () => {
    expect(isUpcomingWork({ ...booking, start_date: null }, "2026-12-06")).toBe(false);
  });
});

describe("work booking calendar dates", () => {
  it("places multi-day work on every scheduled day", () => {
    expect(workBookingDateKeys(booking)).toEqual(["2026-12-10", "2026-12-11", "2026-12-12"]);
  });

  it("places single-day work on its start date", () => {
    expect(workBookingDateKeys({ ...booking, end_date: null })).toEqual(["2026-12-10"]);
  });
});
