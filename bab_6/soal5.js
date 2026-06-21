const prompt = require('prompt-sync')();

let digit = prompt('Masukkan sebuah karakter (0-9): ');

if (digit >= '0' && digit <= '9') {
    let angka = parseInt(digit);
    console.log(`Hasil konversi = ${angka}`);
} else {
    console.log('Hasil konversi = -99');
}