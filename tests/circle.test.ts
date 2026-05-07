import { describe, it, expect } from 'vitest';
import { Circle } from '../src/bodies/Circle.js';
import { checkCollision } from '../src/math/Collision.js';
import { Body } from '../src/core/Body.js';

describe('VeloShift - Circle Body & Collision', () => {
    it('harus membuat objek Circle dengan radius yang benar', () => {
        const circle = new Circle(10, 10, 5); // x:10, y:10, radius:5
        expect(circle.radius).toBe(5);
        expect(circle.shape).toBe('circle');
    });

    it('harus mendeteksi tabrakan antar dua Lingkaran (Circle vs Circle)', () => {
        const c1 = new Circle(0, 0, 10);
        const c2 = new Circle(15, 0, 10); // Jarak antar pusat: 15. Total radius: 20. Tabrakan!
        const c3 = new Circle(30, 0, 10); // Jarak antar pusat: 30. Total radius: 20. Tidak tabrakan.

        expect(checkCollision(c1, c2)).toBe(true);
        expect(checkCollision(c1, c3)).toBe(false);
    });

    it('harus mendeteksi tabrakan antara Lingkaran dan Kotak (Circle vs AABB)', () => {
        const circle = new Circle(10, 10, 5);
        const box = new Body(12, 10, 10, 10); // Kotak x:12-22, y:10-20. Tabrakan (bersinggungan)!
        const farBox = new Body(100, 100, 10, 10); // Kotak jauh

        expect(checkCollision(circle, box)).toBe(true);
        expect(checkCollision(circle, farBox)).toBe(false);
    });
});
