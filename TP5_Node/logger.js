const fs = require('fs');
function log(mensaje) {
    return `Mensaje: ${mensaje} - fecha: ${new Date().toLocaleDateString()} - hora: ${new Date().toLocaltimeString()} \n`;
}

const nuevoContenido = 'Mensaje de la actividad 3';
fs.appendFile('./sistema.log', nuevoContenido, (err) => {
  if (err) throw err;
  console.log('¡El archivo ha sido guardado!');
});