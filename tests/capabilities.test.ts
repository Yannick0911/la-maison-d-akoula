import { describe, expect, it } from "vitest";
import { canRunLagoon, isSoftwareRenderer, MIN_WEBGL_WIDTH } from "@/lib/capabilities";

const desktop = { webgl: true, reducedMotion: false, finePointer: true, width: 1440 };

describe("canRunLagoon", () => {
  it("autorise la 3D sur un bureau capable", () => {
    expect(canRunLagoon(desktop)).toBe(true);
  });
  it("refuse sous la largeur bureau (390 px)", () => {
    expect(canRunLagoon({ ...desktop, width: 390 })).toBe(false);
    expect(canRunLagoon({ ...desktop, width: MIN_WEBGL_WIDTH - 1 })).toBe(false);
  });
  it("refuse sans WebGL, en mouvement réduit ou au doigt", () => {
    expect(canRunLagoon({ ...desktop, webgl: false })).toBe(false);
    expect(canRunLagoon({ ...desktop, reducedMotion: true })).toBe(false);
    expect(canRunLagoon({ ...desktop, finePointer: false })).toBe(false);
  });
});

describe("isSoftwareRenderer", () => {
  it("reconnaît les moteurs logiciels", () => {
    expect(isSoftwareRenderer("ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device))")).toBe(true);
    expect(isSoftwareRenderer("llvmpipe (LLVM 15.0.7, 256 bits)")).toBe(true);
    expect(isSoftwareRenderer("ANGLE (Intel, Mesa Intel(R) UHD Graphics 620)")).toBe(false);
  });
});
