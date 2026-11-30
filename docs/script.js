function calcular() {

    let salario = parseFloat(
        document.getElementById("salario").value
    );

    let horasExtras = parseFloat(
        document.getElementById("horasExtras").value
    );

    let valorHoraExtra = parseFloat(
        document.getElementById("valorHoraExtra").value
    );

    if (isNaN(salario) || salario <= 0) {
    document.getElementById("resultado").innerHTML =
        "Por favor ingresa un salario válido mayor que cero";
    return;
}

    if (isNaN(horasExtras)) horasExtras = 0;
    if (isNaN(valorHoraExtra)) valorHoraExtra = 0;
    if (valorHoraExtra < 0) {
 document.getElementById("resultado").textContent = "El valor de la hora extra no puede ser negativo."; return;
 }
 if (horasExtras < 0) {
    document.getElementById("resultado").innerHTML =
        "Las horas extras no pueden ser negativas.";
    return;
}

    // 💰 Valor horas extras
    let pagoExtras = horasExtras * valorHoraExtra;

    // 💰 Salario total con extras
    let salarioTotal = salario + pagoExtras;

    // 🏥 Salud y pensión
    let salud = salarioTotal * 0.04;
    let pension = salarioTotal * 0.04;

    // 🚍 Auxilio de transporte
    let auxTransporte = 0;
    let salarioMinimo = 1300000;

    if (salarioTotal <= 2 * salarioMinimo) {
        auxTransporte = 162000;
    }

    // 📉 Totales
    let descuentos = salud + pension;
    let neto = salarioTotal - descuentos + auxTransporte;

    document.getElementById("resultado").innerHTML =
        "💰 Salario base: $" + salario.toLocaleString() + "<br>" +
        "⏱️ Horas extras: $" + pagoExtras.toLocaleString() + "<br>" +
        "🏥 Salud (4%): $" + salud.toLocaleString() + "<br>" +
        "🏦 Pensión (4%): $" + pension.toLocaleString() + "<br>" +
        "🚍 Auxilio transporte: $" + auxTransporte.toLocaleString() + "<br>" +
        "📉 Descuentos: $" + descuentos.toLocaleString() + "<br>" +
        "💵 Neto a pagar: $" + neto.toLocaleString();
}

function calcularPrestaciones() {

    let salario = parseFloat(
        document.getElementById("salarioPrestaciones").value
    );

    let auxilio = parseFloat(
        document.getElementById("auxilioPrestaciones").value
    );

    let dias = parseInt(
        document.getElementById("diasTrabajados").value
    );

    let resultado = document.getElementById(
        "resultadoPrestaciones"
    );

    if (isNaN(salario) || salario <= 0) {
    resultado.innerHTML =
        "Por favor ingresa un salario válido mayor que cero";
    return;
}

    if (isNaN(auxilio) || auxilio < 0) {
        resultado.innerHTML =
            "El auxilio de transporte no puede ser negativo.";

        resultado.className =
            "resultado-prestaciones mensaje-error";

        return;
    }

    if (isNaN(dias) || dias < 1 || dias > 360) {
        resultado.innerHTML =
            "Los días trabajados deben estar entre 1 y 360.";

        resultado.className =
            "resultado-prestaciones mensaje-error";

        return;
    }

    let basePrestaciones = salario + auxilio;

    let cesantias =
        (basePrestaciones * dias) / 360;

    let interesesCesantias =
        (cesantias * dias * 0.12) / 360;

    let prima =
        (basePrestaciones * dias) / 360;

    let vacaciones =
        (salario * dias) / 720;

    let total =
        cesantias +
        interesesCesantias +
        prima +
        vacaciones;

    let moneda = new Intl.NumberFormat("es-CO", {
        style: "currency",
        currency: "COP",
        maximumFractionDigits: 0
    });

    resultado.className =
        "resultado-prestaciones mensaje-exito";

    resultado.innerHTML =
        "<h2>Resultado estimado</h2>" +
        "<p><strong>Cesantías:</strong> " +
        moneda.format(cesantias) + "</p>" +

        "<p><strong>Intereses sobre cesantías:</strong> " +
        moneda.format(interesesCesantias) + "</p>" +

        "<p><strong>Prima de servicios:</strong> " +
        moneda.format(prima) + "</p>" +

        "<p><strong>Vacaciones:</strong> " +
        moneda.format(vacaciones) + "</p>" +

        "<hr>" +

        "<p><strong>Total estimado:</strong> " +
        moneda.format(total) + "</p>";
}


function limpiarPrestaciones() {

    document.getElementById(
        "salarioPrestaciones"
    ).value = "";

    document.getElementById(
        "auxilioPrestaciones"
    ).value = "0";

    document.getElementById(
        "diasTrabajados"
    ).value = "";

    let resultado = document.getElementById(
        "resultadoPrestaciones"
    );

    resultado.innerHTML = "";
    resultado.className = "resultado-prestaciones";
}