const prompt = require('prompt-sync')();

let beratBadan = parseFloat(prompt('Masukan berat badan (kg): '));
let tinggiBadan = parseFloat(prompt('Masukan tinggi badan (cm): '));

let beratIdeal = tinggiBadan - 100;
let selisih = Math.abs(beratBadan - beratIdeal);

if (selisih <= 2) {
    console.log('ideal');
} else {
    console.log('Tidak ideal ');
}

console.log(`Berat ideal = ${beratIdeal}kg`);