const prompt = require('prompt-sync')();

const semurBerjalan = (cm) => {
    let km = Math.floor(cm / 100000);
    let sisaCmKm = cm % 100000;

    let m = Math.floor(sisaCmKm / 100);
    let sisaCmM = sisaCmKm % 100;

    return `${km} km, ${m} m, ${sisaCmM} cm`;
}

const cm = parseInt(prompt('masukan nilai cm: '));
console.log(semurBerjalan(cm));