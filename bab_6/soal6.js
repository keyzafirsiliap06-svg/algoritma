const prompt = require('prompt-sync')();

let belanja = parseInt(prompt('Masukan total belanja (Rp): '));

let sisa = belanja % 25;
let pembulatan;

if (sisa === 0){
    pembulatan = belanja;
} else {
    pembulatan = belanja - sisa;
}

console.log(`Total belanja asli : Rp ${belanja}`);
console.log(`Hasil pembulatan   : Rp ${pembulatan}`);