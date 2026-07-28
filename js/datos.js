/*
Este archivo guarda la información principal de Alke Wallet
en el almacenamiento del navegador.
*/

function iniciarDatos() {

    var saldoGuardado = localStorage.getItem("saldoAlkeWallet");

    if (saldoGuardado === null) {

        localStorage.setItem("saldoAlkeWallet", "100000");

    }


    var movimientosGuardados = localStorage.getItem(
        "movimientosAlkeWallet"
    );

    if (movimientosGuardados === null) {

        var movimientosIniciales = [];

        var movimientoInicial = {
            fecha: "10-07-2026",
            descripcion: "Depósito inicial",
            tipo: "Ingreso",
            monto: 100000
        };

        movimientosIniciales.push(movimientoInicial);

        localStorage.setItem(
            "movimientosAlkeWallet",
            JSON.stringify(movimientosIniciales)
        );

    }


    var contactosGuardados = localStorage.getItem(
        "contactosAlkeWallet"
    );

    if (contactosGuardados === null) {

        var contactosIniciales = [];

        contactosIniciales.push("Ana");
        contactosIniciales.push("Pedro");
        contactosIniciales.push("María");

        localStorage.setItem(
            "contactosAlkeWallet",
            JSON.stringify(contactosIniciales)
        );

    }

}


function obtenerSaldo() {

    var saldoGuardado = localStorage.getItem("saldoAlkeWallet");

    var saldoConvertido = Number(saldoGuardado);

    return saldoConvertido;

}


function guardarSaldo(nuevoSaldo) {

    localStorage.setItem(
        "saldoAlkeWallet",
        String(nuevoSaldo)
    );

}


function obtenerMovimientos() {

    var movimientosGuardados = localStorage.getItem(
        "movimientosAlkeWallet"
    );

    var listaMovimientos = JSON.parse(movimientosGuardados);

    return listaMovimientos;

}


function guardarMovimientos(listaMovimientos) {

    localStorage.setItem(
        "movimientosAlkeWallet",
        JSON.stringify(listaMovimientos)
    );

}


function agregarMovimiento(descripcion, tipo, monto) {

    var listaMovimientos = obtenerMovimientos();

    var fechaActual = new Date();

    var dia = fechaActual.getDate();

    var mes = fechaActual.getMonth() + 1;

    var anio = fechaActual.getFullYear();

    if (dia < 10) {

        dia = "0" + dia;

    }

    if (mes < 10) {

        mes = "0" + mes;

    }

    var fechaCompleta = dia + "-" + mes + "-" + anio;

    var nuevoMovimiento = {
        fecha: fechaCompleta,
        descripcion: descripcion,
        tipo: tipo,
        monto: monto
    };

    listaMovimientos.push(nuevoMovimiento);

    guardarMovimientos(listaMovimientos);

}


function obtenerContactos() {

    var contactosGuardados = localStorage.getItem(
        "contactosAlkeWallet"
    );

    var listaContactos = JSON.parse(contactosGuardados);

    return listaContactos;

}


function guardarContactos(listaContactos) {

    localStorage.setItem(
        "contactosAlkeWallet",
        JSON.stringify(listaContactos)
    );

}


function formatearDinero(monto) {

    var montoFormateado = monto.toLocaleString("es-CL");

    return "$" + montoFormateado;

}


iniciarDatos();