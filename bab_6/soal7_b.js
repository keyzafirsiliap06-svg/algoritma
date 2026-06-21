const prompt = require('prompt-sync')();

let angka = parseInt(prompt('Masukan bilangan positif: '));

let romawi = '';

while (angka >= 1000){
    romawi += 'M';
    angka -= 1000
}
while (angka >= 900){
    romawi += 'CM';
    angka -= 900;
}
while (angka >= 500){
    romawi += 'D';
    angka -= 500;
}
while (angka >= 400){
    romawi += 'CD';
    angka -= 400
}
while (angka >= 100){
    romawi += 'C';
    angka -= 100;
}
while (angka >= 90){
    romawi += 'XC';
    angka -= 90;
}
while (angka >=50){
    romawi += 'L';
    angka -= 50;
}
while (angka >= 40){
    romawi += 'XL';
    angka -= 40;
}
while (angka >= 10){
    romawi += 'X';
    angka -= 10;
}
while (angka >= 9){
    romawi += 'XI';
    angka -= 9;
}
while (angka >= 5){
    romawi += 'V';
    angka -= 5;
}
while (angka >= 4){
    romawi += 'VI';
    angka -= 4;
}
while (angka >= 1){
    romawi += 'I';
    angka -= 1;
}

console.log(`Angka romawi: ${romawi}`);
