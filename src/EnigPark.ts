import { Car } from "./models/Car.js";
import { ParkingLot } from "./models/ParkingLot.js";

export class EnigPark {
  //siapin area park | bisa kosong dulu
  private parkingLot: ParkingLot | null = null;

  // bikin area park baru
  createPark(capacity: number) {
    if (capacity <= 0) {
      console.error("park capacity must be 1 or more");
      return;
    }
    this.parkingLot = new ParkingLot(capacity);
    console.log(`Park area has been created with ${capacity} capacity`);
  }

  //menambahkan mobil ke parkiran (delay 3s)
  async park(car: Car): Promise<void> {
    if (!this.parkingLot) {
      console.error("please book park area first");
      return;
    }

    // cek apakah mobil seudah terparkir
    const carExists = this.parkingLot.cars.find((c) => c.nopol === car.nopol);
    if (carExists) {
      console.error(`Car with ${car.nopol} already parked`);
      return;
    }

    // cek apakah masih ada parkiran kosong
    if (this.parkingLot.availabe <= 0) {
      console.error("Parking lot full");
      return;
    }

    console.log(`Processing to park car ${car.nopol}....`);

    //simulasi waktu parkri 3 detik
    await new Promise((resolve) => setTimeout(resolve, 3000));

    //setelah 3 detik mobil masuk ke array
    this.parkingLot.cars.push(car);
    console.log(`Park success! : Car -> ${car.nopol}, owner: ${car.owner}`);
  }

  // Mengeluarkan mobil dari parkiran
  async leave(nopol: string): Promise<void> {
    if (!this.parkingLot) {
      console.error("Please book park area first");
      return;
    }

    //Cari posisi mobil berdasarkan nopol
    const index = this.parkingLot.cars.findIndex((c) => c.nopol === nopol);
    if (index === -1) {
      console.error(`Car ${nopol} : not Found!`);
      return;
    }

    console.log(`Processing to out Car ${nopol}...`);

    //simulasi waktu keluar 1.5s
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const out = this.parkingLot.cars.splice(index, 1)[0];
    console.log(`Car ${out?.nopol}, owner: ${out?.owner} was out...`);
  }

  //mengecek status parkiran (delay 0.5s)
  async check(): Promise<void> {
    if (!this.parkingLot) {
      console.error("Please create park area first");
      return;
    }

    console.log(`Checking parking lot satus ....`);
    await new Promise((resolve) => setTimeout(resolve, 500));

    console.log(`Parking lot status`);
    console.log(`Total Capacity : ${this.parkingLot.capacity}`);
    console.log(`Space availabe : ${this.parkingLot.availabe}`);
    console.log(`list car : `);

    if (this.parkingLot.cars.length === 0) {
      console.log(`Empty`);
    } else {
      this.parkingLot.cars.forEach((c, i) => {
        console.log(`${i + 1}. ${c.nopol} - ${c.owner}`);
      });
    }
  }

  //Mencari mobil berdasarkan nopol
  async findCar(nopol: string): Promise<void> {
    if (!this.parkingLot) {
      console.error("Please create parking area first");
      return;
    }

    const car = this.parkingLot.cars.find((c) => c.nopol === nopol);
    console.log(`Searching car ${nopol} .....`);
    await new Promise((resolve) => setTimeout(resolve, 2000));

    if (car) {
      console.log(`Result Found : Car ${car.nopol}, owner: ${car.owner}`);
    } else {
      console.error(`Car ${nopol} not found`);
    }
  }

  //   Mengosongkan semua parkiran
  async clearAll(): Promise<void> {
    if (!this.parkingLot) {
      console.error("Please create parking lot first");
      return;
    }

    console.log(`Driving out all car from the parking lot....`);
    await new Promise((resolve) => setTimeout(resolve, 4500));
    this.parkingLot.cars = [];
    console.log(`All cars already out from the praking lot`);
  }
}
