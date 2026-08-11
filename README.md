# ITBA MERN Stack — 2026

Trabajos practicos del curso de **desarrollo web full-stack MERN** (MongoDB, Express, React, Node.js) del Instituto Tecnologico de Buenos Aires (ITBA).

Recorrido desde los fundamentos de HTML/CSS hasta servidores con Express y Node.js.

## Estructura del repositorio

| Carpeta | Contenido |
|---|---|
| `TP1_HTML/` | Paginas web en HTML puro: blog, receta, comparativa de laptops, perfil, formulario de inscripcion |
| `TP2_CSS/` | Estilos CSS: biografia, hero-banner, media queries, flexbox |
| `TP3_JavaScript/` | Ejercicios de JavaScript basico: IVA, validacion de contrasena, carrito con `confirm`/`prompt` |
| `TP4_JavaScript_Avanzado/` | JavaScript avanzado: arreglos, objetos, metodos de array |
| `TP5_Node/` | Introduccion a Node.js: modulos (`require`/`module.exports`), sistema de archivos (`fs`) |
| `TP6_Express/` | Servidor Express: rutas, middlewares, logger y autenticacion simple |
| `Spring3_Node/` | Ejercicios de la materia: servidor HTTP con `http`, modulos propios, lectura/escritura de archivos |
| `Practicas/` | Practicas sueltas de clase (flexbox, media queries, layout de blog) |

## Detalle por TP

### `TP1_HTML/`
| Archivo | Descripcion |
|---|---|
| `blog.html` | Blog de Cuarteto de Nos: header, nav, secciones, formulario de contacto |
| `receta.html` | Receta de lomito con lista de ingredientes y pasos |
| `comparativa.html` | Comparativa de notebooks (ASUS, Lenovo, MSI) con tablas e imagenes |
| `mi_perfil.html` | Perfil personal con foto, hobbies y datos |
| `inscripcion.html` | Formulario de inscripcion con campos de texto, select y botones |

### `TP2_CSS/`
| Archivo | Descripcion |
|---|---|
| `biografia.html` + `style.css` | Biografia con estilos: tipografias, colores, layout |
| `hero-banner.html` + `style2.css` | Hero banner con fondo, media queries y Google Fonts |
| `concierto_fondo.jpg` | Imagen de fondo del hero banner |

### `TP3_JavaScript/`
| Archivo | Descripcion |
|---|---|
| `ejercicio1.js` | Calculo de IVA y precio final de una silla |
| `ejercicio2.js` | Validacion de contrasena con `prompt` y `alert` |
| `ejercicio3.js` | Carrito de compras con `confirm` y `prompt` |
| `prueba.html` / `prueba.js` / `prueba2.js` | Archivos de prueba de ejercicios en clase |

### `TP4_JavaScript_Avanzado/`
| Archivo | Descripcion |
|---|---|
| `prueba.js` | Ejercicios comentados: lista de personas con `sort`, generador de nicknames con `Math.random` |
| `app.html` | Pagina de prueba que carga `prueba.js` |

### `TP5_Node/`
| Archivo | Descripcion |
|---|---|
| `app.js` | Uso de modulos para verificar stock e info de productos |
| `productoUtils.js` | Modulo con `estaDisponible()` y `obtenerInfo()` |
| `leerInventario.js` | Lectura asincrona de `inventario.txt` con `fs` |
| `logger.js` | Escritura en `sistema.log` con `fs.appendFile` |
| `inventario.txt` | Archivo de datos del inventario |

### `TP6_Express/`
| Archivo | Descripcion |
|---|---|
| `server.js` | API REST de Muebleria Jota: rutas GET/POST de productos, `express.json()` |
| `auth-guard.js` | Middleware de autenticacion por token en header `authorization` |
| `mi.logger.js` | Middleware de logging de peticiones |
| `package.json` | Dependencias: express, nodemon |

### `Spring3_Node/`
| Archivo | Descripcion |
|---|---|
| `server.js` | Servidor HTTP nativo con rutas `/`, `/productos` y 404 |
| `index.js` + `calculadoraPrecios.js` | Modulos propios: `sumarIva()` y `calcularDescuento()` |
| `prueba.js` | Lectura y escritura de archivos con `fs` |
| `mi_archivo.txt` / `nuevo_archivo.txt` | Archivos de prueba de `fs` |
| `PruebaNode/` | Segundo servidor HTTP (misma estructura que `server.js`) |

### `Practicas/`
| Archivo | Descripcion |
|---|---|
| `index.html` | Maquetado de blog con flexbox |
| `style.css` | Estilos: tarjetas de producto, media queries, tipografias |

## Como ejecutar

**HTML/CSS (TP1, TP2, Practicas):** abrir los `.html` en el navegador.

**JavaScript (TP3, TP4):** ejecutar en la consola del navegador o con Node:

```bash
node TP3_JavaScript/ejercicio1.js
```

**Node.js (TP5):**

```bash
node TP5_Node/app.js
node TP5_Node/leerInventario.js
```

**Express (TP6):**

```bash
cd TP6_Express
npm install
npm run dev        # o npm start
```

**Servidor HTTP (Spring3):**

```bash
node Spring3_Node/server.js
# luego abrir http://localhost:3000
```

## Nota sobre repos excluidos

Dentro de `2025\ITBA\` tambien hay proyectos que **no** forman parte de este repositorio porque ya tienen su propio repo en GitHub o pertenecen a companeros de curso:

- `Ejercicio/` → ya publicado en `MatiasMXS/Ejercicio_ITBA_clase9`
- `Ejercicio_Sprint5/` → ya publicado en `MatiasMXS/Ejercicio_ITBA_Sprint5`
- `Ejercicio_spring5_RRD/` → repo del companero `csandobal`
- `TP_final/` → TP final grupal publicado por `SrNanu`
- `Ejercicio_Sprint5_Actividad_Par/` → carpeta sin contenido
- `Kit de imagenes/` y `.zip` → recursos del TP final, no usados por los TPs de este repo

## Autor

- **Moreno Brizuela Matias Francisco**
- Curso: MERN Stack (ITBA)
- Anio: 2026
