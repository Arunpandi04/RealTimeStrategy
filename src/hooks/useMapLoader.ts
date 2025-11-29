import { useCallback, useState } from "react";
import type { TilemapJSON, GridCell } from "../utils/types";
import { parseTilemap } from "../utils/parseTilemap";

export function useMapLoader() {
  const [grid, setGrid] = useState<GridCell[][]>([]);
  const [start, setStart] = useState<{ x: number; y: number } | null>(null);
  const [target, setTarget] = useState<{ x: number; y: number } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadJSON = useCallback((json: TilemapJSON) => {
    try {
      setError(null);
      const parsed = parseTilemap(json);
      setGrid(parsed.grid);
      setStart(parsed.start);
      setTarget(parsed.target);
    } catch (err) {
      setError((err as Error)?.message ?? "Failed to parse tilemap");
    }
  }, []);

  const loadFromUrl = useCallback(async (url: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`Network error: ${res.status}`);
      const json = (await res.json()) as TilemapJSON;
      loadJSON(json);
    } catch (err) {
      setError((err as Error)?.message ?? "Failed to load tilemap");
    } finally {
      setLoading(false);
    }
  }, [loadJSON]);

  const loadFromFile = useCallback(async (file: File) => {
    setLoading(true);
    setError(null);
    try {
      const text = await file.text();
      const json = JSON.parse(text) as TilemapJSON;
      loadJSON(json);
    } catch (err) {
      setError((err as Error)?.message ?? "Failed to read file");
    } finally {
      setLoading(false);
    }
  }, [loadJSON]);

  const reset = useCallback(() => {
    setGrid([]);
    setStart(null);
    setTarget(null);
    setError(null);
    setLoading(false);
  }, []);

  return {
    grid,
    start,
    target,
    loading,
    error,
    loadJSON,
    loadFromUrl,
    loadFromFile,
    reset,
    // optional setters if you want direct updates:
    setGrid,
    setStart,
    setTarget,
  } as const;
}
