document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('run-ej11');
    const out = document.getElementById('out-ej11');

    const esPositivo = (num) => num > 0;

    btn.addEventListener('click', () => {
        const num = parseFloat(prompt('Ingrese un número:'));
        out.textContent = esPositivo(num) ? 'Es positivo' : 'No es positivo';
    });
});