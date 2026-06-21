const prompt = require('prompt-sync')();

let tanggal1 = prompt('Masukan tanggal pertama (format: YYYY-MM-DD): ');
let data1 = tanggal1.split("-");

let hari1 = parseInt(data1[0]);
let bulan1 = parseInt(data1[1]);
let tahun1 = parseInt(data1[2]);

let tanggal2 = prompt('Masukan tanggal kedua (format: YYYY-MM-DD): ');
let data2 = tanggal2.split("-");

let hari2 = parseInt(data2[0]);
let bulan2 = parseInt(data2[1]);
let tahun2 = parseInt(data2[2]);

const totalHari1 = tahun1 * 365 + bulan1 * 30 + hari1;
const totalHari2 = tahun2 * 365 + bulan2 * 30 + hari2;

const selisihHari = Math.abs(totalHari1 - totalHari2);

console.log(`Jarak antara tanggal ${tanggal1} dan ${tanggal2} adalah ${selisihHari} hari.`);
