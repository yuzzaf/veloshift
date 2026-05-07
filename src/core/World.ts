import { Body } from './Body.js';
import { Vector } from '../math/Vector.js';

export class World {
    bodies: Body[] = [];
    gravity: Vector;

    constructor(gravityY: number = 9.8) {
        this.gravity = new Vector(0, gravityY);
    }

    addBody(body: Body) {
        this.bodies.push(body);
    }

    step(dt: number) {
        for (const body of this.bodies) {
            // Terapkan gravitasi ke semua benda yang tidak statis
            if (!body.isStatic) {
                body.applyForce(this.gravity.multiply(body.mass));
            }
            body.update(dt);
        }
    }
}
