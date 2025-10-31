document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('run-ej6');
    const out = document.getElementById('out-ej6');

    function mayorDeTres(a, b, c) {
        return Math.max(a, b, c);
    }

    btn.addEventListener('click', () => {
        const a = parseFloat(prompt('Ingrese el primer número:'));
        const b = parseFloat(prompt('Ingrese el segundo número:'));
        const c = parseFloat(prompt('Ingrese el tercer número:'));
        if (isNaN(a) || isNaN(b) || isNaN(c)) {
            out.textContent = 'Ingrese solo números';
        } else {
            out.textContent = `El mayor número es ${mayorDeTres(a, b, c)}`;
        }
    });
});
