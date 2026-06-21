const prompt = require('prompt-sync')();

let tahun = parseInt(prompt('Masukkan tahun Masehi: '));

if (isNaN(tahun)) {
    console.log('Input harus berupa angka.');
} else if (tahun % 4 === 0) {
    console.log(`${tahun} adalah tahun kabisat.`);
} else {
    console.log(`${tahun} bukan tahun kabisat.`);
}