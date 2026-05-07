import { describe, it, expect } from 'vitest';
import { Body } from '../src/core/Body.js';
import { SpringConstraint } from '../src/physics/Constraint.js';

describe('VeloShift - Constraints (Spring/Joints)', () => {
    it('harus menarik dua benda saling mendekat bila jarak melebihi rest length', () => {
        // Jarak x = 100
        const b1 = new Body(0, 0, 10, 10);
        const b2 = new Body(100, 0, 10, 10);
        
        // Rest = 50, stiffness = 0.1
        const spring = new SpringConstraint(b1, b2, 50, 0.1);
        
        spring.apply();

        // Jarak (100) > Rest (50). Displacement = 50. Gaya = 5.
        // A ditarik ke kanan (x positif)
        // B ditarik ke kiri (x negatif)
        expect(b1.acceleration.x).toBeGreaterThan(0);
        expect(b2.acceleration.x).toBeLessThan(0);
    });

    it('harus mendorong dua benda menjauh bila jarak kurang dari rest length', () => {
        // Jarak x = 20
        const b1 = new Body(0, 0, 10, 10);
        const b2 = new Body(20, 0, 10, 10);
        
        const spring = new SpringConstraint(b1, b2, 50, 0.1);
        
        spring.apply();

        // Jarak (20) < Rest (50). Displacement = -30. Gaya = -3.
        // A didorong ke kiri (x negatif)
        // B didorong ke kanan (x positif)
        expect(b1.acceleration.x).toBeLessThan(0);
        expect(b2.acceleration.x).toBeGreaterThan(0);
    });
});
