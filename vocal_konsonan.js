const prompt = require('prompt-sync')();

let huruf = prompt('Masukan huruf: ');

let vokal = ['a', 'i', 'u', 'e', 'o'];

if (vokal.includes(huruf.toLowerCase())) {
    console.log(`${huruf} adalah huruf vokal`);
} else {    
    console.log(`${huruf} adalah huruf konsonan`);
}
