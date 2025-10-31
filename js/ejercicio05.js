document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('run-ej5');
    const out = document.getElementById('out-ej5');

    function esMultiplo(a, b) {
        return a % b === 0;
    }

    btn.addEventListener('click', () => {
        const a = parseInt(prompt('Ingrese el número a:'));
        const b = parseInt(prompt('Ingrese el número b:'));
        if (isNaN(a) || isNaN(b)) {
            out.textContent = 'Ingrese números válidos';
        } else {
            out.textContent = esMultiplo(a, b)
                ? `${a} es múltiplo de ${b}`
                : `${a} no es múltiplo de ${b}`;
        }
    });
});