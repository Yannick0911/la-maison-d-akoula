"use client";

import { useSyncExternalStore } from "react";
import LagoonWater from "./LagoonWater";

const emptySubscribe = () => () => {};

export default function LagoonCanvas() {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!isClient) {
    return (
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        aria-hidden="true"
      />
    );
  }

  return <LagoonWater />;
}

