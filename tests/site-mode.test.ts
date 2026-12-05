import { afterEach, describe, expect, it, vi } from "vitest";
import { isDemo } from "@/lib/site-mode";

afterEach(() => vi.unstubAllEnvs());

describe("isDemo", () => {
  it("vaut vrai par défaut", () => {
    vi.stubEnv("SITE_MODE", undefined);
    expect(isDemo()).toBe(true);
  });
  it("vaut vrai pour toute valeur autre que production", () => {
    vi.stubEnv("SITE_MODE", "demo");
    expect(isDemo()).toBe(true);
  });
  it("vaut faux en production", () => {
    vi.stubEnv("SITE_MODE", "production");
    expect(isDemo()).toBe(false);
  });
});
