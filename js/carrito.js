/* ============================================================
   3D's PVC Innovative - Tienda Online
   Evaluación Final 7.1 - WADE 1000L
   ============================================================
   Archivo: lógica del carrito de compras.
   Usa localStorage del navegador para que el carrito se
   mantenga aunque el usuario navegue entre páginas distintas.
   Se carga en TODAS las páginas de la tienda.
   ============================================================ */

const CLAVE_CARRITO = "pvc_carrito";

/* ============================================================
   Obtiene el carrito actual desde localStorage.
   Si no existe ninguno guardado, retorna un arreglo vacío.
   ============================================================ */
function obtenerCarrito() {
  const datosGuardados = localStorage.getItem(CLAVE_CARRITO);

  // Estructura condicional: si no hay nada guardado, empezamos vacío
  if (!datosGuardados) {
    return [];
  }

  return JSON.parse(datosGuardados);
}

/* ============================================================
   Guarda el carrito completo en localStorage
   ============================================================ */
function guardarCarrito(carrito) {
  localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
  actualizarContadorCarrito();
}

/* ============================================================
   Agrega un producto al carrito (o aumenta su cantidad si ya existe)
   ============================================================ */
function agregarAlCarrito(idProducto, cantidad) {
  const carrito = obtenerCarrito();

  // Buscamos si el producto ya está en el carrito
  let yaExiste = false;

  for (let i = 0; i < carrito.length; i++) {
    if (carrito[i].id === idProducto) {
      carrito[i].cantidad += cantidad;
      yaExiste = true;
      break; // Salimos del bucle una vez encontrado
    }
  }

  // Si no existe, lo agregamos como un nuevo objeto en el arreglo
  if (!yaExiste) {
    carrito.push({ id: idProducto, cantidad: cantidad });
  }

  guardarCarrito(carrito);
}

/* ============================================================
   Elimina un producto del carrito por completo
   ============================================================ */
function eliminarDelCarrito(idProducto) {
  let carrito = obtenerCarrito();

  // filter() crea un nuevo arreglo excluyendo el producto indicado
  carrito = carrito.filter(function (item) {
    return item.id !== idProducto;
  });

  guardarCarrito(carrito);
}

/* ============================================================
   Cambia la cantidad de un producto específico en el carrito
   ============================================================ */
function actualizarCantidad(idProducto, nuevaCantidad) {
  const carrito = obtenerCarrito();

  for (let i = 0; i < carrito.length; i++) {
    if (carrito[i].id === idProducto) {
      if (nuevaCantidad <= 0) {
        eliminarDelCarrito(idProducto);
        return;
      }
      carrito[i].cantidad = nuevaCantidad;
      break;
    }
  }

  guardarCarrito(carrito);
}

/* ============================================================
   Calcula el total de artículos en el carrito (para el ícono)
   ============================================================ */
function contarArticulosEnCarrito() {
  const carrito = obtenerCarrito();
  let total = 0;

  for (let i = 0; i < carrito.length; i++) {
    total += carrito[i].cantidad;
  }

  return total;
}

/* ============================================================
   Calcula el subtotal del carrito completo en dólares
   ============================================================ */
function calcularSubtotalCarrito() {
  const carrito = obtenerCarrito();
  let subtotal = 0;

  for (let i = 0; i < carrito.length; i++) {
    const producto = buscarProductoPorId(carrito[i].id);
    if (producto) {
      subtotal += producto.precio * carrito[i].cantidad;
    }
  }

  return subtotal;
}

/* ============================================================
   Vacía el carrito completo (usado después del checkout)
   ============================================================ */
function vaciarCarrito() {
  localStorage.removeItem(CLAVE_CARRITO);
  actualizarContadorCarrito();
}

/* ============================================================
   Actualiza visualmente el número que aparece junto al ícono
   del carrito en la barra de navegación de TODAS las páginas
   ============================================================ */
function actualizarContadorCarrito() {
  const contador = document.getElementById("contadorCarrito");
  if (contador) {
    contador.textContent = contarArticulosEnCarrito();
  }
}

// Apenas se carga cualquier página, actualizamos el contador del carrito
document.addEventListener("DOMContentLoaded", actualizarContadorCarrito);
