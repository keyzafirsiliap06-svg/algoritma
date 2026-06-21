const prompt = require('prompt-sync')();

let bilangan = parseInt(prompt('Masukkan sebuah bilangan bulat: '));

if (isNaN(bilangan)){
    console.log('input harus berupa angka');
} else if (bilangan > 0){
    console.log(`${bilangan} adalah bilangan positif`);
    if (bilangan % 4 === 0 ){
        console.log(`${bilangan} adalah kelipatan 4`);
    }else{
        console.log(`${bilangan} bukan kelipatan 4`);
    }
} else if (bilangan < 0){
    console.log(`${bilangan} adalah bilangan negatif`);
} else {
    console.log(`${bilangan} adalah nol`);
}