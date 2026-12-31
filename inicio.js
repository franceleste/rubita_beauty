const raizInicio = new URL("./", document.currentScript.src);

document.addEventListener("DOMContentLoaded", () => {
  cargarCatalogoInicio();
});

async function cargarCatalogoInicio() {
  try {
    const respuesta = await fetch("./productos/productos.json");
    const productosTotales = await respuesta.json();

    // Filtrar Combos
    const combos = productosTotales
      .filter((p) => p.categoria === "Combos")
      .map((p) => ({
        ...p,
        img: p.img ? new URL(p.img.replace(/^\/+/, ""), raizInicio).href : "",
      }));

    // Filtrar Destacados por ID
    const idsDestacados = [2, 33, 17, 18];
    const destacados = productosTotales
      .filter((p) => idsDestacados.includes(p.id))
      .map((p) => ({
        ...p,
        img: p.img ? new URL(p.img.replace(/^\/+/, ""), raizInicio).href : "",
      }));

    dibujarCarrusel("contenedor-combos", combos, crearTarjetaCombo);
    dibujarCarrusel("contenedor-destacados", destacados, crearTarjetaDestacado);

    iniciarRotacionMobile("#contenedor-combos", combos.length, 3500);
    iniciarRotacionMobile("#contenedor-destacados", destacados.length, 4000);
  } catch (error) {
    console.error("Error cargando productos:", error);
  }
}

// Tarjeta Combo
function crearTarjetaCombo(producto) {
  const tarjeta = document.createElement("article");
  tarjeta.className = "combo";

  let img;
  if (producto.img) {
    img = document.createElement("img");
    img.src = producto.img;
    img.alt = producto.nombre;
  } else {
    img = document.createElement("div");
    img.className = "img-placeholder";
    img.textContent = "💄";
  }

  const btn = document.createElement("button");
  btn.className = "btn-agregar";
  btn.textContent = "COMPRAR";

  tarjeta.append(img, btn);
  return tarjeta;
}

// Tarjeta Destacado
function crearTarjetaDestacado(producto) {
  const tarjeta = document.createElement("article");
  tarjeta.className = "tarjeta-producto";

  let img;
  if (producto.img) {
    img = document.createElement("img");
    img.src = producto.img;
    img.alt = producto.nombre;
  } else {
    img = document.createElement("div");
    img.className = "img-placeholder";
    img.textContent = "💄";
  }

  const titulo = document.createElement("h3");
  titulo.textContent = producto.nombre;

  const precio = document.createElement("p");
  precio.className = "precio";
  precio.textContent = `$${producto.precio}`;

  const btn = document.createElement("button");
  btn.className = "btn-agregar";
  btn.textContent = "Agregar al carrito";

  tarjeta.append(img, titulo, precio, btn);
  return tarjeta;
}

// Función para clonar cualquier carrusel infinito
function dibujarCarrusel(idContenedor, items, crearTarjetaFn) {
  const contenedor = document.getElementById(idContenedor);
  if (!contenedor || items.length === 0) return;
  contenedor.textContent = "";

  items.forEach((producto) => {
    contenedor.appendChild(crearTarjetaFn(producto));
  });

  const originales = Array.from(contenedor.children);
  const anchoSet = contenedor.scrollWidth || 1000;
  const copiasPorMitad = Math.max(1, Math.ceil(window.innerWidth / anchoSet));
  const totalCopias = copiasPorMitad * 2;

  for (let i = 1; i < totalCopias; i++) {
    originales.forEach((t) => contenedor.appendChild(t.cloneNode(true)));
  }

  contenedor.querySelectorAll(".btn-agregar").forEach((boton, index) => {
    const prod = items[index % items.length];
    boton.addEventListener("click", () => window.agregarAlCarrito(prod));
  });
}

// MOBILE
function iniciarRotacionMobile(selectorContenedor, cantidadOriginal, intervaloMs = 3500) {
  const contenedor = document.querySelector(selectorContenedor);
  if (!contenedor) return;

  const items = Array.from(contenedor.children).slice(0, cantidadOriginal);
  if (items.length === 0) return;

  let indice = 0;
  items[0].classList.add("activa");

  if (items.length === 1) return;

  setInterval(() => {
    if (window.innerWidth > 768) return;
    items[indice].classList.remove("activa");
    indice = (indice + 1) % items.length;
    items[indice].classList.add("activa");
  }, intervaloMs);
}