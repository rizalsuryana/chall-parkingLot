import { Car } from "./models/Car.js";
import { EnigPark } from "./EnigPark.js";

const ParkingApp = async () => {
  const park = new EnigPark();

  park.createPark(2);

  // Buat beberapa mobil
  const car1 = new Car("B 1234 CD", "Bobon");
  const car2 = new Car("C 5678 DE", "Coki");
  const car3 = new Car("D 890 EF", "Doni");

  // parkir mobil satu-satu
  await park.park(car1);
  await park.park(car1);
  await park.park(car2);
  await park.park(car3);

  //cek status parkiran
  await park.check();

  // keluarkan satu mobil
  await park.leave("B 1234 CD");

  //cek status parkiran
  await park.check();

  // cari mobil
  await park.findCar("C 5678 DE");
  await park.findCar("B 1234 CD");

  // keluarkan semua mobil
  await park.clearAll();

  //cek lg
  await park.check();
};

ParkingApp();
