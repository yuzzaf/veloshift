import { describe, it, expect } from 'vitest';
import { World } from '../src/core/World.js';
import { Body } from '../src/core/Body.js';

describe('VeloShift Core - World & Body', () => {
    
    it('harus menerapkan gravitasi ke benda yang tidak statis', () => {
        const world = new World(9.8); // Gravitasi 9.8 ke arah Y bawah
        
        // Buat benda (kotak 50x50, massa 1)
        const box = new Body(0, 0, 50, 50, 1);
        world.addBody(box);

        // Lakukan 1 langkah simulasi (misal 1 detik)
        world.step(1);

        // Benda dengan massa 1 akan mendapat gaya dari gravitasi 9.8 * 1 = 9.8
        // Kecepatan awalnya 0, jadi kecepatannya sekarang harus 9.8
        expect(box.velocity.y).toBeCloseTo(9.8);
        expect(box.position.y).toBeCloseTo(9.8); // Posisi ikut berpindah sesuai kecepatan
    });

    it('tidak boleh menerapkan gaya/gravitasi ke benda statis', () => {
        const world = new World(9.8);
        
        // Buat tembok/tanah (isStatic = true)
        const ground = new Body(0, 100, 800, 50, 1000);
        ground.isStatic = true;
        
        world.addBody(ground);
        world.step(1);

        // Kecepatan dan posisinya tidak boleh berubah
        expect(ground.velocity.y).toBe(0);
        expect(ground.position.y).toBe(100);
    });

    it('harus menyimpan daftar bodies dengan benar', () => {
        const world = new World();
        const body1 = new Body(0, 0, 10, 10);
        const body2 = new Body(50, 50, 10, 10);
        
        world.addBody(body1);
        world.addBody(body2);

        expect(world.bodies.length).toBe(2);
        expect(world.bodies).toContain(body1);
    });

});
