import { Body } from '../core/Body.js';
import { Vector } from '../math/Vector.js';

export class Vehicle extends Body {
    steeringCoef: number;

    constructor(x: number, y: number, mass: number = 1000, steering: number = 3.0) {
        super(x, y, 60, 30, mass); // Panggil constructor Body
        this.steeringCoef = steering;
    }

    applyFriction(coef: number = 0.05) {
        if (this.velocity.x === 0 && this.velocity.y === 0) return;

        // Gesekan adalah gaya yang berlawanan dengan arah kecepatan
        const frictionDirection = new Vector(-this.velocity.x, -this.velocity.y);
        const magnitude = this.velocity.length() * coef; 
        
        const frictionForce = frictionDirection.multiply(magnitude);
        this.applyForce(frictionForce);
    }
}