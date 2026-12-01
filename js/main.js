const nav = document.querySelector('.navbar')

const contenedor = document.createElement('div')
contenedor.className = 'container-fluid d-flex align-items-center'

const linkLogo = document.createElement('a')
linkLogo.className = 'navbar-brand'
linkLogo.href = '/index.html'

const logo = document.createElement('img')
logo.className = 'logo-principal d-flex align-text-top'
logo.src = '/img/logo.png'
logo.alt = 'Logo'
logo.width = 60 
logo.height = 60

linkLogo.appendChild(logo)
contenedor.appendChild(linkLogo)

const menuNav = document.createElement('div')
menuNav.className = 'collapse navbar-collapse justify-content-center mx-auto'
menuNav.id = 'navbarNav'

const ulMenu = document.createElement('ul')
ulMenu.className = 'navbar-nav'

const menuItems = [
    {nombre: 'Inicio', url: '/index.html'},
    {
      nombre: 'Productos', url: '/html/Productos/productos.html',
      esMegaMenu: true,
      columnas: [
            {
                titulo: 'Labios',
                items: [
                    { nombre: 'Delineador de labios', url: '#' },
                    { nombre: 'Gloss', url: '#' },
                    { nombre: 'Bálsamo labial', url: '#' },
                    { nombre: 'Lip oil', url: '#' }
                ]
            },
            {
                titulo: 'Ojos y Cejas',
                items: [
                    { nombre: 'Delineador de ojos', url: '#' },
                    { nombre: 'Máscara de pestañas', url: '#' },
                    { nombre: 'Sombras', url: '#' },
                    { nombre: 'Gel y pomada de cejas', url: '#' },
                    { nombre: 'Arqueadores', url: '#' }
                ]
            },
            {
                titulo: 'Rostro y Skincare',
                items: [
                    { nombre: 'Base y Corrector', url: '#' },
                    { nombre: 'Polvos y Fijadores', url: '#' },
                    { nombre: 'Rubor e Iluminador', url: '#' },
                    { nombre: 'Bronzer y Contorno', url: '#' },
                    { nombre: 'Brochas y Esponjas', url: '#' }
                ]
            },
            {
                titulo: 'Especiales',
                items: [
                    { nombre: 'Lips Combos', url: '#'},
                    { nombre: 'Dupes de Maquillaje', url: '#'},
                    { nombre: 'Box de Maquillaje', url: '#'},
                    { nombre: 'Ramos de Maquillaje', url: '#'},
                    { nombre: 'Gift Cards', url: '#'},
                    { nombre: 'Productos para el Pelo', url: '#'}
                ]
            }
        ]
    },
    {nombre: 'Quiénes Somos', url: '/html/quienes_somos.html'},
    {nombre: 'Como Comprar', url: '/html/como_comprar.html'},
    {nombre: 'Envíos y Devoluciones', url: '/html/envios_devoluciones.html'}
]

menuItems.forEach((seccion, index) => {
  const liMenu = document.createElement('li')

  if (seccion.esMegaMenu) {
    liMenu.className = 'nav-item mega-dropdown'
    const linkMenu = document.createElement('a')
    linkMenu.className = 'nav-link dropdown-toggle'
    linkMenu.href = seccion.url
    linkMenu.textContent = seccion.nombre
    const megaMenuContainer = document.createElement('div')
    megaMenuContainer.className = 'mega-menu-content p-4'
    const rowDropdown = document.createElement('div')
    rowDropdown.className = 'row text-center'

    seccion.columnas.forEach(col => {
      const colDiv = document.createElement('div')
      colDiv.className = 'col-md-3 mb-3'

      if (col.titulo) {
        const tituloCol = document.createElement('h6')
        tituloCol.className = 'mega-menu-title font-weight-bold text-white'
        tituloCol.textContent = col.titulo
        colDiv.appendChild(tituloCol)
      }

      const ulCol = document.createElement('ul')
      ulCol.className = 'list-unstyled'

      col.items.forEach(item => {
        const liItem = document.createElement('li')
        liItem.className = 'mb-1'

        const linkItem = document.createElement('a')
        linkItem.href = item.url
        linkItem.textContent = item.nombre
        linkItem.className = 'mega-menu-link'
        linkItem.className = 'dropdown-item mega-menu-link text-white-50' 
        
        liItem.appendChild(linkItem)
        ulCol.appendChild(liItem)
      });

      colDiv.appendChild(ulCol)
      rowDropdown.appendChild(colDiv)
    });

    megaMenuContainer.appendChild(rowDropdown)
    liMenu.appendChild(linkMenu)
    liMenu.appendChild(megaMenuContainer)
  } else {
      liMenu.className = 'nav-item'

    const linkMenu = document.createElement('a')
    linkMenu.className = 'nav-link'
    linkMenu.href = seccion.url
    linkMenu.textContent = seccion.nombre

    if (index === 0) {
      linkMenu.classList.add('active')
      linkMenu.setAttribute('aria-current', 'page')
    }

    liMenu.appendChild(linkMenu)
   
  }
    ulMenu.appendChild(liMenu)
})

menuNav.appendChild(ulMenu)
contenedor.appendChild(menuNav)

const iconos = document.createElement('div')
iconos.className = 'd-flex align-items-center gap-3'

const btnBuscar = document.createElement('a')
btnBuscar.href = '#'
const imgBuscar = document.createElement('img')
imgBuscar.src = '/img/search.svg'
imgBuscar.alt = 'Buscar'
imgBuscar.width = 24
imgBuscar.height = 24
btnBuscar.appendChild(imgBuscar)

const btnCarrito = document.createElement('a')
btnCarrito.href = '#'
const imgCarrito = document.createElement('img')
imgCarrito.src = '/img/cart.svg'
imgCarrito.alt = 'Carrito'
imgCarrito.width = 24
imgCarrito.height = 24
btnCarrito.appendChild(imgCarrito)

iconos.appendChild(btnBuscar)
iconos.appendChild(btnCarrito)
contenedor.appendChild(iconos)

nav.appendChild(contenedor)

const barraAnuncios = document.createElement('div')
barraAnuncios.className = 'barra-anuncio'

const contenidoAnuncio = document.createElement('div')
contenidoAnuncio.className = 'contenido-anuncio'

const textAnuncio = 'Envíos a TODO EL PAÍS! 📦✈️ '
contenidoAnuncio.textContent = textAnuncio.repeat(20)

barraAnuncios.appendChild(contenidoAnuncio)
nav.after(barraAnuncios)

const footer = document.querySelector('.pie-pagina')
menuItems.forEach(item => {
  const menuFooter = document.createElement('div')
  menuFooter.className = 'col md-2 mb-3'

  const linkFooter = document.createElement('a')
  linkFooter.href = item.url
  linkFooter.textContent = item.nombre
  linkFooter.className = 'text-decoration-none text-dark'

  menuFooter.appendChild(linkFooter)
  footer.appendChild(menuFooter)
});