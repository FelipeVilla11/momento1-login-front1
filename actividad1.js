function iniciarSesion() {
    const USUARIO_CORRECTO = "admin";
    const CONTRASENA_CORRECTA = "1234";

    let intentos = 1;

    while (intentos <= 3) {
        let usuario = prompt("Ingresa tu usuario:");
        let contrasena = prompt("Ingresa tu contraseña:");

        if (usuario === USUARIO_CORRECTO && contrasena === CONTRASENA_CORRECTA) {
            console.log("Bienvenido al sistema.");
            break;
        } else {
            if (intentos < 3) {
                console.log("Datos incorrectos. Vas en el intento número " + intentos + ".");
            } else {
                console.log("Has agotado los 3 intentos. Usuario bloqueado.");
            }
        }

        intentos++;
    }
}

iniciarSesion();