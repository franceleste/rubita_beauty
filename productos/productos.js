const raizProductos = new URL("../", document.currentScript.src);

// ===== productos.js =====

let productos = [];
let visibles = [];
const POR_PAGINA = 12;
let paginaActual = 1;

const filtros = {
  busqueda: "",
  categorias: new Set(),
  tipos: new Set(),
  marcas: new Set(),
  min: null,
  max: null,
  orden: "catalogo",
};

document.addEventListener("DOMContentLoaded", () => {
  configurarFiltros();
  cargarCatalogoCompleto();
});

async function cargarCatalogoCompleto() {
  try {
    const respuesta = await fetch("../productos/productos.json");
    productos = await respuesta.json();

    crearOpciones("filtro-categorias", "categoria", "categorias");
    crearOpciones("filtro-tipos", "tipo", "tipos");
    crearOpciones("filtro-marcas", "marca", "marcas");

    const parametros = new URLSearchParams(window.location.search);
    const categoriaURL = parametros.get("categoria");
    const tipoURL = parametros.get("tipo");

    if (categoriaURL) filtros.categorias.add(categoriaURL);
    if (tipoURL) filtros.tipos.add(tipoURL);

    const buscarURL = parametros.get("buscar");
    if (buscarURL) {
      filtros.busqueda = normalizar(buscarURL);
      const inputBuscador = document.getElementById("buscar-producto");
      if (inputBuscador) inputBuscador.value = buscarURL;
    }

    sincronizarControles();
    aplicarFiltros();
  } catch (error) {
    console.error("Error cargando catálogo:", error);
  }
}

function crearImagen(producto) {
  const img = document.createElement("img");
  img.src = producto.img
    ? new URL(producto.img.replace(/^\/+/, ""), raizProductos).href
    : producto.img;
  img.alt = producto.nombre;
  return img;
}

function crearTarjeta(producto) {
  const tarjeta = document.createElement("article");
  tarjeta.className = "tarjeta-producto";

  const titulo = document.createElement("h3");
  titulo.textContent = producto.nombre;

  const precio = document.createElement("p");
  precio.className = "precio";
  precio.textContent = `$${producto.precio}`;

  const botonAgregar = document.createElement("button");
  botonAgregar.type = "button";
  botonAgregar.className = "btn-agregar";
  botonAgregar.textContent = "Agregar al carrito";
  botonAgregar.addEventListener("click", () => {
    if (typeof window.agregarAlCarrito === "function") {
      window.agregarAlCarrito(producto);
    }
  });

  tarjeta.append(crearImagen(producto), titulo, precio, botonAgregar);
  return tarjeta;
}

function renderizarProductos() {
  const contenedor = document.getElementById("contenedor-productos");
  if (!contenedor) return;
  contenedor.textContent = "";

  if (visibles.length === 0) {
    const vacio = document.createElement("div");
    vacio.className = "sin-resultados";

    const msj = document.createElement("p");
    msj.textContent = "No encontramos productos con esos filtros.";

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-aplicar";
    btn.textContent = "Limpiar filtros";
    btn.addEventListener("click", limpiarFiltros);

    vacio.append(msj, btn);
    contenedor.appendChild(vacio);
  } else {
    const inicio = (paginaActual - 1) * POR_PAGINA;
    visibles.slice(inicio, inicio + POR_PAGINA).forEach((producto) => {
      contenedor.appendChild(crearTarjeta(producto));
    });
  }

  const total = document.getElementById("total-resultados");
  if (total) total.textContent = visibles.length;

  renderizarPaginacion();
}

