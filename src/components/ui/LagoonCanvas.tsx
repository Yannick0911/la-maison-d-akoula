"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";
import { prefersReducedMotion } from "@/lib/motion";

// Three.js ne part dans un chunk séparé que s'il est réellement utilisé (règle 40).
const LagoonWater = dynamic(() => import("./LagoonWater"), { ssr: false });

const emptySubscribe = () => () => {};

let wanted: boolean | undefined;
// Pointeur fin, mouvement autorisé et WebGL disponible : sinon repli statique (photo du hero).
function canvasWanted() {
  if (wanted === undefined) {
    const gl = document.createElement("canvas");
    wanted =
      !prefersReducedMotion() &&
      !window.matchMedia("(pointer: coarse)").matches &&
      !!(gl.getContext("webgl2") || gl.getContext("webgl"));
  }
  return wanted;
}

export default function LagoonCanvas() {
  const show = useSyncExternalStore(emptySubscribe, canvasWanted, () => false);
  return show ? <LagoonWater /> : null;
}
