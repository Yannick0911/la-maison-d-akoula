// Garde 3D (P7), alignée sur ExperienceGate/capabilities de Koffi : three ne se charge que sur
// un bureau capable ; partout ailleurs, la photo du hero reste seule.
import { prefersReducedMotion } from "@/lib/motion";

export type WebGLEnvironment = {
  webgl: boolean;
  reducedMotion: boolean;
  finePointer: boolean;
  width: number;
};

export const MIN_WEBGL_WIDTH = 900;

export function canRunLagoon(env: WebGLEnvironment): boolean {
  return env.webgl && !env.reducedMotion && env.finePointer && env.width >= MIN_WEBGL_WIDTH;
}

/** Moteur WebGL logiciel (GPU absent ou bloqué) : un shader rendu par le processeur est pire que la photo. */
export function isSoftwareRenderer(renderer: string): boolean {
  return /swiftshader|llvmpipe|softpipe/i.test(renderer);
}

function hasHardwareWebGL(): boolean {
  try {
    const gl = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
    if (!gl) return false;
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
    gl.getExtension("WEBGL_lose_context")?.loseContext(); // ne garde pas un contexte de sonde ouvert
    return !isSoftwareRenderer(renderer);
  } catch {
    return false;
  }
}

export function readWebGLEnvironment(): WebGLEnvironment {
  return {
    webgl: hasHardwareWebGL(),
    reducedMotion: prefersReducedMotion(),
    finePointer: window.matchMedia("(pointer: fine)").matches,
    width: window.innerWidth,
  };
}
