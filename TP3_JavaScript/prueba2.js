//Ingresar un numero y encontrar los múltiplos de 2, 3 y 5 que hay entre 1 y ese número
var limite = parseInt(prompt('Ingrese un número'));
var multiplo2 = 0;
var multiplo3 = 0;
var multiplo5 = 0;

for (var i = 1; i <= limite; i++) {
    if (i % 2 == 0) {
        multiplo2++;
    }
    if (i % 3 == 0) {
        multiplo3++;
    }
    if (i % 5 == 0) {
        multiplo5++;
    }
}

console.log(`Los múltiplos de 2 entre 1 y ${limite} son ${multiplo2}`);
console.log(`Los múltiplos de 3 entre 1 y ${limite} son ${multiplo3}`);
console.log(`Los múltiplos de 5 entre 1 y ${limite} son ${multiplo5}`);

