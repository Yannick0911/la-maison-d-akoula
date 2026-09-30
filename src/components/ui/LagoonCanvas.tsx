"use client";

import dynamic from "next/dynamic";

const LagoonWater = dynamic(() => import("./LagoonWater"), {
  ssr: false,
  loading: () => null,
});

export default function LagoonCanvas() {
  return <LagoonWater />;
}
