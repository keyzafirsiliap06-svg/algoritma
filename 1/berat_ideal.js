const promprt = require('prompt-sync')();

const beratIdeal = (tinggi) => {
    return (tinggi - 100) * 0.9;
}

const tinggi = parseInt(promprt('masukan tinggi badan: '));
console.log(beratIdeal(tinggi));