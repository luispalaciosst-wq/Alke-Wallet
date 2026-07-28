var saldoDisponible = 100000;

var formularioDeposito = document.getElementById("formularioDeposito");

formularioDeposito.addEventListener("submit", function(evento) {

    evento.preventDefault();

    var campoMonto = document.getElementById("montoDeposito");

    var mensajeDeposito = document.getElementById("mensajeDeposito");

    var elementoSaldo = document.getElementById("saldoActual");

    var montoIngresado = campoMonto.value;

    var montoConvertido = Number(montoIngresado);

    if (montoIngresado === "") {

        mensajeDeposito.className = "alert alert-danger";

        mensajeDeposito.innerHTML =
            "Debe ingresar un monto para realizar el depósito.";

        mensajeDeposito.style.display = "block";

    } else if (montoConvertido <= 0) {

        mensajeDeposito.className = "alert alert-danger";

        mensajeDeposito.innerHTML =
            "El monto del depósito debe ser mayor que cero.";

        mensajeDeposito.style.display = "block";

    } else {

        saldoDisponible = saldoDisponible + montoConvertido;

        elementoSaldo.innerHTML =
            "$" + saldoDisponible.toLocaleString("es-CL");

        mensajeDeposito.className = "alert alert-success";

        mensajeDeposito.innerHTML =
            "El depósito fue realizado correctamente.";

        mensajeDeposito.style.display = "block";

        campoMonto.value = "";

    }

});