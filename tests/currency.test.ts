import { describe, it, expect } from "vitest";
import { convertPrice, formatPrice } from "@/lib/currency";

describe("convertPrice", () => {
  it("returns the same amount when target is XOF", () => {
    expect(convertPrice(100000, "XOF")).toBe(100000);
  });
  it("converts XOF to EUR using the fixed peg rate", () => {
    expect(convertPrice(655957, "EUR")).toBeCloseTo(1000, 0);
  });
  it("converts XOF to USD", () => {
    expect(convertPrice(600000, "USD")).toBeGreaterThan(0);
  });
});

describe("formatPrice", () => {
  it("formats XOF with no decimals and the FCFA suffix", () => {
    expect(formatPrice(150000, "XOF")).toBe("150 000 FCFA");
  });
  it("formats EUR with the euro sign", () => {
    expect(formatPrice(228, "EUR")).toBe("228 €");
  });
  it("formats USD with the dollar sign", () => {
    expect(formatPrice(250, "USD")).toBe("250 $");
  });
});
