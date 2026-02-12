import { listkar } from "./list-komponen-komputer";

listkar.map((data, index) => {
  console.log((index + 1) + ". Merek: " + data.brand + " Model: " + data.partName + " Daya: " + data.powerDraw + " Watt Harga: Rp " + data.price);
});
