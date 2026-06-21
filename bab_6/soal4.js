const prompt = require('prompt-sync')();

let a = parseInt(prompt('Masukan sisi a: '));
let b = parseInt(prompt('Masukan sisi b: '));
let c = parseInt(prompt('Masukan sisi c: '));

let kiri = a * a + b * b;
let kanan = c  * c;

if (kiri === kanan){
    console.log('segitiga siku-siku');
} else if (kiri > kanan){
    console.log('segitiga lancip');
} else {
    console.log('segitiga tumpul');
}