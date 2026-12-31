class Carrito {
  constructor() {
    this.storageKey = "carritoRubita";
    this.telefono = "5492994384983";
    this.descuentoEfectivo = 0.05;
    this.raizCarrito = new URL("../", document.currentScript.src);
    this.logoFallback = new URL("img/logo.png", this.raizCarrito).href;
    this.items = this.cargar();
  }

  // Persistencia
  cargar() {
    try {
      return JSON.parse(localStorage.getItem(this.storageKey)) || [];
    } catch {
      return [];
    }
  }

  guardar() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.items));
  }

  // Operaciones
  agregar(producto, cantidad = 1) {
    const existente = this.items.find((item) => item.id === producto.id);

    if (existente) {
      existente.cantidad += cantidad;
    } else {
      this.items.push({ ...producto, cantidad });
    }

    this.guardar();
    this.renderizar();
    this.abrir();
  }

  sumar(index) {
    if (!this.items[index]) return;
    this.items[index].cantidad++;
    this.guardar();
    this.renderizar();
  }

  restar(index) {
    if (!this.items[index]) return;
    if (this.items[index].cantidad > 1) {
      this.items[index].cantidad--;
    } else {
      this.items.splice(index, 1);
    }
    this.guardar();
    this.renderizar();
  }

  calcularSubtotal() {
    return this.items.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
  }

  // Renderizado
  renderizar() {
    const contenedor = document.getElementById("carrito-body");
    const contador = document.getElementById("contador-carrito");
    const msjError = document.getElementById("mensaje-error");

    if (msjError) msjError.style.display = "none";

    const totalItems = this.items.reduce((acc, item) => acc + item.cantidad, 0);
    const subtotal = this.calcularSubtotal();

    if (contador) contador.textContent = totalItems;

    if (contenedor) {
      contenedor.textContent = "";

      if (this.items.length === 0) {
        const vacio = document.createElement("div");
        vacio.className = "carrito-vacio";
        vacio.textContent = "El carrito está vacío";
        contenedor.appendChild(vacio);
      } else {
        this.items.forEach((producto, index) => {
          contenedor.appendChild(this.crearItemDOM(producto, index));
        });
      }
    }

    const spanSubtotal = document.getElementById("precio-subtotal");
    if (spanSubtotal) spanSubtotal.textContent = `$${subtotal}`;

    this.actualizarPreciosCheckout(subtotal);
  }

  crearItemDOM(producto, index) {
    const div = document.createElement("div");
    div.className = "item-carrito";

    const img = document.createElement("img");
    img.src = producto.img
      ? new URL(producto.img.replace(/^\/+/, ""), this.raizCarrito).href
      : this.logoFallback;
    img.alt = producto.nombre;
    img.onerror = () => {
      img.onerror = null;
      img.src = this.logoFallback;
    };

    const info = document.createElement("div");
    info.className = "item-info";

    const titulo = document.createElement("h4");
    titulo.textContent = producto.nombre;

    const precio = document.createElement("p");
    precio.textContent = `$${producto.precio}`;

    const controles = document.createElement("div");
    controles.className = "controles-cantidad";

    const btnRestar = document.createElement("button");
    btnRestar.type = "button";
    btnRestar.textContent = "-";
    btnRestar.addEventListener("click", () => this.restar(index));

    const cantidad = document.createElement("span");
    cantidad.textContent = producto.cantidad;

    const btnSumar = document.createElement("button");
    btnSumar.type = "button";
    btnSumar.textContent = "+";
    btnSumar.addEventListener("click", () => this.sumar(index));

    controles.append(btnRestar, cantidad, btnSumar);
    info.append(titulo, precio, controles);
    div.append(img, info);

    return div;
  }

  // Checkout y descuentos
  actualizarPreciosCheckout(subtotalParam = null) {
    const subtotal = subtotalParam !== null ? subtotalParam : this.calcularSubtotal();
    const selectorPago = document.getElementById("selector-pago");
    const filaDescuento = document.getElementById("fila-descuento");
    const spanDescuento = document.getElementById("precio-descuento");
    const spanTotal = document.getElementById("precio-total");

    let descuento = 0;
    if (selectorPago && selectorPago.value === "efectivo" && subtotal > 0) {
      descuento = Math.round(subtotal * this.descuentoEfectivo);
      if (filaDescuento) filaDescuento.style.display = "flex";
      if (spanDescuento) spanDescuento.textContent = `-$${descuento}`;
    } else if (filaDescuento) {
      filaDescuento.style.display = "none";
    }

    if (spanTotal) spanTotal.textContent = `$${subtotal - descuento}`;
  }

  irACheckout() {
    if (this.items.length === 0) {
      const msjError = document.getElementById("mensaje-error");
      if (msjError) {
        msjError.style.display = "block";
        setTimeout(() => (msjError.style.display = "none"), 3000);
      }
      return;
    }
    const pasoProductos = document.getElementById("paso-productos");
    const pasoCheckout = document.getElementById("paso-checkout");
    if (pasoProductos) pasoProductos.style.display = "none";
    if (pasoCheckout) pasoCheckout.style.display = "flex";
  }

  volverAProductos() {
    const pasoProductos = document.getElementById("paso-productos");
    const pasoCheckout = document.getElementById("paso-checkout");
    if (pasoCheckout) pasoCheckout.style.display = "none";
    if (pasoProductos) pasoProductos.style.display = "flex";
  }

  // WhatsApp
  finalizarCompraWhatsApp() {
    if (this.items.length === 0) return;

    const nombre = document.getElementById("form-nombre")?.value.trim();
    const direccion = document.getElementById("form-direccion")?.value.trim();
    const notas = document.getElementById("form-notas")?.value.trim();

    if (!nombre || !direccion) {
      alert("Por favor, completá tu nombre y dirección de entrega antes de enviar el pedido.");
      return;
    }

    const selectorPago = document.getElementById("selector-pago");
    const esEfectivo = selectorPago && selectorPago.value === "efectivo";
    const subtotal = this.calcularSubtotal();

    let mensaje = "¡Hola! Quiero realizar el siguiente pedido en Rubita Beauty:%0A%0A";
    this.items.forEach((prod) => {
      mensaje += `- ${prod.cantidad}x ${prod.nombre} ($${prod.precio * prod.cantidad})%0A`;
    });

    mensaje += `%0A*Datos de entrega:*%0A`;
    mensaje += `Nombre: ${nombre}%0A`;
    mensaje += `Dirección: ${direccion}%0A`;
    if (notas) mensaje += `Aclaraciones: ${notas}%0A`;

    if (esEfectivo) {
      const descuento = Math.round(subtotal * this.descuentoEfectivo);
      const totalFinal = subtotal - descuento;
      mensaje += `%0A*Medio de pago:* Efectivo (5% OFF)%0A`;
      mensaje += `*Subtotal:* $${subtotal}%0A`;
      mensaje += `*Descuento:* -$${descuento}%0A`;
      mensaje += `*Total a pagar: $${totalFinal}*%0A`;
    } else {
      mensaje += `%0A*Medio de pago:* Transferencia / Tarjeta%0A`;
      mensaje += `*Total a pagar: $${subtotal}*%0A`;
    }

    mensaje += "%0A¡Muchas gracias!";

    window.open(`https://wa.me/${this.telefono}?text=${mensaje}`, "_blank");
  }

  // Panel lateral
  abrir() {
    document.getElementById("sidebar-carrito")?.classList.add("abierto");
    document.getElementById("overlay")?.classList.add("activo");
  }

  cerrar() {
    document.getElementById("sidebar-carrito")?.classList.remove("abierto");
    document.getElementById("overlay")?.classList.remove("activo");
  }

  // Eventos
  iniciar() {
    document.getElementById("btn-carrito")?.addEventListener("click", () => this.abrir());
    document.getElementById("btn-cerrar-carrito")?.addEventListener("click", () => this.cerrar());
    document.getElementById("overlay")?.addEventListener("click", () => this.cerrar());

    document.getElementById("btn-continuar-compra")?.addEventListener("click", () => this.irACheckout());
    document.getElementById("btn-volver-carrito")?.addEventListener("click", () => this.volverAProductos());
    document.getElementById("selector-pago")?.addEventListener("change", () => this.actualizarPreciosCheckout());
    document.getElementById("btn-finalizar-compra")?.addEventListener("click", () => this.finalizarCompraWhatsApp());

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") this.cerrar();
    });

    this.renderizar();
  }
}

// Compatible con productos.js e inicio.js
const carrito = new Carrito();
window.carrito = carrito;
window.agregarAlCarrito = (producto, cantidad = 1) => carrito.agregar(producto, cantidad);

document.addEventListener("DOMContentLoaded", () => {
  carrito.iniciar();
});