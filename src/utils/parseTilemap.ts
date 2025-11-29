import type { GridCell, TilemapJSON } from "./types";

export function parseTilemap(json: TilemapJSON) {
  const { width, height } = json;
  const data = json.layers[0].data;

  const grid: GridCell[][] = [];
  let start = null;
  let target = null;

  for (let y = 0; y < height; y++) {
    const row: GridCell[] = [];
    for (let x = 0; x < width; x++) {
      const value = data[y * width + x];

      let type: GridCell["type"] = "walk";

      if (value === 3) type = "block";
      if (value === 0) type = "start";
      if (value === 8) type = "target";

      const cell = { x, y, type };

      if (type === "start") start = { x, y };
      if (type === "target") target = { x, y };

      row.push(cell);
    }
    grid.push(row);
  }

  return { grid, start, target };
}
