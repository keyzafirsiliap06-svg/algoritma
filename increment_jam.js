const prompt = require('prompt-sync')();

let waktu = prompt('Masukan tanggal pertama (format: YYYY-MM-DD): ');
let data = waktu.split("-");

let jam = parseInt(data[0]);
let menit = parseInt(data[1]);
let detik = parseInt(data[2]);

detik ++;

if (detik === 60) {
    detik = 0;
    menit ++;
    if (menit === 60) {
        menit = 0;
        jam ++;
        if (jam === 24) {
            jam = 0;
        }
    }
} 

console.log(`Waktu setelah ditambahkan 1 detik adalah ${jam}:${menit}:${detik}`);