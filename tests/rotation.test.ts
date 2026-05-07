import { describe, it, expect } from 'vitest';
import { Body } from '../src/core/Body.js';
import { Circle } from '../src/bodies/Circle.js';

describe('VeloShift - Rotation & Angular Physics', () => {
    it('harus memiliki properti rotasi default (sudut, kecepatan sudut, inersia)', () => {
        const body = new Body(0, 0, 10, 10, 2); // w=10, h=10, mass=2
        expect(body.angle).toBe(0);
        expect(body.angularVelocity).toBe(0);
        expect(body.angularAcceleration).toBe(0);
        
        // Inersia kotak = m * (w^2 + h^2) / 12
        // = 2 * (100 + 100) / 12 = 400 / 12 = 33.333
        expect(body.inertia).toBeCloseTo(33.333);
    });

    it('harus berputar saat diberi gaya torsi (Torque)', () => {
        const body = new Body(0, 0, 10, 10, 2);
        
        body.applyTorque(100); // Beri torsi 100
        body.update(1); // Update 1 detik
        
        // angularAcc = Torque / Inertia = 100 / 33.333 = 3
        expect(body.angularVelocity).toBeCloseTo(3);
        expect(body.angle).toBeCloseTo(3);
    });

    it('Circle harus memiliki kalkulasi momen inersia yang berbeda (I = 1/2 m r^2)', () => {
        const circle = new Circle(0, 0, 10, 2); // r=10, m=2
        // Inersia = (2 * 10^2) / 2 = 100
        expect(circle.inertia).toBe(100);
    });
});
