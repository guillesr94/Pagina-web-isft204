let estadoAplicacion = false
let elementoTitulo = document.getElementById('tituloAplicacion')
let contenedorRaiz = document.getElementById('contenedorRaiz')
let botonAccion = document.getElementById('botonAccion')

function iniciarSistema() {
    estadoAplicacion = true
    elementoTitulo.textContent = 'Sistema listo'
    configurarInterfaz()
}

function configurarInterfaz() {
    if (estadoAplicacion) {
        contenedorRaiz.style.display = 'block'
        botonAccion.addEventListener('click', manejarClick)
    }
}

function manejarClick() {
    let areaContenido = document.getElementById('areaContenido')
    areaContenido.innerHTML = '<p class="text-success">Acción ejecutada</p>'
}

document.addEventListener('DOMContentLoaded', iniciarSistema)