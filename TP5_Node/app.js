const estaDisponible = require('./productoUtils').estaDisponible;
const obtenerInfo = require('./productoUtils').obtenerInfo;

const productoPrueba1 = {
    nombre: "Monitor",
    stock: 10,
    precio: 50000
}

const productoPrueba2 = {
    nombre: "Teclado",
    stock: 0,
    precio: 15000
}
console.log(obtenerInfo(productoPrueba1));
console.log("¿Está disponible?", estaDisponible(productoPrueba1)); // true
console.log(obtenerInfo(productoPrueba2));
console.log("¿Está disponible?", estaDisponible(productoPrueba2)); // false
