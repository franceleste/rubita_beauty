const raizSitio = new URL("../", document.currentScript.src);
const rutaSitio = (ruta) => new URL(ruta, raizSitio).href;

const nav = document.querySelector(".navbar");

const contenedor = document.createElement("div");
contenedor.className = "container-fluid d-flex align-items-center";

const linkLogo = document.createElement("a");
linkLogo.className = "navbar-brand";
linkLogo.href = rutaSitio("index.html");

const logo = document.createElement("img");
logo.className = "logo-principal d-flex align-text-top";
logo.src = rutaSitio("img/logo.png");
logo.alt = "Logo";
logo.width = 60;
logo.height = 60;

const nombreLogo = document.createElement("span");
nombreLogo.className = "nombre-logo ms-2";
nombreLogo.textContent = "Rubita Beauty";
nombreLogo.style.fontFamily = "Brush Script MT, cursive";

nombreLogo.appendChild(logo);
linkLogo.appendChild(nombreLogo);
contenedor.appendChild(linkLogo);

const menuNav = document.createElement("div");
menuNav.className = "collapse navbar-collapse justify-content-center mx-auto";
menuNav.id = "navbarNav";

const ulMenu = document.createElement("ul");
ulMenu.className = "navbar-nav";

const menuItems = [
  { nombre: 'Inicio', url: 'index.html' },
  {
    nombre: 'Productos',
    url: 'productos/productos.html',
    esMegaMenu: true,
    columnas: [
      {
        items: [
          { nombre: 'LABIOS', url: 'productos/productos.html?categoria=Labios' },
          { nombre: 'ROSTRO', url: 'productos/productos.html?categoria=Rostro' },
          { nombre: 'OJOS', url: 'productos/productos.html?categoria=Ojos' },
          { nombre: 'SKINCARE', url: 'productos/productos.html?categoria=Skincare' }
        ]
      },
      {
        items: [
          { nombre: 'CEJAS', url: 'productos/productos.html?categoria=Cejas' },
          { nombre: 'ACCESORIOS', url: 'productos/productos.html?categoria=Accesorios' },
          { nombre: 'TODOS', url: 'productos/productos.html' },
          { nombre: 'BROCHAS', url: 'productos/productos.html?categoria=Brochas' }
        ]
      },
      {
        items: [
          { nombre: 'NAILS', url: 'productos/productos.html?categoria=Nails' },
          { nombre: 'CREMAS', url: 'productos/productos.html?categoria=Cremas' },
          { nombre: "VICTORIA'S SECRET", url: "productos/productos.html?categoria=Victoria's%20Secret" },
          { nombre: 'ESPONJAS', url: 'productos/productos.html?categoria=Esponjas' }
        ]
      },
      {
        items: [
          { nombre: 'PESTAÑAS', url: 'productos/productos.html?categoria=Pesta%C3%B1as' },
          { nombre: 'BUBBALUU', url: 'productos/productos.html?categoria=Bubbaluu' },
          { nombre: 'PROMOS', url: 'productos/productos.html?categoria=Promos' }
        ]
      }
    ]
  },
  { nombre: 'Quiénes Somos', url: 'quienes-somos/quienes_somos.html' },
  { nombre: 'Como Comprar', url: 'como-comprar/como_comprar.html' },
  { nombre: 'Envíos y Devoluciones', url: 'envios-devoluciones/envios_devoluciones.html' }
]

const rutaActual =
  window.location.pathname === raizSitio.pathname
    ? new URL("index.html", raizSitio).pathname
    : window.location.pathname;

menuItems.forEach((seccion) => {
  const liMenu = document.createElement("li");
  const esActiva = rutaActual.endsWith(new URL(seccion.url, raizSitio).pathname);

  if (seccion.esMegaMenu) {
    liMenu.className = "nav-item mega-dropdown";
    const linkMenu = document.createElement("a");
    linkMenu.className = "nav-link dropdown-toggle";
    linkMenu.href = rutaSitio(seccion.url);
    linkMenu.textContent = seccion.nombre;

    if (esActiva) {
      linkMenu.classList.add("active");
      linkMenu.setAttribute("aria-current", "page");
    }

    const megaMenuContainer = document.createElement("div");
    megaMenuContainer.className = "mega-menu-content p-4";
    const rowDropdown = document.createElement("div");
    rowDropdown.className = "row text-center";

    seccion.columnas.forEach((col) => {
      const colDiv = document.createElement("div");
      colDiv.className = "col-md-3 mb-3";

      if (col.titulo) {
        const tituloCol = document.createElement("h6");
        tituloCol.className = "mega-menu-title font-weight-bold text-white";
        tituloCol.textContent = col.titulo;
        colDiv.appendChild(tituloCol);
      }

      const ulCol = document.createElement("ul");
      ulCol.className = "list-unstyled";

      col.items.forEach((item) => {
        const liItem = document.createElement("li");
        liItem.className = "mb-1";

        const linkItem = document.createElement("a");
        linkItem.href = rutaSitio(item.url);
        linkItem.textContent = item.nombre;
        linkItem.className = "dropdown-item mega-menu-link text-white-50";

        liItem.appendChild(linkItem);
        ulCol.appendChild(liItem);
      });

      colDiv.appendChild(ulCol);
      rowDropdown.appendChild(colDiv);
    });

    megaMenuContainer.appendChild(rowDropdown);
    liMenu.appendChild(linkMenu);
    liMenu.appendChild(megaMenuContainer);
  } else {
    liMenu.className = "nav-item";

    const linkMenu = document.createElement("a");
    linkMenu.className = "nav-link";
    linkMenu.href = rutaSitio(seccion.url);
    linkMenu.textContent = seccion.nombre;

    if (esActiva) {
      linkMenu.classList.add("active");
      linkMenu.setAttribute("aria-current", "page");
    }

    liMenu.appendChild(linkMenu);
  }

  ulMenu.appendChild(liMenu);
});

