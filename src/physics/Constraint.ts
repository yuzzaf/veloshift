import { Body } from '../core/Body.js';

export class SpringConstraint {
    bodyA: Body;
    bodyB: Body;
    restLength: number;
    stiffness: number;

    constructor(bodyA: Body, bodyB: Body, restLength: number, stiffness: number = 0.1) {
        this.bodyA = bodyA;
        this.bodyB = bodyB;
        this.restLength = restLength;
        this.stiffness = stiffness;
    }

    apply() {
        // Vektor dari A ke B
        const dir = this.bodyB.position.subtract(this.bodyA.position);
        const distance = dir.length();

        // Hindari error jika saling menimpa secara sempurna
        if (distance === 0) return;

        // Beda jarak dari posisi diam (Hukum Hooke: F = k * x)
        const displacement = distance - this.restLength;
        const forceMagnitude = displacement * this.stiffness;

        const normalizedDir = dir.normalize();
        const force = normalizedDir.multiply(forceMagnitude);

        // A ditarik/didorong ke B
        this.bodyA.applyForce(force);

        // B ditarik/didorong ke arah berlawanan (Hukum 3 Newton)
        this.bodyB.applyForce(force.multiply(-1));
    }
}
