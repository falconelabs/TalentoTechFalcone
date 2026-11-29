
// FUNCIONES PARA CALCULAR TALLES

function calcularPorDiametro() {
    let valor = parseFloat(document.getElementById("diametro").value);
    let elResultado = document.getElementById("resultadoDiametro");

    if (isNaN(valor)) {
        elResultado.innerText = "Ingresa un valor válido";
        elResultado.className = "resultado-error";
        return;
    }

    let talle = "Su talle es: " + ((valor * 3.1416) - 40).toFixed(1);
    elResultado.innerText = talle;
    elResultado.className = "resultado-destacado";
}

function calcularPorCircunferencia() {
    let valor = parseFloat(document.getElementById("circunferencia").value);
    let elResultado = document.getElementById("resultadoCircunferencia");

    if (isNaN(valor)) {
        elResultado.innerText = "Ingresa un número válido";
        elResultado.className = "resultado-error";
        return;
    }

    let talle = "Su talle es: " + (valor - 40).toFixed(1);
    elResultado.innerText = talle;
    elResultado.className = "resultado-destacado";
}


// FORMULARIO DE CONTACTO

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


// FUNCIONES DEL CARRITO DE COMPRAS

const botonAbrirCarrito = document.getElementById("abrir-carrito");
const botonCerrarCarrito = document.getElementById("cerrar-carrito");
const carrito = document.getElementById("carrito");

// Abrir el carrito
if (botonAbrirCarrito && carrito) {
    botonAbrirCarrito.addEventListener("click", function() {
        carrito.classList.add("abierto");
    });
}

// Cerrar el carrito
if (botonCerrarCarrito && carrito) {
    botonCerrarCarrito.addEventListener("click", function() {
        carrito.classList.remove("abierto");
    });
}

// Cerrar el carrito con Escape
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape" && carrito) {
        carrito.classList.remove("abierto");
    }
});


// PRODUCTOS DEL CARRITO

// Recuperar los productos guardados
let productosCarrito = JSON.parse(localStorage.getItem("carrito")) || [];

// Elementos del HTML
const listaCarrito = document.getElementById("lista-carrito");
const contadorCarrito = document.getElementById("contador-carrito");
const totalCarrito = document.getElementById("total-carrito");

// Guardar el carrito
function guardarCarrito() {
    localStorage.setItem("carrito", JSON.stringify(productosCarrito));
}


// MOSTRAR LOS PRODUCTOS

function mostrarCarrito() {

    if (!listaCarrito) return;

    listaCarrito.innerHTML = "";

    let total = 0;
    let cantidadTotal = 0;

    if (productosCarrito.length === 0) {
        listaCarrito.textContent = "Tu carrito está vacío.";
    }

    productosCarrito.forEach(function(producto) {

        const item = document.createElement("div");
        item.classList.add("producto-carrito");

        item.innerHTML = `
            <p>${producto.nombre}</p>

            <p>Precio: $${(producto.precio * producto.cantidad).toLocaleString("es-AR")}</p>

            <div class="controles-cantidad">
                <button type="button" class="disminuir-cantidad" data-id="${producto.id}">-</button>

                <span>${producto.cantidad}</span>

                <button type="button" class="aumentar-cantidad" data-id="${producto.id}">+</button>
            </div>
        `;

        listaCarrito.appendChild(item);

        total += producto.precio * producto.cantidad;
        cantidadTotal += producto.cantidad;
    });

    if (contadorCarrito) {
        contadorCarrito.textContent = cantidadTotal;
    }

    if (totalCarrito) {
        totalCarrito.textContent = total.toLocaleString("es-AR");
    }
}


// AGREGAR PRODUCTOS

document.addEventListener("click", function(event) {

    const boton = event.target.closest(".agregar-carrito");

    if (!boton) return;

    const id = boton.dataset.id;
    const nombre = boton.dataset.nombre;
    const precio = Number(boton.dataset.precio);

    const productoExistente = productosCarrito.find(function(producto) {
        return producto.id === id;
    });

    if (productoExistente) {
        productoExistente.cantidad++;

    } else {
        productosCarrito.push({
            id: id,
            nombre: nombre,
            precio: precio,
            cantidad: 1
        });
    }

    guardarCarrito();
    mostrarCarrito();

    if (carrito) {
        carrito.classList.add("abierto");
    }
});


// AUMENTAR Y DISMINUIR CANTIDADES

document.addEventListener("click", function(event) {

    const boton = event.target.closest(".aumentar-cantidad, .disminuir-cantidad");

    if (!boton) return;

    const id = boton.dataset.id;

    const producto = productosCarrito.find(function(producto) {
        return producto.id === id;
    });

    if (!producto) return;

    if (boton.classList.contains("aumentar-cantidad")) {
        producto.cantidad++;

    } else {
        producto.cantidad--;

        if (producto.cantidad === 0) {
            productosCarrito = productosCarrito.filter(function(producto) {
                return producto.id !== id;
            });
        }
    }

    guardarCarrito();
    mostrarCarrito();
});


// MOSTRAR EL CARRITO AL CARGAR LA PÁGINA

mostrarCarrito();
