function agregarCarrito(nombre, precio, imagen) {
  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

  carrito.push({
    nombre,
    precio,
    imagen,
  });

  localStorage.setItem("carrito", JSON.stringify(carrito));

  alert("Producto agregado al carrito");
}

function mostrarCarrito() {
  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

  let contenedor = document.getElementById("contenedor-carrito");

  let total = 0;

  contenedor.innerHTML = "";

  carrito.forEach((producto, index) => {
    total += producto.precio;

    contenedor.innerHTML += `

        <div class="item-carrito">

            <img
            src="${producto.imagen}"
            width="120">

            <h3>
            ${producto.nombre}
            </h3>

            <p>
            $${producto.precio.toLocaleString()}
            </p>

            <button
            onclick="eliminarProducto(${index})">

            Eliminar

            </button>

        </div>

        `;
  });

  document.getElementById("total").innerText =
    "Total: $" + total.toLocaleString();
}

function eliminarProducto(index) {
  let carrito = JSON.parse(localStorage.getItem("carrito"));

  carrito.splice(index, 1);

  localStorage.setItem("carrito", JSON.stringify(carrito));

  mostrarCarrito();
}

function agregarCarrito(nombre, precio, imagen) {
  let tallaSeleccionada = document.querySelector(".talla-btn.active").innerText;

  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

  carrito.push({
    nombre,
    precio,
    imagen,
    talla: tallaSeleccionada,
  });

  localStorage.setItem("carrito", JSON.stringify(carrito));

  alert("Producto agregado");
}

let carrito = JSON.parse(localStorage.getItem("carrito"));

document.getElementById("nombre-producto").innerText = carrito[0].nombre;

document.getElementById("talla-producto").innerText =
  "Talla: " + carrito[0].talla;

function confirmarPedido() {
  const pedido = {
    direccion: document.getElementById("direccion").value,

    telefono: document.getElementById("telefono").value,

    metodo: document.querySelector('input[name="pago"]:checked').value,

    producto: document.getElementById("nombre-producto").innerText,

    talla: document.getElementById("talla-producto").innerText,
  };

  localStorage.setItem("pedidoActual", JSON.stringify(pedido));

  window.location.href = "confirmacion.html";
}
