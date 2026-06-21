const prompt = require('prompt-sync')();

let angka = parseInt(prompt('Masukan angka: '));

if (angka % 2 === 0) {
    console.log(`${angka} adalah angka genap`);
}
else {
    console.log(`${angka} adalah angka ganjil`);
}
