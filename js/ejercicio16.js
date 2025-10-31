document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('run-ej16');
    const out = document.getElementById('out-ej16');

    function acumulador(valorInicial) {
        let total = valorInicial;
        return function(suma) {
            total += suma;
            return total;
        };
    }

    btn.addEventListener('click', () => {
        const inicio = parseFloat(prompt('Valor inicial:'));
        const acumular = acumulador(inicio);
        const v1 = parseFloat(prompt('Valor a sumar 1:'));
        const v2 = parseFloat(prompt('Valor a sumar 2:'));
        out.textContent = `Resultado final: ${acumular(v1)}, luego ${acumular(v2)}`;
    });
});
