document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('run-ej18');
    const out = document.getElementById('out-ej18');

    function media(...numeros) {
        const suma = numeros.reduce((acc, n) => acc + n, 0);
        return suma / numeros.length;
    }

    btn.addEventListener('click', () => {
        const lista = prompt('Ingrese números separados por comas:');
        const nums = lista.split(',').map(Number);
        out.textContent = `Media: ${media(...nums)}`;
    });
});