import type { GridCell, Position } from "../utils/types";

interface Props {
  grid: GridCell[][];
  unitPos: Position | null;
  path: Position[];
  // onCellClick called on mouse down. button === 0 is left, === 2 is right click.
  onCellClick?: (row: number, col: number, button: number) => void;
}

export default function Grid({ grid, unitPos, path, onCellClick }: Props) {
  return (
    <div style={{ display: "inline-block" }} role="grid" aria-label="map-grid">
      {grid.map((row, y) => (
        <div style={{ display: "flex" }} key={y} role="row" aria-rowindex={y + 1}>
          {row.map((cell) => {
            const isPath = path.some((p) => p.x === cell.x && p.y === cell.y);
            const isUnit = !!unitPos && unitPos.x === cell.x && unitPos.y === cell.y;

            // start -> blue, target -> red
            const bg =
              isUnit
                ? "blue"
                : cell.type === "block"
                ? "#444"
                : cell.type === "start"
                ? "blue"
                : cell.type === "target"
                ? "red"
                : isPath
                ? "yellow"
                : "#888";

            const size = 20;

            return (
              <div
                key={`${cell.x}-${cell.y}`}
                role="gridcell"
                aria-colindex={cell.x + 1}
                aria-selected={isUnit || isPath}
                title={`${cell.type} (${cell.x},${cell.y})`}
                onMouseDown={(e) => {
                  // call handler with which mouse button was pressed (0 = left, 2 = right)
                  onCellClick?.(y, cell.x, e.button);
                }}
                onContextMenu={(e) => {
                  // prevent default context menu on right click
                  e.preventDefault();
                }}
                style={{
                  width: size,
                  height: size,
                  background: bg,
                  border: "1px solid #222",
                  boxSizing: "border-box",
                }}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}
