"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";
import { canRunLagoon, readWebGLEnvironment } from "@/lib/capabilities";

// Three.js part dans un chunk séparé, importé seulement si la garde l'autorise (P7, règle 40).
// La photo du hero (next/image, priority) sert de poster : sans 3D, elle reste seule.
const LagoonWater = dynamic(() => import("./LagoonWater"), { ssr: false });

const emptySubscribe = () => () => {};

// Décidé une fois par chargement : basculer en plein défilement serait pire qu'un choix stable.
let wanted: boolean | undefined;
function canvasWanted() {
  wanted ??= canRunLagoon(readWebGLEnvironment());
  return wanted;
}

export default function LagoonCanvas() {
  const show = useSyncExternalStore(emptySubscribe, canvasWanted, () => false);
  return show ? <LagoonWater /> : null;
}
