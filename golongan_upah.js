const prompt = require('prompt-sync')();

console.log('semangat bekerja di PT ABC');

let nama = prompt('Masukkan nama Anda: ');
let golongan = prompt('Masukkan golongan Anda (A, B, C, D): ').toUpperCase();
let jamKerja = parseFloat(prompt('Masukkan jumlah jam kerja: '));

let upahPerJam;

if (golongan === 'A'){
    upahPerJam = 4000;
}else if (golongan === 'B'){
    upahPerJam = 5000;
}else if (golongan === 'C'){
    upahPerJam = 6000;
}else if (golongan === 'D'){
    upahPerJam = 7500;
}else {
    console.log('Golongan tidak valid. Harap masukkan golongan A, B, C, atau D.');
}

let gaji;

if (jamKerja <= 48){
    gaji = jamKerja * upahPerJam;
}else{
    gaji = (48 * upahPerJam) + ((jamKerja - 48) * 3000);
}

console.log(`Nama: ${nama}`);
console.log(`Golongan: ${golongan}`);
console.log(`Jumlah Jam Kerja: ${jamKerja}`);
console.log(`Gaji yang diterima: Rp ${gaji}`);