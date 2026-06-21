const prompt = require('prompt-sync')();

console.log('Selamat datang di PT ABC');

const jamKerja = parseFloat(prompt('Masukkan jumlah jam kerja: '));

let gaji;

if (jamKerja <= 40) {
    gaji = jamKerja * 2000;
} else {
    gaji = (48 * 2000) + ((jamKerja - 48) * 3000);
}

console.log(`Gaji yang diterima: Rp ${gaji}`);