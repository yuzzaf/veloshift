# VeloShift.js

A high-performance, lightweight 2D physics engine designed for modern web applications. VeloShift provides a robust foundation for simulating Newtonian mechanics, collisions, and rotational dynamics in a purely ESM-driven TypeScript environment.

## Overview

VeloShift.js aims to deliver a strictly typed, object-oriented API for integrating rigid body physics into canvas or WebGL rendering loops. Built with a modular architecture, it allows developers to utilize specific components—such as spatial hashing or standalone vectors—without unnecessary overhead.

## Key Capabilities

- **Rigid Body Dynamics**: Complete simulation of linear velocity, acceleration, and position across continuous timesteps.
- **Rotational Mechanics**: Native support for torque, angular velocity, and automatic moment of inertia scaling based on mass and geometry.
- **Collision Detection**: Robust cross-shape interception limits (AABB and Circular bounds).
- **Broadphase Spatial Hashing**: O(N) optimized spatial grid to minimize narrow-phase collision queries by filtering distant objects.
- **Constraint Systems**: Hooke's Law spring constraints for distance and suspension mechanics.
- **Vector Mathematics**: Comprehensive mathematical `Vector` system for arithmetic operations and normalization.

## Installation

Install the package via NPM:

```bash
npm install veloshift.js
```

## Quick Setup

Integrate VeloShift into your primary game loop using a fixed timestep.

```typescript
import { World, Body, Circle } from 'veloshift';

// Initialize with constant global gravity (y-axis)
const world = new World(9.8);

const floor = new Body(0, 500, 800, 50, 1000);
floor.isStatic = true; // Floor does not react to gravity or collisions

const crate = new Body(100, 100, 40, 40, 5); // x:100, y:100, w:40, h:40, mass:5
world.addBody(floor);
world.addBody(crate);

// Typically invoked within requestAnimationFrame
function gameLoop() {
    world.step(0.016); // Simulate 16ms (60 FPS)
    requestAnimationFrame(gameLoop);
}
gameLoop();
```

---

## Detailed API Reference

### 1. `World`
The global manager for your physics simulation. It holds all bodies and applies environmental forces like gravity.

**Constructor:**
- `new World(gravityY: number = 9.8)`

**Usage Example:**
```typescript
import { World, Body } from 'veloshift';

const world = new World(9.8); // Sets Earth-like gravity downwards
const fallingBox = new Body(10, 10, 50, 50, 1);
world.addBody(fallingBox);

// Place this inside your render loop
world.step(0.016); // Updates acceleration and positions
```

### 2. `Body` (AABB Rectangle)
The base class for all rectangular physical objects. 

**Constructor:**
- `new Body(x: number, y: number, width: number, height: number, mass: number = 1)`

**Usage Example:**
```typescript
import { Body, Vector } from 'veloshift';

const crate = new Body(100, 100, 40, 40, 5);

// Apply a linear force (e.g. wind blowing to the right)
crate.applyForce(new Vector(200, 0));

// Apply a spinning force (torque)
crate.applyTorque(50);

// Advance physics
crate.update(0.016);
```

### 3. `Circle` (Extends `Body`)
A specialized physical body for spherical/circular objects. Automatically calculates precise Moment of Inertia.

**Constructor:**
- `new Circle(x: number, y: number, radius: number, mass: number = 1)`

**Usage Example:**
```typescript
import { Circle, Vector } from 'veloshift';

// x: 200, y: 100, radius: 25, mass: 2
const basketball = new Circle(200, 100, 25, 2);

// Make the ball jump
basketball.applyForce(new Vector(0, -500)); 
```

### 4. `Vector`
A 2D mathematical vector used heavily throughout the engine.

**Constructor:**
- `new Vector(x: number, y: number)`

**Usage Example:**
```typescript
import { Vector } from 'veloshift';

const v1 = new Vector(10, 0);
const v2 = new Vector(0, 10);

const combined = v1.add(v2); // Vector(10, 10)
const distance = combined.length(); // 14.14...
const direction = combined.normalize(); // Scales length to exactly 1
```

### 5. `SpatialHash` (Broadphase)
Optimizes collision detection by mapping physical bodies to a background grid, ensuring only nearby objects are mathematically tested for collision.

**Constructor:**
- `new SpatialHash(cellSize: number = 100)`

**Usage Example:**
```typescript
import { SpatialHash, Body } from 'veloshift';

const grid = new SpatialHash(100); // 100x100 background grid
const b1 = new Body(50, 50, 20, 20); // Lies in cell 0,0
const b2 = new Body(60, 60, 20, 20); // Also in cell 0,0

// Register them every frame before checking collisions
grid.clear();
grid.insert(b1);
grid.insert(b2);

// Returns an array of body pairs that are likely to collide
const pairs = grid.getPotentialCollisions(); // Returns [[b1, b2]]
```

### 6. `SpringConstraint`
Simulates a physical tie, rope, or rubber band between two objects based on Hooke's Law.

**Constructor:**
- `new SpringConstraint(bodyA: Body, bodyB: Body, restLength: number, stiffness: number = 0.1)`

**Usage Example:**
```typescript
import { SpringConstraint, Body } from 'veloshift';

const anchor = new Body(200, 50, 10, 10);
anchor.isStatic = true; // Anchor is nailed to the wall

const pendulum = new Body(250, 200, 20, 20);

// Rest length: 100 pixels, Stiffness: 0.05
const rope = new SpringConstraint(anchor, pendulum, 100, 0.05);

// Inside your loop
rope.apply(); // Pulls pendulum up if distance > 100, or pushes away if < 100
pendulum.update(0.016);
```

---

## Architecture & Compatibility
- Designed exclusively for standard ESM (`"type": "module"`).
- Engineered with strict TypeScript configurations (`NodeNext` module resolution).

## License

MIT License. See `LICENSE` for more details.
