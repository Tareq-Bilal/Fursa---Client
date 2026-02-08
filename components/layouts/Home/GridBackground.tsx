"use client";

import { GridPattern } from "@/components/ui/grid-pattern";

export default function GridBackground() {
  return (
    <GridPattern
      width={40}
      height={40}
      x={-1}
      y={-1}
      strokeDasharray="0"
      className="absolute inset-0 h-full w-full fill-primary/10 stroke-primary/10"
      squares={[
        [0, 0],
        [1, 3],
        [3, 1],
        [5, 2],
        [8, 5],
        [10, 8],
        [12, 3],
        [15, 6],
      ]}
    />
  );
}
