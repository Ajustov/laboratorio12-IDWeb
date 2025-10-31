document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('run-ej14');
    const out = document.getElementById('out-ej14');

    function operacionesMatematicas() {
        const sumar = (a, b) => a + b;
        const restar = (a, b) => a - b;
        const multiplicar = (a, b) => a * b;
        const dividir = (a, b) => b !== 0 ? a / b : 'Error división por 0';
        return { sumar, restar, multiplicar, dividir };
    }

    btn.addEventListener('click', () => {
        const { sumar, restar, multiplicar, dividir } = operacionesMatematicas();
        const a = parseFloat(prompt('Número 1:'));
        const b = parseFloat(prompt('Número 2:'));
        out.textContent = `
Suma: ${sumar(a, b)}
Resta: ${restar(a, b)}
Multiplicación: ${multiplicar(a, b)}
División: ${dividir(a, b)}
        `;
    });
});