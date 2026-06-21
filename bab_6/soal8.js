const prompt = require('prompt-sync')();

let nilaiAwal = parseInt(prompt('Masukan nilai pixel: '));
let nilaiAkhir = nilaiAwal;

if (nilaiAkhir > 255) {
    nilaiAkhir = 255;
}else if (nilaiAkhir < 0){
    nilaiAkhir = 0
}

console.log(`Nilai awal             : ${nilaiAwal}`);
console.log(`Nilai setelah clipping : ${nilaiAkhir}`);