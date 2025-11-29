export interface Position {
  x: number;
  y: number;
}

export interface GridCell {
  x: number;
  y: number;
  type: "walk" | "block" | "start" | "target";
}

export interface TilemapJSON {
  layers: { data: number[] }[];
  width: number;
  height: number;
}
