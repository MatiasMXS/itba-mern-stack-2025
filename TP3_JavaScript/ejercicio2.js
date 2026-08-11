const contrasenaCorrecta = "4257xt";
var res = prompt("Ingrese su contraseña");

if (res ===contrasenaCorrecta) {
    alert("¡Acceso concedido!");
} else if (res ===""){
   alert("No se ingresó ninguna contraseña"); 
} else{
    alert("Contraseña incorrecta. Acceso denegado.");
}