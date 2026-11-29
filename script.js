//Funciones para calcular talles en medidas.html
function calcularPorDiametro(){
    let valor = parseFloat(document.getElementById('diametro').value);
    let elResultado = document.getElementById("resultadoDiametro");
    if (isNaN(valor)) {
        elResultado.innerText = "Ingresa un valor válido";
        elResultado.className = "resultado-error";
        return;
    }

    let talle = 'Su talle es: ' + ((valor * 3.1416) - 40).toFixed(1);
    elResultado.innerText = talle;
    elResultado.className = "resultado-destacado";
}

function calcularPorCircunferencia() {
    let valor = parseFloat(document.getElementById('circunferencia').value);
    let elResultado = document.getElementById("resultadoCircunferencia");
    if (isNaN(valor)) {
        elResultado.innerText = "Ingresa un número válido";
        elResultado.className = "resultado-error";
        return;
    }
    let talle = 'Su talle es: ' + (valor - 40).toFixed(1);
    elResultado.innerText = talle;
    elResultado.className = "resultado-destacado";
}

// Funciones para Contacto

const formulario = document.getElementById("form-contacto");

if (formulario) {

    formulario.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("email");
        const mensaje = document.getElementById("mensaje");

        if (email.value.trim() === "" || mensaje.value.trim() === "") {

            alert("Por favor, completá todos los campos.");

        } else if (!email.checkValidity()) {

            alert("Por favor, ingresá un email válido.");

        } else {

            alert("¡Mensaje enviado correctamente!");

            formulario.reset();

        }

    });

}
