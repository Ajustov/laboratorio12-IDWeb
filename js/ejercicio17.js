document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('run-ej17');
    const out = document.getElementById('out-ej17');

    function saludo(nombre = "Amigo") {
        return `Hola, ${nombre}!`;
    }

    btn.addEventListener('click', () => {
        const nombre = prompt('Ingrese su nombre (o deje vacío):');
        out.textContent = saludo(nombre || undefined);
    });
});
