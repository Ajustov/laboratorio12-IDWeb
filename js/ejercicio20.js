document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('run-ej20');
    const out = document.getElementById('out-ej20');

    function ejecutarOperacion(fn, x, y) {
        return fn(x, y);
    }

    const sumar = (a, b) => a + b;
    const restar = (a, b) => a - b;

    btn.addEventListener('click', () => {
        const a = parseFloat(prompt('Número 1:'));
        const b = parseFloat(prompt('Número 2:'));
        out.textContent = `
Suma: ${ejecutarOperacion(sumar, a, b)}
Resta: ${ejecutarOperacion(restar, a, b)}
        `;
    });
});