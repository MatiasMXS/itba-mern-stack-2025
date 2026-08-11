/*var personas = [];

for (let i = 0; i < 5; i++) {
  const nombre = prompt("ingrese su nombre");
  const apellido = prompt("ingrese su apellido");
  const nombreEnMayusculas = nombre.charAt(0).toUpperCase() + nombre.slice(1);
  const apellidoEnMayusculas = apellido.toLocaleUpperCase();
  personas[i] = nombreEnMayusculas + " " + apellidoEnMayusculas;
}

personas= personas.sort();
console.log("lista de personas:", personas);*/

/*var nicknames = [];
var nickname = prompt("ingrese su nickname");
while (nickname !== "0") {
  if (nickname === nickname.toLowerCase()) {
    nickname = nickname + Math.round(Math.random() * 100000);
    nicknames.push(nickname);
  } else {
    alert("el nickname debe estar en minúscula");
  }
  nickname = prompt("ingrese su nickname");
}

console.log("lista de nicknames:", nicknames);*/

const producto = function(nombre, precio, disponible, stock) {
  this.nombre = nombre;
  this.precio = precio;
  this.disponible = disponible;
  this.stock = stock;
  this.caracteristicas = [];
  // Esto es un método
  this.cotizacionDolar = function() {
    const precioFinal = this.precio / 350;
    return precioFinal;
  },
 
  // Otro método para mostrar la información
  mostrarInfo: function() {
    // 'this.nombre' se refiere a la propiedad 'nombre' de ESTE objeto
    console.log(`Producto: ${this.nombre} - Precio Original: $${this.precio}`);
  }
};
