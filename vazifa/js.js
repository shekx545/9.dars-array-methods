// 1. Elementlarni juftlashtirish

function juftson() {
    let sonlar = [1, 2, 3, 4, 5, 6];

    for (let i = 0; i < sonlar.length; i++) {
        if (sonlar[i] % 2 === 0) {
            console.log(sonlar[i]);
        }
    }
}

juftson();

// 2. Elementlarni ikki barobarga oshirish

function oshirish() {
    let sonlar = [1, 2, 3, 4];

    for (let i = 0; i < sonlar.length; i++) {
        console.log(sonlar[i] * 2);
    }
}

oshirish();


// 3. . Elementlar yig‘indisi

function oshirish() {
    let sonlar = [5, 10, 15];

    for (let i = 0; i < sonlar.length; i++) {
        console.log(sonlar[i] + 2);
    }
}

oshirish();

// 4. Massivni stringga aylantirish

const fruits = ["Olma", "Banan", "Uzum"];

let natija1 = fruits.join();
console.log(natija1);         

// 5. Matnlardan uzunroq so‘zlarni topish
// Masalan, uzunligi 4 belgidan katta bo'lgan so'zlarni filter qilamiz

const fruit = ["apple", "kiwi", "banana", "pear"];

const uzunsoz = fruit.filter(function (item) {
    return item.length > 4;
});

console.log(uzunsoz);

// 6. Massivlarni birlashtirish

const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

const birlash = arr1.concat(arr2);
// yoki: const birlash = [...arr1, ...arr2];

console.log(birlash); 

// 7. Negativ sonlarni ajratib olish

const sonlar1 = [10, -5, 20, -15, 30];

const minuslar = sonlar1.filter(function (item) {
    return item < 0;
});

console.log(minuslar);

// 8. Elementlarni keyingi qiymatga o‘zgartirish

function qoshish() {
    let sonlar = [3, 5, 7];

    for (let i = 0; i < sonlar.length; i++) {
        console.log(sonlar[i] + 1);
    }
}

qoshish();

// 9. . Element mavjudligini tekshirish
const sonlar = [5, 10, 15, 20];

console.log(sonlar.includes(10)); // true
console.log(sonlar.includes(25)); // false

// 10. Masala: Matndan barcha "e" harflarini olib tashlang.

let str = "JavaScript Metodlari";

console.log(str.lastIndexOf("e"));
2222