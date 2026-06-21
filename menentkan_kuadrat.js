const prompt =  require('prompt-sync')();

let x = parseInt(prompt('Masukan nilai x: '));
let y = parseInt(prompt('Masukan nilai y: '));

if (x > 0 && y > 0) {
    console.log('Kuadran I');
} else if (x < 0 && y > 0) {
    console.log('Kuadran II');
} else if (x < 0 && y < 0) {
    console.log('Kuadran III');
}else if (x > 0 && y < 0) {
    console.log('Kuadran IV');
}else if (x == 0 && y == 0) {
    console.log('Titik pusat');
}else if (x == 0) {
    console.log('Titik pada sumbu y');
}else if (y == 0) {
    console.log('Titik pada sumbu x');
}else {
    console.log('Titik tidak berada di kuadran atau sumbu');
}