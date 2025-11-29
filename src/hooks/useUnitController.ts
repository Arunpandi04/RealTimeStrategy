import { useState } from "react";
import type { Position } from "../utils/types";

export function useUnitController() {
  const [unitPos, setUnitPos] = useState<Position | null>(null);
  const [path, setPath] = useState<Position[]>([]);
  const [index, setIndex] = useState(0);

  const startMovement = (pos: Position, newPath: Position[]) => {
    setUnitPos(pos);
    setPath(newPath);
    setIndex(0);
  };

  const step = () => {
    if (index < path.length - 1) {
      setIndex((i) => i + 1);
      setUnitPos(path[index + 1]);
    }
  };

  const reset = () => {
    setPath([]);
    setIndex(0);
  };

  return { unitPos, path, startMovement, step, reset };
}
