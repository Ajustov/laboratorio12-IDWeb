document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('run-ej21');
    const out = document.getElementById('out-ej21');

    function filtrarArreglo(arr, callback) {
        return arr.filter(callback);
    }

    btn.addEventListener('click', () => {
        const nums = prompt('Ingrese números separados por comas:').split(',').map(Number);
        const pares = filtrarArreglo(nums, n => n % 2 === 0);
        out.textContent = `Números pares: ${pares.join(', ')}`;
    });
});