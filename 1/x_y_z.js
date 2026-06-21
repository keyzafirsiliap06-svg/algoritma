const prompt = require('prompt-sync')();

let x = parseInt(prompt('Masukkan nilai x: '));
let y = parseInt(prompt('Masukkan nilai y: '));
let z = parseInt(prompt('Masukkan nilai z: '));

let temp = x;
x = z;
z = temp;

console.log(`${x} ${y} ${z}`);