const prompt = require('prompt-sync')();

let bilangan1 = parseInt(prompt('Masukan bilangan bulat pertama: '));
let bilangan2 = parseInt(prompt('Masukan bilangan bulat kedua: '));
let bilangan3 = parseInt(prompt('Masukan bilangan bulat ketiga: '));

let terkecil = bilangan1;
let terbesar = bilangan1;

if (bilangan2 < terkecil) {
    terkecil = bilangan2;
}

if (bilangan3 < terkecil) {
    terkecil = bilangan3;
}

if (bilangan2 > terbesar) {
    terbesar = bilangan2;
}

if (bilangan3 > terbesar) {
    terbesar = bilangan3;
}

console.log(`Bilangan terbesar: ${terbesar}`);
console.log(`Bilangan terkecil: ${terkecil}`);