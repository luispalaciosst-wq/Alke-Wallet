var botonMostrar = document.getElementById(
    "botonMostrarMovimientos"
);

var botonOcultar = document.getElementById(
    "botonOcultarMovimientos"
);

var listaMovimientos = document.getElementById(
    "listaMovimientos"
);

var mensajeMovimientos = document.getElementById(
    "mensajeMovimientos"
);


function mostrarListaDeMovimientos() {

    var movimientosGuardados = obtenerMovimientos();

    listaMovimientos.innerHTML = "";

    var posicion = movimientosGuardados.length - 1;


    while (posicion >= 0) {

        var movimientoActual = movimientosGuardados[posicion];

        var fila = document.createElement("tr");

        var columnaFecha = document.createElement("td");

        var columnaDescripcion = document.createElement("td");

        var columnaTipo = document.createElement("td");

        var columnaMonto = document.createElement("td");


        columnaFecha.innerHTML =
            movimientoActual.fecha;

        columnaDescripcion.innerHTML =
            movimientoActual.descripcion;

        columnaTipo.innerHTML =
            movimientoActual.tipo;


        if (movimientoActual.tipo === "Ingreso") {

            columnaMonto.innerHTML =
                "+ " + formatearDinero(movimientoActual.monto);

            columnaMonto.className = "text-success";

        } else {

            columnaMonto.innerHTML =
                "- " + formatearDinero(movimientoActual.monto);

            columnaMonto.className = "text-danger";

        }


        fila.appendChild(columnaFecha);

        fila.appendChild(columnaDescripcion);

        fila.appendChild(columnaTipo);

        fila.appendChild(columnaMonto);

        listaMovimientos.appendChild(fila);

        posicion = posicion - 1;

    }


    if (movimientosGuardados.length === 0) {

        var filaSinMovimientos = document.createElement("tr");

        var columnaSinMovimientos = document.createElement("td");

        columnaSinMovimientos.setAttribute("colspan", "4");

        columnaSinMovimientos.className = "text-center";

        columnaSinMovimientos.innerHTML =
            "No existen movimientos registrados.";

        filaSinMovimientos.appendChild(
            columnaSinMovimientos
        );

        listaMovimientos.appendChild(
            filaSinMovimientos
        );

    }

}


botonMostrar.addEventListener(
    "click",
    function () {

        listaMovimientos.style.display =
            "table-row-group";

        mensajeMovimientos.innerHTML =
            "Se muestran las transacciones más recientes.";

        mensajeMovimientos.className =
            "alert alert-info text-center";

    }
);


botonOcultar.addEventListener(
    "click",
    function () {

        listaMovimientos.style.display = "none";

        mensajeMovimientos.innerHTML =
            "Los movimientos se encuentran ocultos.";

        mensajeMovimientos.className =
            "alert alert-warning text-center";

    }
);


mostrarListaDeMovimientos();