...existing code...
# RTS Pathfinding Demo

A small React + TypeScript demo that loads a tilemap and runs A* pathfinding for a single unit.

## Quick start

Install and run the dev server:

```sh
npm install
npm run dev



App entry: src/App.tsx — mounts the demo and wires everything together.
Grid UI: Grid (src/components/Grid.tsx)
Controls UI: Controls (src/components/Controls.tsx)
Map loader hook: useMapLoader (src/hooks/useMapLoader.ts)
Pathfinding hook: useAStar with the returned findPath function (src/hooks/useAStar.ts)
Unit controller hook: useUnitController (src/hooks/useUnitController.ts)
Tilemap utilities:
createGridJson — generate map JSON with dynamic start/end (src/utils/constanst.ts)
parseTilemap — convert tilemap JSON to grid + start/target (src/utils/parseTilemap.ts)
Types: TilemapJSON, GridCell, Position (src/utils/types.ts)
Controls
Left-click a cell to set the start.
Right-click a cell to set the target.
"Start" runs A* (findPath) and begins unit movement.
"Step" advances the unit one cell along the path (useful for debugging).
"Reset" clears movement.
Tilemap format
The project uses a simple Tiled-like JSON shape: see TilemapJSON (src/utils/types.ts). Cell values in the base map mean:

3 = block (non-walkable)
0 = start
8 = target
other = walkable
You can generate maps programmatically via createGridJson (src/utils/constanst.ts).

Notes & debugging
Pathfinding uses Manhattan distance heuristic and 4-directional movement (useAStar / findPath) — see src/hooks/useAStar.ts.
Map parsing and start/target extraction happens in parseTilemap (src/utils/parseTilemap.ts).
To change tile size or visuals edit src/components/Grid.tsx.



<img width="998" height="838" alt="image" src="https://github.com/user-attachments/assets/b4878d3b-2b1d-4d8d-9037-cf84ab148d0c" />
