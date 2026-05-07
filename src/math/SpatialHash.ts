import { Body } from '../core/Body.js';

export class SpatialHash {
    cellSize: number;
    cells: Map<string, Body[]>;

    constructor(cellSize: number = 100) {
        this.cellSize = cellSize;
        this.cells = new Map();
    }

    clear() {
        this.cells.clear();
    }

    getKeys(body: Body): string[] {
        const keys: string[] = [];
        
        const minX = Math.floor(body.position.x / this.cellSize);
        const minY = Math.floor(body.position.y / this.cellSize);
        
        // Jika lingkaran, bounding boxnya disamakan dengan AABB berdasarkan radiusnya
        // Karena kita asumsikan width/height valid (sudah ditangani di constructor Circle)
        const maxX = Math.floor((body.position.x + body.width) / this.cellSize);
        const maxY = Math.floor((body.position.y + body.height) / this.cellSize);

        for (let x = minX; x <= maxX; x++) {
            for (let y = minY; y <= maxY; y++) {
                keys.push(`${x},${y}`);
            }
        }
        return keys;
    }

    insert(body: Body) {
        const keys = this.getKeys(body);
        for (const key of keys) {
            if (!this.cells.has(key)) {
                this.cells.set(key, []);
            }
            this.cells.get(key)!.push(body);
        }
    }

    getPotentialCollisions(): [Body, Body][] {
        const pairs: [Body, Body][] = [];
        const seen = new Set<string>();

        for (const [, bodiesInCell] of this.cells) {
            for (let i = 0; i < bodiesInCell.length; i++) {
                for (let j = i + 1; j < bodiesInCell.length; j++) {
                    const b1 = bodiesInCell[i];
                    const b2 = bodiesInCell[j];
                    
                    // Cegah cek pasangan yang sama di cell berbeda
                    const minId = Math.min(b1.id, b2.id);
                    const maxId = Math.max(b1.id, b2.id);
                    const pairId = `${minId}-${maxId}`;
                    
                    if (!seen.has(pairId)) {
                        seen.add(pairId);
                        pairs.push([b1, b2]);
                    }
                }
            }
        }
        return pairs;
    }
}
