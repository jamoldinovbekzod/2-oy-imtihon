// 100.Quyidagi namunani kuzatgan holda funksiya yasang.

// function takrorlashh(str) {
//     let bolak = str.split("*");
//     let natija = "";
//     for (let i = 0; i < bolak[1]; i++) {
//         natija += "<" + bolak[0] + "></" + bolak[0] + ">";
//     }
//     return natija;
// }
// console.log(takrorlashh("div*2"));

// 101.Funksiya butun son qabul qilsa, 1dan ushbu butun
// songacha bo’lgan sonlar yig’indisini qaytarsin.

// function yigindi(son) {
//     let umumiy = 0;
//     for (let i = 1; i <= son; i++) {
//         umumiy += i;
//     }
//     return umumiy;
// }
// console.log(yigindi(3));

// 102.Funskiya son va object qabul qiladi. Objectni ichida min va
// max degan propertilar mavjud. Agar ushbu son min va maxni
// oralig’ida bo’lsa funksiya true qaytarsin, aks holda false

// function qiymat(son, object) {
//     if (son >= object.min && son <= object.max) {
//         return true;
//     } else {
//         return false;
//     }
// }
// console.log(qiymat(5, { min: 0, max: 5 }));

// 103.Funksiya son qabul qiladi, agar ushbu sonni kvadratga
// ko’tarsak, ushbu natijaning oxirigi qiymati sonning o’ziga teng
// bo’lsa funksiya true qaytarsin, aks holda false.

// function kvadrat(son) {
//     let sonKvadrati = (son * son) % 10;
//     if (son === sonKvadrati) {
//         return true;
//     }
//     return false;
// }
// console.log(kvadrat(3));

// 104.Funksiya massiv qabul qiladi. Funksiya massivning elementlariga o’sha elementning indexini qo’shgan holda yangi
// massiv qaytarsin.

// function massive(arr) {
//     let almashtr = [];
//     for (let i = 0; i < arr.length; i++) {
//         almashtr.push(arr[i] + i);
//     }
//     return almashtr;
// }
// console.log(massive([0, 0, 0, 0]));

// 105.Funksiya ichimliklar massivini qabul qiladi. Funksiya
// ichida shakari yo’q ichimlilarinigina qaytarishi kerak. Ichida
// shakari bor ichimliklar ro’yxati:
// cola
// fanta

// function ichimlik(nomlari) {
//     let yangi = [];
//     for (let i = 0; i < nomlari.length; i++) {
//         if (nomlari[i] !== "cola" && nomlari[i] !== "fanta") {
//             yangi.push(nomlari[i]);
//         }
//     }
//     return yangi;
// }

// console.log(ichimlik(["cola", "water", "fanta"]));

// 106.Funksiya son qabul qilsa, Funksiya ushbu sonda nechta
// raqam borligini qaytarsin.

// function soni(son) {
//     let yangi = String(son);
//     return yangi.length;
// }

// console.log(soni(12345));

// 107.Funksiya son qabu qilsa, ushbu funksiya sonning raqamlari
// o’rni istalgancha almashtirib eng katta hosil bo’lishi mumkin
// bo’lgan sonni qaytarsin.



// 108.Funksiya 2ta sonlar oralig’ini qabul qiladi. Funksiya ushbu
// oraliqdan bironta random son qaytarsin.

// function randomSon(min, max) {
//     return Math.floor(Math.random() * (max - min + 1)) + min;
// }

// console.log(randomSon(1, 10));

// 109.Funksiya son qabul qiladi. Ushbu funksiya ushbu son narissistik son bo’lsa true qaytarsin, aks holda false. Narissistik son
// degani sonning har bir raqamini sonning uzunligi miqdorida
// darajaga ko’tarib qo’shib chiqilganda o’ziga teng bo’lgan son.

// function narissistik(son) {
//     let raqam = String(son);
//     let uzunlik = raqam.length;
//     let yigindi = 0;
//     for (let i = 0; i < uzunlik; i++) {
//         yigindi += Number(raqam[i]) ** uzunlik;
//     }

//     if (yigindi === son) {
//         return true;
//     } else {
//         return false;
//     }
// }
// console.log(narissistik(370));
// console.log(narissistik(123));

// 110.Funksiya string qabul qiladi.Funksiya ushbu stringda
// nechta katta harf ishtirok etganin qaytarsin.

// function kattaHarf(str) {
//     let sanoq = 0;
//     for (let i = 0; i < str.length; i++) {
//         if (str[i] === str[i].toUpperCase() && str[i] !== " ") {
//             sanoq++;
//         }
//     }
//     return sanoq;
// }
// console.log(kattaHarf("Salom DUNYO"));
