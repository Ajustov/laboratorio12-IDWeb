document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('run-ej13');
    const out = document.getElementById('out-ej13');

    function procesarTexto(texto) {
        function limpiarEspacios(str) {
            return str.trim();
        }
        function contarPalabras(str) {
            return str.split(/\s+/).length;
        }
        const limpio = limpiarEspacios(texto);
        return `Texto limpio: "${limpio}"\nPalabras: ${contarPalabras(limpio)}`;
    }

    btn.addEventListener('click', () => {
        const texto = prompt('Ingrese un texto:');
        out.textContent = procesarTexto(texto);
    });
});