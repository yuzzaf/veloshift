import { describe, it, expect } from 'vitest';
import { Vehicle } from '../src/bodies/Vehicle.js';
import { Vector } from '../src/math/Vector.js';
import { Engine } from '../src/math/Engine.js';
import { checkCollision } from '../src/math/Collision.js';

describe('VeloShift Advanced Physics', () => {
    
    it('harus melambat karena gaya gesek (Friction)', () => {
        const car = new Vehicle(0, 0, 1000);
        car.velocity = new Vector(10, 0); // Kecepatan awal 10
        
        car.applyFriction(0.1); // Beri gesekan
        car.update(1);

        // Kecepatan harus lebih kecil dari 10 karena terhambat gesekan
        expect(car.velocity.x).toBeLessThan(10);
    });

    it('harus mengambil torsi yang benar dari Engine Curve', () => {
        const torqueCurve: [number, number][] = [
            [1000, 200], 
            [3000, 500], 
            [5000, 300]
        ];
        const engine = new Engine(torqueCurve);

        // Cek torsi pada RPM 3000
        expect(engine.getTorque(3000)).toBe(500);
        // Cek torsi pada RPM tinggi (harus ambil titik terakhir)
        expect(engine.getTorque(6000)).toBe(300);
    });

    it('harus mendeteksi tabrakan antara dua objek (AABB Collision)', () => {
        const obj1 = { position: { x: 0, y: 0 }, width: 50, height: 50 };
        const obj2 = { position: { x: 25, y: 25 }, width: 50, height: 50 };
        const farObj = { position: { x: 100, y: 100 }, width: 50, height: 50 };

        expect(checkCollision(obj1, obj2)).toBe(true); // Tabrakan
        expect(checkCollision(obj1, farObj)).toBe(false); // Tidak tabrakan
    });

});