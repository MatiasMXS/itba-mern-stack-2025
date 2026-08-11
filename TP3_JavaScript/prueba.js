var entrada = confirm("¿Tiene entrada?");
var edad = prompt("¿que Edad Tiene?");

if (edad >= 18 && entrada === true) {
  console.log("Puede ingresar");
  alert("Puede ingresar");
} else {
  console.error("Tiene proivido el ingreso");
  alert("Tiene proivido el ingreso");
}
