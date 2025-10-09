let rol = "cipito";

if (rol === "admin") {
    console.log("Tienes Acceso Total");
}
else if (rol === "user") {
    console.log("Tienes Acceso limitado");
}
else if (rol === "guest") {
    console.log("Debes iniciar Sesion");
}
else {
    console.log("Rol no valido");
}