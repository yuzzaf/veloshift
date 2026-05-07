import { describe, it, expect } from 'vitest';
import { Vehicle } from '../src/bodies/Vehicle.js';
import { Vector } from '../src/math/Vector.js';
describe('VeloShift Physics Engine', () => {
    it('harus berpindah posisi saat diberi gaya', () => {
        const car = new Vehicle(0, 0, 1000); // Massa 1000kg
        const force = new Vector(1000, 0); // Beri gaya 1000 Newton ke kanan
        car.applyForce(force);
        car.update(1); // Simulasi 1 detik
        // Berdasarkan F = m.a -> 1000 = 1000.a -> a = 1m/s^2
        // Setelah 1 detik, kecepatan harus 1m/s dan posisi di x = 1
        expect(car.velocity.x).toBe(1);
        expect(car.position.x).toBe(1);
    });
    it('harus mematuhi steering coefficient', () => {
        const car = new Vehicle(0, 0, 1000, 3.0);
        expect(car.steeringCoef).toBe(3.0);
    });
});
//# sourceMappingURL=physics.test.js.map