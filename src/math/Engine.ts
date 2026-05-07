export class Engine {
    // Mapping RPM ke Torsi (contoh: [[1000, 2000], [3000, 5000], [5000, 1000]])
    constructor(public torqueCurve: [number, number][]) {}

    getTorque(currentRPM: number): number {
        // Logika sederhana: cari torsi berdasarkan RPM terdekat
        // Kamu bisa kembangkan ini dengan interpolasi linear nantinya
        const point = this.torqueCurve.find(p => p[0] >= currentRPM) || this.torqueCurve[this.torqueCurve.length - 1];
        return point[1];
    }
}