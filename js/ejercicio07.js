document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('run-ej7');
    const out = document.getElementById('out-ej7');

    const promedio = function(a, b, c) {
        return (a + b + c) / 3;
    };

    btn.addEventListener('click', () => {
        const n1 = parseFloat(prompt('Ingrese la primera nota:'));
        const n2 = parseFloat(prompt('Ingrese la segunda nota:'));
        const n3 = parseFloat(prompt('Ingrese la tercera nota:'));
        if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
            out.textContent = 'Ingrese notas válidas';
        } else {
            out.textContent = `El promedio es ${promedio(n1, n2, n3).toFixed(2)}`;
        }
    });
});