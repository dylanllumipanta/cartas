function crearTarjetas() {

    let desde = parseInt(document.getElementById("txtDesde").value);
    let hasta = parseInt(document.getElementById("txtHasta").value);
    let salto = parseInt(document.getElementById("txtSalto").value);

    if (isNaN(desde) || isNaN(hasta) || isNaN(salto)) {
        alert("Ingrese los tres valores.");
        return;
    }

    if (salto <= 0) {
        alert("El salto debe ser mayor que cero.");
        return;
    }

    let contenido = "";
    let divTarjetas = document.getElementById("divTarjetas");

    for (let i = desde; i <= hasta; i += salto) {
        contenido += "<div class='item'>" + i + "</div>";
    }

    divTarjetas.innerHTML = contenido;

}