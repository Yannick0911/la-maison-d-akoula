import { describe, it, expect } from "vitest";
import { waHref, telHref, mailtoHref } from "@/lib/contact";

describe("waHref", () => {
  it("builds a wa.me link from a formatted number", () => {
    expect(waHref("+225 07 79 49 34 79")).toBe("https://wa.me/2250779493479");
  });
  it("strips dots, dashes and parentheses", () => {
    expect(waHref("(+225) 07.79-49.34.79")).toBe("https://wa.me/2250779493479");
  });
  it("encodes the prefilled text", () => {
    expect(waHref("+2250779493479", "Bonjour & merci ? é")).toBe(
      "https://wa.me/2250779493479?text=Bonjour%20%26%20merci%20%3F%20%C3%A9"
    );
  });
  it("returns null for an empty target", () => {
    expect(waHref("")).toBeNull();
    expect(waHref(null)).toBeNull();
    expect(waHref(undefined)).toBeNull();
  });
  it("returns null for a malformed number", () => {
    expect(waHref("1234567")).toBeNull();
    expect(waHref("1234567890123456")).toBeNull();
    expect(waHref("07 79 AB 34 79")).toBeNull();
  });
});

describe("telHref", () => {
  it("builds a tel: link with a leading +", () => {
    expect(telHref("+225 07 79 49 34 79")).toBe("tel:+2250779493479");
  });
  it("returns null for an empty or malformed target", () => {
    expect(telHref("")).toBeNull();
    expect(telHref(null)).toBeNull();
    expect(telHref("abc")).toBeNull();
  });
});

describe("mailtoHref", () => {
  it("builds a mailto: link", () => {
    expect(mailtoHref("contact@akoula.ci")).toBe("mailto:contact@akoula.ci");
  });
  it("encodes subject and body", () => {
    expect(mailtoHref("contact@akoula.ci", "Séjour & dîner", "Ligne 1\nLigne 2")).toBe(
      "mailto:contact@akoula.ci?subject=S%C3%A9jour%20%26%20d%C3%AEner&body=Ligne%201%0ALigne%202"
    );
  });
  it("returns null for an empty or malformed address", () => {
    expect(mailtoHref("")).toBeNull();
    expect(mailtoHref(undefined)).toBeNull();
    expect(mailtoHref("contact@akoula")).toBeNull();
    expect(mailtoHref("con tact@akoula.ci")).toBeNull();
  });
});
