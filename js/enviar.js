var saldoDisponible = obtenerSaldo();

var elementoSaldoTransferencia = document.getElementById(
    "saldoTransferencia"
);

var formularioTransferencia = document.getElementById(
    "formularioTransferencia"
);

var botonAgregarContacto = document.getElementById(
    "agregarContacto"
);

var listaContactos = document.getElementById(
    "listaContactos"
);


elementoSaldoTransferencia.innerHTML = formatearDinero(
    saldoDisponible
);


function mostrarContactos() {

    var contactosGuardados = obtenerContactos();

    listaContactos.innerHTML = "";

    var posicion = 0;

    while (posicion < contactosGuardados.length) {

        var nombreContacto = contactosGuardados[posicion];

        var nuevaOpcion = document.createElement("option");

        nuevaOpcion.text = nombreContacto;

        nuevaOpcion.value = nombreContacto;

        listaContactos.add(nuevaOpcion);

        posicion = posicion + 1;

    }

}


botonAgregarContacto.addEventListener(
    "click",
    function () {

        var campoNuevoContacto = document.getElementById(
            "nuevoContacto"
        );

        var nombreNuevoContacto = campoNuevoContacto.value;

        nombreNuevoContacto = nombreNuevoContacto.trim();


        if (nombreNuevoContacto === "") {

            alert("Debe ingresar el nombre del contacto.");

        } else {

            var contactosGuardados = obtenerContactos();

            var contactoRepetido = false;

            var posicion = 0;


            while (posicion < contactosGuardados.length) {

                var contactoActual = contactosGuardados[posicion];

                if (
                    contactoActual.toLowerCase() ===
                    nombreNuevoContacto.toLowerCase()
                ) {

                    contactoRepetido = true;

                }

                posicion = posicion + 1;

            }


            if (contactoRepetido === true) {

                alert("El contacto ya se encuentra registrado.");

            } else {

                contactosGuardados.push(nombreNuevoContacto);

                guardarContactos(contactosGuardados);

                mostrarContactos();

                campoNuevoContacto.value = "";

                alert("El contacto fue agregado correctamente.");

            }

        }

    }
);


formularioTransferencia.addEventListener(
    "submit",
    function (evento) {

        evento.preventDefault();

        var contactoSeleccionado = listaContactos.value;

        var campoMonto = document.getElementById(
            "montoTransferencia"
        );

        var mensajeTransferencia = document.getElementById(
            "mensajeTransferencia"
        );

        var montoIngresado = campoMonto.value;

        var montoConvertido = Number(montoIngresado);


        if (contactoSeleccionado === "") {

            mensajeTransferencia.className =
                "alert alert-danger";

            mensajeTransferencia.innerHTML =
                "Debe seleccionar un contacto.";

            mensajeTransferencia.style.display = "block";

        } else if (montoIngresado === "") {

            mensajeTransferencia.className =
                "alert alert-danger";

            mensajeTransferencia.innerHTML =
                "Debe ingresar el monto de la transferencia.";

            mensajeTransferencia.style.display = "block";

        } else if (montoConvertido <= 0) {

            mensajeTransferencia.className =
                "alert alert-danger";

            mensajeTransferencia.innerHTML =
                "El monto debe ser mayor que cero.";

            mensajeTransferencia.style.display = "block";

        } else if (montoConvertido > saldoDisponible) {

            mensajeTransferencia.className =
                "alert alert-danger";

            mensajeTransferencia.innerHTML =
                "No tiene saldo suficiente para realizar la transferencia.";

            mensajeTransferencia.style.display = "block";

        } else {

            saldoDisponible =
                saldoDisponible - montoConvertido;

            guardarSaldo(saldoDisponible);

            agregarMovimiento(
                "Transferencia a " + contactoSeleccionado,
                "Egreso",
                montoConvertido
            );

            elementoSaldoTransferencia.innerHTML =
                formatearDinero(saldoDisponible);

            mensajeTransferencia.className =
                "alert alert-success";

            mensajeTransferencia.innerHTML =
                "La transferencia a " +
                contactoSeleccionado +
                " fue realizada correctamente.";

            mensajeTransferencia.style.display = "block";

            campoMonto.value = "";

        }

    }
);


mostrarContactos();