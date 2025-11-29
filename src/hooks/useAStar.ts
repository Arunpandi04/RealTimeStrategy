import { useCallback } from "react";
import type { GridCell, Position } from "../utils/types";

export function useAStar(grid: GridCell[][]) {
  const inBounds = (x: number, y: number) =>
    y >= 0 && y < grid.length && x >= 0 && x < grid[0].length;

  const isWalkable = (x: number, y: number) =>
    inBounds(x, y) && grid[y][x].type !== "block";

  const getNeighbors = (pos: Position): Position[] => {
    const dirs = [
      { x: 1, y: 0 },
      { x: -1, y: 0 },
      { x: 0, y: 1 },
      { x: 0, y: -1 },
    ];

    return dirs
      .map((d) => ({ x: pos.x + d.x, y: pos.y + d.y }))
      .filter((p) => isWalkable(p.x, p.y));
  };

  const heuristic = (a: Position, b: Position) =>
    Math.abs(a.x - b.x) + Math.abs(a.y - b.y);

  const findPath = useCallback(
    (start: Position, target: Position): Position[] => {
      const open: Position[] = [start];
      const cameFrom = new Map<string, Position>();
      const gScore = new Map<string, number>();
      const fScore = new Map<string, number>();

      const key = (p: Position) => `${p.x},${p.y}`;

      gScore.set(key(start), 0);
      fScore.set(key(start), heuristic(start, target));

      while (open.length > 0) {
        open.sort(
          (a, b) => (fScore.get(key(a)) ?? Infinity) - (fScore.get(key(b)) ?? Infinity)
        );
        const current = open.shift()!;

        if (current.x === target.x && current.y === target.y) {
          const path = [];
          let cur: Position | undefined = current;

          while (cur) {
            path.push(cur);
            cur = cameFrom.get(key(cur));
          }
          return path.reverse();
        }

        for (const n of getNeighbors(current)) {
          const tentative = (gScore.get(key(current)) ?? Infinity) + 1;

          if (tentative < (gScore.get(key(n)) ?? Infinity)) {
            cameFrom.set(key(n), current);
            gScore.set(key(n), tentative);
            fScore.set(key(n), tentative + heuristic(n, target));

            if (!open.some((p) => p.x === n.x && p.y === n.y)) {
              open.push(n);
            }
          }
        }
      }

      return [];
    },
    [grid]
  );

  return { findPath };
}
