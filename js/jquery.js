$(document).ready(function () {

    /*
    Efecto visual para las tarjetas del menú principal.
    Primero se ocultan y después aparecen lentamente.
    */

    var tarjetasMenu = $(".card");

    tarjetasMenu.hide();

    tarjetasMenu.fadeIn(1000);


    /*
    Búsqueda de contactos en la pantalla de enviar dinero.
    Se revisa cada contacto y se ocultan los que no coinciden
    con el texto escrito por el usuario.
    */

    $("#buscarContacto").keyup(function () {

        var textoBuscado = $("#buscarContacto").val();

        var textoEnMinusculas = textoBuscado.toLowerCase();

        var opcionesContactos = $("#listaContactos option");

        opcionesContactos.each(function () {

            var nombreContacto = $(this).text();

            var nombreEnMinusculas = nombreContacto.toLowerCase();

            var posicionDelTexto = nombreEnMinusculas.indexOf(
                textoEnMinusculas
            );

            if (posicionDelTexto >= 0) {

                $(this).show();

            } else {

                $(this).hide();

            }

        });

    });


    /*
    Efecto para los mensajes de depósito.
    Cuando aparece un mensaje, se muestra lentamente.
    */

    $("#formularioDeposito").submit(function () {

        $("#mensajeDeposito").hide();

        $("#mensajeDeposito").fadeIn(700);

    });


    /*
    Efecto para los mensajes de transferencia.
    */

    $("#formularioTransferencia").submit(function () {

        $("#mensajeTransferencia").hide();

        $("#mensajeTransferencia").fadeIn(700);

    });

});