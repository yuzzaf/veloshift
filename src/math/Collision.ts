export function checkCollision(body1: any, body2: any): boolean {
    const shape1 = body1.shape || 'rectangle';
    const shape2 = body2.shape || 'rectangle';

    if (shape1 === 'rectangle' && shape2 === 'rectangle') {
        return (
            body1.position.x < body2.position.x + body2.width &&
            body1.position.x + body1.width > body2.position.x &&
            body1.position.y < body2.position.y + body2.height &&
            body1.position.y + body1.height > body2.position.y
        );
    } else if (shape1 === 'circle' && shape2 === 'circle') {
        const dx = body1.position.x - body2.position.x;
        const dy = body1.position.y - body2.position.y;
        const distanceSq = dx * dx + dy * dy;
        const radiiSum = body1.radius + body2.radius;
        return distanceSq < radiiSum * radiiSum;
    } else {
        const circle = shape1 === 'circle' ? body1 : body2;
        const rect = shape1 === 'rectangle' ? body1 : body2;

        const closestX = Math.max(rect.position.x, Math.min(circle.position.x, rect.position.x + rect.width));
        const closestY = Math.max(rect.position.y, Math.min(circle.position.y, rect.position.y + rect.height));

        const dx = circle.position.x - closestX;
        const dy = circle.position.y - closestY;

        return (dx * dx + dy * dy) < (circle.radius * circle.radius);
    }
}
export function resolveCollision(vehicle: any, wall: any) {
    // Jika menabrak dari samping (horizontal)
    vehicle.velocity.x *= -0.5; // Memantul dengan kehilangan 50% energi
    
    // Geser posisi agar tidak 'nyangkut' di dalam tembok
    if (vehicle.position.x < wall.position.x) {
        vehicle.position.x = wall.position.x - 60; // 60 adalah lebar truck
    } else {
        vehicle.position.x = wall.position.x + wall.width;
    }
}