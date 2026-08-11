const estaDisponible = function(producto) {
    if (producto.stock > 0) {
        return true;
    } else {
        return false;
    }
}

const obtenerInfo = function (producto){
    return `nombre ${producto.nombre} - stock: ${producto.stock} - precio: ${producto.precio}`;
}

module.exports = {
  estaDisponible: estaDisponible,
  obtenerInfo: obtenerInfo
};