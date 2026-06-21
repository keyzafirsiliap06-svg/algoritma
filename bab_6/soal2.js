const prompt = require('prompt-sync')();

console.log('Selamat datang di Pasar Swalayan X');

let totalBelanja = parseInt(prompt('Masukkan total belanja: '));

if (totalBelanja >= 100000) {
    let totalBayar = totalBelanja * 0.90; 
    console.log(`Total harga setelah diskon: ${totalBayar}`);
} else {
    console.log('Anda tidak mendapatkan diskon');
    console.log(`Total yang harus dibayar: ${totalBelanja}`);
}