import { describe, it, expect } from 'vitest';
import { SpatialHash } from '../src/math/SpatialHash.js';
import { Body } from '../src/core/Body.js';

describe('VeloShift - Broadphase Optimization (Spatial Hash)', () => {
    it('harus memetakan objek ke dalam cell grid yang benar', () => {
        // Grid dengan ukuran tiap cell = 100
        const grid = new SpatialHash(100);
        
        const body1 = new Body(10, 10, 20, 20); // Masuk cell 0,0
        grid.insert(body1);

        const keys = grid.getKeys(body1);
        expect(keys).toContain('0,0');
        expect(keys.length).toBe(1);
    });

    it('harus mengembalikan daftar pasangan potensial tabrakan tanpa duplikat', () => {
        const grid = new SpatialHash(100);
        
        const b1 = new Body(10, 10, 20, 20); // Cell: 0,0
        const b2 = new Body(30, 30, 20, 20); // Cell: 0,0 (Potensial tabrakan)
        const b3 = new Body(250, 250, 20, 20); // Cell: 2,2 (Jauh, aman)
        
        grid.insert(b1);
        grid.insert(b2);
        grid.insert(b3);

        const pairs = grid.getPotentialCollisions();
        
        expect(pairs.length).toBe(1);
        
        // Memeriksa pasangan b1 & b2
        const hasPair = pairs.some((p: [Body, Body]) => (p[0] === b1 && p[1] === b2) || (p[0] === b2 && p[1] === b1));
        expect(hasPair).toBe(true);
    });

    it('benda besar yang menyebrangi batas cell harus didaftarkan di banyak cell', () => {
        const grid = new SpatialHash(100);
        
        // Benda x: 90-110, y: 90-110. Menyebrang 4 cell: 0,0 | 1,0 | 0,1 | 1,1
        const bigBody = new Body(90, 90, 20, 20); 
        
        const keys = grid.getKeys(bigBody);
        expect(keys.length).toBe(4);
        expect(keys).toContain('0,0');
        expect(keys).toContain('1,0');
        expect(keys).toContain('0,1');
        expect(keys).toContain('1,1');
    });
});