function renderizarPaginacion() {
  const nav = document.getElementById("paginacion");
  if (!nav) return;
  nav.textContent = "";

  const totalPaginas = Math.ceil(visibles.length / POR_PAGINA);
  if (totalPaginas <= 1) return;

  const crearBoton = (texto, pagina, deshabilitado = false, activo = false) => {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.textContent = texto;
    boton.disabled = deshabilitado;
    if (activo) boton.classList.add("activo");
    boton.addEventListener("click", () => {
      paginaActual = pagina;
      renderizarProductos();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    nav.appendChild(boton);
  };

  crearBoton("Anterior", paginaActual - 1, paginaActual === 1);
  for (let i = 1; i <= totalPaginas; i++) {
    crearBoton(String(i), i, false, i === paginaActual);
  }
  crearBoton("Siguiente", paginaActual + 1, paginaActual === totalPaginas);
}

// ========== FILTROS, BÚSQUEDA Y ORDEN ==========

const normalizar = (t) =>
  String(t || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

function pasaFiltros(p) {
  if (filtros.busqueda) {
    const texto = normalizar(
      [p.nombre, p.categoria, p.tipo, p.marca].filter(Boolean).join(" "),
    );
    if (
      !filtros.busqueda.split(/\s+/).every((palabra) => texto.includes(palabra))
    ) {
      return false;
    }
  }
  if (filtros.categorias.size && !filtros.categorias.has(p.categoria))
    return false;
  if (filtros.tipos.size && !filtros.tipos.has(p.tipo)) return false;
  if (filtros.marcas.size && !filtros.marcas.has(p.marca)) return false;
  if (filtros.min !== null && p.precio < filtros.min) return false;
  if (filtros.max !== null && p.precio > filtros.max) return false;
  return true;
}

function aplicarFiltros() {
  visibles = productos.filter(pasaFiltros);

  if (filtros.orden === "precio-asc") {
    visibles.sort((a, b) => a.precio - b.precio);
  } else if (filtros.orden === "precio-desc") {
    visibles.sort((a, b) => b.precio - a.precio);
  } else if (filtros.orden === "nombre") {
    visibles.sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
  }

  paginaActual = 1;
  renderizarProductos();
}

function crearOpciones(idContenedor, campo, clave) {
  const contenedor = document.getElementById(idContenedor);
  if (!contenedor) return;
  contenedor.textContent = "";

  const cuentas = new Map();
  productos.forEach((p) => {
    const valor = (p[campo] || "").trim();
    if (valor) cuentas.set(valor, (cuentas.get(valor) || 0) + 1);
  });

  if (cuentas.size === 0) {
    const grupo = contenedor.closest("details");
    if (grupo) grupo.remove();
    return;
  }

  [...cuentas.entries()]
    .sort((a, b) => a[0].localeCompare(b[0], "es"))
    .forEach(([valor, cantidad]) => {
      const label = document.createElement("label");
      label.className = "opcion";

      const input = document.createElement("input");
      input.type = "checkbox";
      input.value = valor;
      input.addEventListener("change", () => {
        if (input.checked) filtros[clave].add(valor);
        else filtros[clave].delete(valor);
        aplicarFiltros();
      });

      const span = document.createElement("span");
      span.className = "cantidad";
      span.textContent = cantidad;

      label.append(input, " " + valor + " ", span);
      contenedor.appendChild(label);
    });
}

function sincronizarControles() {
  [
    ["filtro-categorias", "categorias"],
    ["filtro-tipos", "tipos"],
    ["filtro-marcas", "marcas"],
  ].forEach(([id, clave]) => {
    document.querySelectorAll(`#${id} input`).forEach((input) => {
      input.checked = filtros[clave].has(input.value);
    });
  });
}

function limpiarFiltros() {
  filtros.busqueda = "";
  filtros.categorias.clear();
  filtros.tipos.clear();
  filtros.marcas.clear();
  filtros.min = null;
  filtros.max = null;
  filtros.orden = "catalogo";

  ["buscar-producto", "precio-min", "precio-max"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.value = "";
  });

  const selectOrden = document.getElementById("orden-productos");
  if (selectOrden) selectOrden.value = "catalogo";

  sincronizarControles();
  aplicarFiltros();
}

function configurarFiltros() {
  // Buscador
  const buscador = document.getElementById("buscar-producto");
  const buscar = () => {
    filtros.busqueda = normalizar(buscador ? buscador.value : "");
    aplicarFiltros();
  };
  if (buscador) buscador.addEventListener("input", buscar);

  const lupa = document.querySelector(".btn-lupa");
  if (lupa) {
    lupa.addEventListener("click", () => {
      buscar();
      if (buscador) buscador.focus();
    });
  }

  // Orden
  const selectOrden = document.getElementById("orden-productos");
  if (selectOrden) {
    selectOrden.addEventListener("change", () => {
      filtros.orden = selectOrden.value;
      aplicarFiltros();
    });
  }

  // Precio mínimo y máximo
  const inputMin = document.getElementById("precio-min");
  const inputMax = document.getElementById("precio-max");
  const leerPrecio = (input) => {
    if (!input || input.value === "") return null;
    const n = Number(input.value);
    return Number.isNaN(n) ? null : Math.max(0, n);
  };
  const aplicarPrecio = () => {
    filtros.min = leerPrecio(inputMin);
    filtros.max = leerPrecio(inputMax);
    aplicarFiltros();
  };

  const btnPrecio = document.getElementById("btn-aplicar-precio");
  if (btnPrecio) btnPrecio.addEventListener("click", aplicarPrecio);

  [inputMin, inputMax].forEach((input) => {
    if (!input) return;
    input.addEventListener("change", aplicarPrecio);
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") aplicarPrecio();
    });
  });

  // Limpiar todo
  const btnLimpiar = document.getElementById("btn-limpiar-filtros");
  if (btnLimpiar) btnLimpiar.addEventListener("click", limpiarFiltros);

  // Panel de filtros en celular
  const panel = document.getElementById("panel-filtros");
  const overlay = document.getElementById("filtros-overlay");
  const btnAbrir = document.getElementById("btn-abrir-filtros");
  const btnCerrar = document.getElementById("btn-cerrar-filtros");

  const togglePanel = (abrir) => {
    if (!panel || !overlay) return;
    panel.classList.toggle("abierto", abrir);
    overlay.classList.toggle("visible", abrir);
    if (btnAbrir) btnAbrir.setAttribute("aria-expanded", String(abrir));
  };

  if (btnAbrir) btnAbrir.addEventListener("click", () => togglePanel(true));
  if (btnCerrar) btnCerrar.addEventListener("click", () => togglePanel(false));
  if (overlay) overlay.addEventListener("click", () => togglePanel(false));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") togglePanel(false);
  });
}
