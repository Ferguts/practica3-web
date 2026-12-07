// Mostrar en la misma página los datos que el usuario envió en el formulario
const formulario = document.getElementById('formulario');
const resultado = document.getElementById('resultado');

formulario.addEventListener('submit', (e) => {
    e.preventDefault(); // evita que la página se recargue

    // textContent inserta el dato como texto plano (más seguro que innerHTML)
    document.getElementById('r-nombre').textContent = document.getElementById('nombre').value;
    document.getElementById('r-correo').textContent = document.getElementById('correo').value;
    document.getElementById('r-direccion').textContent = document.getElementById('direccion').value;
    document.getElementById('r-mensaje').textContent = document.getElementById('mensaje').value;

    resultado.hidden = false;
    resultado.scrollIntoView({ behavior: 'smooth' });
});

// En celulares: cerrar el menú al elegir una opción
const menuToggle = document.getElementById('menu-toggle');
document.querySelectorAll('.menu a').forEach((enlace) => {
    enlace.addEventListener('click', () => {
        menuToggle.checked = false;
    });
});
