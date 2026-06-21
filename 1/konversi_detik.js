const prompt = require('prompt-sync')();

const konversiDetik = (detik) => {
    const hari =  Math.floor(detik / 86400);
    const sisaDetikHari = detik % 86400;

    const jam = Math.floor(sisaDetikHari / 3600);
    const sisaDetikJam = sisaDetikHari % 3600;

    const menit = Math.floor(sisaDetikJam / 60);
    const sisaDetikMenit = sisaDetikJam % 60;

    return `${hari} hari, ${jam} jam, ${menit} menit, ${sisaDetikMenit} detik`;
}

let detik = parseInt(prompt('Masukan jumlah detik: '));
console.log(konversiDetik(detik));