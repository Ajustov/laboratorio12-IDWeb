document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('run-ej8');
    const out = document.getElementById('out-ej8');

    const convertirAMayusculas = function(texto) {
        return texto.toUpperCase();
    };

    btn.addEventListener('click', () => {
        const texto = prompt('Ingrese un texto:');
        out.textContent = convertirAMayusculas(texto);
    });
});