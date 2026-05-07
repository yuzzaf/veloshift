import { Vector } from '../math/Vector.js';

export class Body {
    static nextId = 1;
    id: number;
    
    position: Vector;
    velocity: Vector;
    acceleration: Vector;
    mass: number;
    width: number;
    height: number;
    isStatic: boolean;
    shape: 'rectangle' | 'circle';
    
    // Rotational physics
    angle: number;
    angularVelocity: number;
    angularAcceleration: number;
    inertia: number;

    constructor(x: number, y: number, w: number, h: number, mass: number = 1) {
        this.id = Body.nextId++;
        this.position = new Vector(x, y);
        this.velocity = new Vector(0, 0);
        this.acceleration = new Vector(0, 0);
        this.width = w;
        this.height = h;
        this.mass = mass;
        this.isStatic = false;
        this.shape = 'rectangle';

        // Rotasi
        this.angle = 0;
        this.angularVelocity = 0;
        this.angularAcceleration = 0;
        // Rumus kasar momen inersia (I) untuk kotak = m * (w^2 + h^2) / 12
        this.inertia = mass * (w * w + h * h) / 12;
    }

    applyForce(force: Vector) {
        if (this.isStatic) return;
        const f = force.multiply(1 / this.mass);
        this.acceleration = this.acceleration.add(f);
    }

    applyTorque(torque: number) {
        if (this.isStatic) return;
        const angularAcc = torque / this.inertia;
        this.angularAcceleration += angularAcc;
    }

    update(dt: number) {
        if (this.isStatic) return;
        
        // Linear movement
        this.velocity = this.velocity.add(this.acceleration.multiply(dt));
        this.position = this.position.add(this.velocity.multiply(dt));
        this.acceleration = new Vector(0, 0);

        // Angular movement
        this.angularVelocity += this.angularAcceleration * dt;
        this.angle += this.angularVelocity * dt;
        this.angularAcceleration = 0;
    }
}