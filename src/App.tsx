// /src/App.tsx
import { useEffect } from "react";
import Grid from "./components/Grid";
import Controls from "./components/Controls";

import { useMapLoader } from "./hooks/useMapLoader";
import { useAStar } from "./hooks/useAStar";
import { useUnitController } from "./hooks/useUnitController";
import createGridJson  from "./utils/constanst";

export default function App() {
  const { grid, start, target, loadJSON, setStart, setTarget } = useMapLoader();
  const { findPath } = useAStar(grid);
  const { unitPos, path, startMovement, step, reset } = useUnitController();

  useEffect(() => {
    loadJSON(createGridJson(start?.x, target?.y));
  }, []);

  const handleStart = () => {
    if (start && target) {
      const p = findPath(start, target);
      startMovement(start, p);
    }
  };

  // Called by Grid on mouse down. button === 0 is left, === 2 is right click.
    const onCellClick = (row: number, col: number, button: number) => {
      if (button === 0) {
        setStart({ x: col, y: row });
      } else if (button === 2) {
        setTarget({ x: col, y: row });
      }
    };

  return (
    <div>
      <h1>RTS Pathfinding Demo</h1>

      {grid.length > 0 && (
        <Grid grid={grid} unitPos={unitPos} path={path} onCellClick={onCellClick} />
      )}

      <Controls onStart={handleStart} onStep={step} onReset={reset} />
    </div>
  );
}
