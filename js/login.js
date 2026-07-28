var formularioLogin = document.getElementById("formularioLogin");

formularioLogin.addEventListener("submit", function(evento) {

    evento.preventDefault();

    var campoCorreo = document.getElementById("correo");
    var campoContrasena = document.getElementById("contrasena");
    var mensajeLogin = document.getElementById("mensajeLogin");

    var correoIngresado = campoCorreo.value;
    var contrasenaIngresada = campoContrasena.value;

    var correoCorrecto = "usuario@alkewallet.com";
    var contrasenaCorrecta = "1234";

    if (correoIngresado === "") {

        mensajeLogin.innerHTML = "Debe ingresar su correo electrónico.";
        mensajeLogin.style.display = "block";

    } else if (contrasenaIngresada === "") {

        mensajeLogin.innerHTML = "Debe ingresar su contraseña.";
        mensajeLogin.style.display = "block";

    } else if (
        correoIngresado === correoCorrecto &&
        contrasenaIngresada === contrasenaCorrecta
    ) {

        mensajeLogin.style.display = "none";

        window.location.href = "menu.html";

    } else {

        mensajeLogin.innerHTML = "El correo o la contraseña son incorrectos.";
        mensajeLogin.style.display = "block";

    }

});