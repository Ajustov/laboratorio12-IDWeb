document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('run-ej10');
    const out = document.getElementById('out-ej10');

    const saludo = (nombre) => `¡Hola, ${nombre}!`;

    btn.addEventListener('click', () => {
        const nombre = prompt('Ingrese su nombre:');
        out.textContent = saludo(nombre);
    });
});