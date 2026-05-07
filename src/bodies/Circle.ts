import { Body } from '../core/Body.js';

export class Circle extends Body {
    radius: number;

    constructor(x: number, y: number, radius: number, mass: number = 1) {
        super(x, y, radius * 2, radius * 2, mass);
        this.radius = radius;
        this.shape = 'circle';
        // Inersia untuk lingkaran = (m * r^2) / 2
        this.inertia = (mass * radius * radius) / 2;
    }
}
