import { describe, it, expect } from "vitest";
import { validateStayDates, validateGuestCount } from "@/lib/booking-validation";

describe("validateStayDates", () => {
  it("rejects a checkout on or before checkin", () => {
    const checkIn = new Date("2026-12-10");
    const checkOut = new Date("2026-12-10");
    expect(validateStayDates(checkIn, checkOut)).not.toBeNull();
  });
  it("rejects a checkin in the past", () => {
    const checkIn = new Date("2020-01-01");
    const checkOut = new Date("2020-01-02");
    expect(validateStayDates(checkIn, checkOut)).not.toBeNull();
  });
  it("accepts a valid future range", () => {
    const checkIn = new Date(Date.now() + 86400000 * 30);
    const checkOut = new Date(Date.now() + 86400000 * 33);
    expect(validateStayDates(checkIn, checkOut)).toBeNull();
  });
});

describe("validateGuestCount", () => {
  it("rejects zero guests", () => {
    expect(validateGuestCount(0, 4)).not.toBeNull();
  });
  it("rejects a count above the pavilion max", () => {
    expect(validateGuestCount(6, 4)).not.toBeNull();
  });
  it("accepts a count within range", () => {
    expect(validateGuestCount(2, 4)).toBeNull();
  });
});
