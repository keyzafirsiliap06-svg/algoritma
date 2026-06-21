const prompt = require('prompt-sync')();

const konversiHari = (hari) => {
    const tahun = Math.floor (hari / 365);
    const sisaHariTahun = hari % 365;

    const bulan = Math.floor (sisaHariTahun / 30);
    const sisaHariBulan = sisaHariTahun % 30;

    return `${tahun} tahun, ${bulan} bulan, ${sisaHariBulan} hari`;
}

let hari = parseInt(prompt('Masukan jumlah hari: '));
console.log(konversiHari(hari));