menuNav.appendChild(ulMenu);
contenedor.appendChild(menuNav);

const iconos = document.createElement('div')
iconos.className = 'controles navbar-iconos d-flex align-items-center gap-3'

// Buscador desplegable (se mantiene igual)
const formBuscar = document.createElement('form')
formBuscar.className = 'buscador-nav'

const inputBuscar = document.createElement('input')
inputBuscar.type = 'search'
inputBuscar.className = 'input-buscador-nav'
inputBuscar.placeholder = 'Buscar producto...'
inputBuscar.setAttribute('aria-label', 'Buscar producto')

const btnBuscar = document.createElement('button')
btnBuscar.type = 'button'
btnBuscar.className = 'btn-icono-nav'
btnBuscar.setAttribute('aria-label', 'Abrir buscador')

const imgBuscar = document.createElement('img')
imgBuscar.src = rutaSitio('img/search.svg')
imgBuscar.alt = 'Buscar'
imgBuscar.width = 24
imgBuscar.height = 24
btnBuscar.appendChild(imgBuscar)

const ejecutarBusqueda = () => {
  const termino = inputBuscar.value.trim()
  if (!termino) return
  window.location.href = rutaSitio(`productos/productos.html?buscar=${encodeURIComponent(termino)}`)
}

btnBuscar.addEventListener('click', () => {
  const abierto = formBuscar.classList.contains('abierto')
  if (!abierto) {
    formBuscar.classList.add('abierto')
    inputBuscar.focus()
  } else if (inputBuscar.value.trim()) {
    ejecutarBusqueda()
  } else {
    formBuscar.classList.remove('abierto')
  }
})

formBuscar.addEventListener('submit', (e) => {
  e.preventDefault()
  ejecutarBusqueda()
})

document.addEventListener('click', (e) => {
  if (!formBuscar.contains(e.target)) formBuscar.classList.remove('abierto')
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') formBuscar.classList.remove('abierto')
})

formBuscar.append(inputBuscar, btnBuscar)

// Carrito con contador
const btnCarrito = document.createElement('button')
btnCarrito.type = 'button'
btnCarrito.className = 'btn-carrito'
btnCarrito.id = 'btn-carrito'
btnCarrito.setAttribute('aria-label', 'Abrir carrito')

const imgCarrito = document.createElement('img')
imgCarrito.src = rutaSitio('img/cart.svg')
imgCarrito.alt = 'Carrito'
imgCarrito.width = 22
imgCarrito.height = 22

const contadorCarrito = document.createElement('span')
contadorCarrito.className = 'badge'
contadorCarrito.id = 'contador-carrito'
contadorCarrito.textContent = '0'

btnCarrito.append(imgCarrito, contadorCarrito)

// Botón menú Mobile
const btnMenu = document.createElement('button')
btnMenu.type = 'button'
btnMenu.className = 'btn-menu'
btnMenu.id = 'btn-menu'
btnMenu.textContent = '☰'
btnMenu.setAttribute('aria-label', 'Abrir menú')

iconos.append(formBuscar, btnCarrito, btnMenu)
contenedor.appendChild(iconos)

nav.appendChild(contenedor);

const barraAnuncios = document.createElement("div");
barraAnuncios.className = "barra-anuncio";

const contenidoAnuncio = document.createElement("div");
contenidoAnuncio.className = "contenido-anuncio";

const textAnuncio = "Envíos a TODO EL PAÍS! 📦✈️ ";
contenidoAnuncio.textContent = textAnuncio.repeat(20);

barraAnuncios.appendChild(contenidoAnuncio);
nav.after(barraAnuncios);

// ===== MOBILE: MENÚ HAMBURGUESA Y MEGA-MENÚ =====
const cerrarMenuMobile = () => {
  menuNav.classList.remove('abierto')
  btnMenu.textContent = '☰'
  btnMenu.setAttribute('aria-expanded', 'false')
  document.querySelectorAll('.mega-dropdown.abierto').forEach((el) => {
    el.classList.remove('abierto')
  })
}

btnMenu.addEventListener('click', (e) => {
  e.stopPropagation()
  const abierto = menuNav.classList.toggle('abierto')
  btnMenu.textContent = abierto ? '✕' : '☰'
  btnMenu.setAttribute('aria-expanded', String(abierto))
})

// Despliega las categorías en vez de salir de la página
const megaDropdown = ulMenu.querySelector('.mega-dropdown')
const linkProductos = megaDropdown?.querySelector('.nav-link')

if (linkProductos) {
  linkProductos.addEventListener('click', (e) => {
    if (window.innerWidth <= 991) {
      e.preventDefault()
      megaDropdown.classList.toggle('abierto')
    }
  })
}

// Cierra el menú
document.addEventListener('click', (e) => {
  if (!nav.contains(e.target)) cerrarMenuMobile()
})

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') cerrarMenuMobile()
})