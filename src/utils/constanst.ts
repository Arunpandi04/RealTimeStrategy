// /C:/Users/dell/Desktop/Project/Real-Time-Strategy/src/utils/constanst.ts

export type TileMap = {
    height: number
    width: number
    layers: { data: number[] }[]
}

// original map as baseline
const BASE_JSON: TileMap = {
    height: 32,
    width: 32,
    layers: [
        {
            data: [
                -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1,
                -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1,

                0, -1, -1, -1, -1, -1, 3, 3, 3, -1, -1, -1, -1, -1, -1, -1,
                -1, -1, -1, 3, 3, 3, -1, -1, -1, -1, -1, -1, 3, 3, 3, -1,

                -1, -1, 3, 3, 3, -1, -1, -1, -1, -1, 3, 3, 3, -1, -1, -1,
                -1, -1, -1, -1, -1, -1, 3, 3, -1, -1, -1, -1, -1, -1, -1, -1,

                -1, -1, -1, -1, -1, 3, 3, 3, 3, -1, -1, -1, -1, 3, 3, -1,
                -1, -1, -1, -1, -1, -1, -1, 3, -1, -1, -1, -1, -1, -1, -1, -1,

                -1, -1, -1, -1, -1, -1, 3, 3, -1, -1, -1, 3, 3, 3, -1, -1,
                -1, -1, -1, 3, 3, -1, -1, -1, -1, 3, 3, -1, -1, -1, -1, -1,

                -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 3, 3, 3, -1,
                -1, -1, -1, 3, -1, -1, -1, 3, -1, -1, -1, -1, -1, -1, -1, -1,

                -1, -1, -1, 3, 3, 3, -1, -1, -1, -1, 3, -1, -1, -1, -1, 3,
                -1, -1, -1, -1, -1, -1, -1, -1, -1, 3, 3, 3, -1, -1, -1, -1,

                -1, -1, 3, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 3, -1,
                -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 3, -1, -1, -1,

                -1, -1, -1, -1, 3, 3, -1, -1, -1, -1, -1, -1, 3, 3, 3, -1,
                -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 8,

                -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1,
                -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1,

                -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1,
                -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1,

                -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1,
                -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1,

                -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1,
                -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1,

                -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1,
                -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1
            ]
        }
    ]
}

/**
 * Convert x,y to 0-based index in row-major order
 */
export function toIndex(x: number, y: number, width = BASE_JSON.width) {
    return y * width + x
}

/**
 * Create a fresh map json with dynamic start (0) and end (8) positions.
 * startIndex and endIndex are optional 0-based indices into the data array.
 * Existing 0 and 8 values in the base map are cleared before placing new ones.
 */
export default function createGridJson(startIndex?: number, endIndex?: number): TileMap {
    const baseLayer = BASE_JSON.layers[0].data
    const data = baseLayer.map(v => (v === 0 || v === 8) ? -1 : v) // clear previous start/end

    const size = BASE_JSON.width * BASE_JSON.height
    if (typeof startIndex === 'number' && startIndex >= 0 && startIndex < size) {
        data[startIndex] = 0
    }
    if (typeof endIndex === 'number' && endIndex >= 0 && endIndex < size) {
        data[endIndex] = 8
    }

    return {
        ...BASE_JSON,
        layers: [{ ...BASE_JSON.layers[0], data }]
    }
}