const fs = require('fs'); // Requerimos el módulo
 
// Leer un archivo de forma asíncrona (la forma preferida)
fs.readFile('./mi_archivo.txt', 'utf8', (err, data) => {
  if (err) {
    console.error("Error al leer:", err);
    return;
  }
  console.log("Contenido del archivo:", data);
});
 
// Escribir en un archivo de forma asíncrona
const nuevoContenido = 'Escribiendo en un archivo con Node.js';
fs.writeFile('./nuevo_archivo.txt', nuevoContenido, (err) => {
  if (err) throw err;
  console.log('¡El archivo ha sido guardado!');
});