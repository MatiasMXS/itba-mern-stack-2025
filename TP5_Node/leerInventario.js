const fs = require('fs'); // Requerimos el módulo
 
// Leer un archivo de forma asíncrona (la forma preferida)
const leer = function() {
fs.readFile('./inventario.txt', 'utf8', (err, data) => {
  if (err) {
    console.error("Error al leer:", err);
    return;
  }
  console.log("Contenido del archivo:", data);
});
}

leer();