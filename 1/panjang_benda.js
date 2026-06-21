const prompt = require('prompt-sync')();

const panjangBenda = (m) => {
    let inch = m * 39.3701;

    let kaki = Math.floor(inch / 12);
    let sisaInch = inch % 12;

    let yard = Math.floor(kaki / 3);
    let sisaKaki = kaki % 3;

    return `${yard} yard, ${sisaKaki} kaki, ${sisaInch.toFixed(2)} inch`;
}

const m = parseInt(prompt('masukan nilai m: '));
console.log(panjangBenda(m));