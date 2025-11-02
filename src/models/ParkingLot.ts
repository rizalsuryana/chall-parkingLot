import { Car } from "./Car.js";

//save semua data mobil yang parkir
export class ParkingLot {
  capacity: number;
  //untuk nampung mobil yang terparkir
  cars: Car[] = [];

  constructor(capacity: number) {
    this.capacity = capacity;
  }

  //   getter untuk menghitung slot kosong yang tersisa
  get availabe(): number {
    return this.capacity - this.cars.length;
  }
}
