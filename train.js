/*
TASK-C

Shop nomli class tuzing, va bu class 3 xill parametr qabul qilsin.
Hamda classning quyidagdek 3'ta metodi bo'lsin:

1) qoldiq
2) sotish
3) qabul

Har bir metod ishga tushgan vaqtda log qilinsin

MASALAN:
const shop = new Shop(4, 5, 2)

shop.qoldiq();
natija qaytishi kerak: Hozir 20: 40'da 4'ta non, 5'ta lag'mon va 2'ta cola mavjud

shop.sotish("non", 3); & shop.qabul("cola", 4); & shop.qoldiq();
Natija qaytishi kerak: Hozir 20:50da 1ta non, 5ta lag'mon va 6ta cola mavjud!


*/

const moment = require("moment");



class Shop {
  constructor(non, lagmon, cola) {
    this.non = non;
    this.lagmon = lagmon
    this.cola = cola
  }

  // 1) Qoldiqi
  qoldiq() {
    const time = moment().format("HH:mm");
    console.log(
      `Hozir ${time}'da ${this.non}'ta non, ${this.lagmon}'ta lag'mon va ${this.cola}'ta cola mavjud!`
    );
  }

  // 2)
  sotish(mahsulot, soni) {
    const time = moment().format("HH:mm");
    if (mahsulot === "non") {
      if (this.non >= soni) {
        this.non -= soni;
        console.log(`Hozir ${time}'da ${soni}'ta non sotildi!`);
      } else {
        console.log(`Hozir ${time}'da omborda yetarli non yoq!`);
      }
    } else if (mahsulot === "lag'mon" || mahsulot === "lagmon") {
      if (this.lagmon >= soni) {
        this.lagmon -= soni;
        console.log(`Hozir ${time}'da ${soni}'ta lagmon sotildi`);
      } else {
        console.log(`Hozir ${time}'da omborda  lag'mon yoq!`);
      }
    } else if (mahsulot === "cola") {
      if (this.cola >= soni) {
        this.cola -= soni;
        console.log(`Hozir ${time}'da ${soni}'ta cola sotildi!`);
      } else {
        console.log(`Hozir ${time}'da omborda yetarli cola yoq `);
      }
    } else {
      console.log(`Hozir ${time}'da bunday mahsulot yoq`);
    }
  }

  // 3) Yangi
  qabul(mahsulot, soni) {
    const time = moment().format("HH:mm");
    if (mahsulot === "non") {
      this.non += soni;
      console.log(`Hozir ${time}'da ${soni}'ta non qabul qilindi!`);
    } else if (mahsulot === "lag'mon" || mahsulot === "lagmon") {
      this.lagmon += soni;
      console.log(`Hozir ${time}'da ${soni}'ta lag'mon qabul qilindi!`);
    } else if (mahsulot === "cola") {
      this.cola += soni;
      console.log(`Hozir ${time}'da ${soni}'ta cola qabul qilindi!`);
    } else {
      console.log(`Hozir ${time}'da bunday mahsulot qabul qilinmaydi!`);
    }
  }
}

//call :
const shop = new Shop(4, 5, 2);

shop.qoldiq();
shop.sotish( 3); // non
shop.qabul( 4) // cola
shop.qoldiq();
