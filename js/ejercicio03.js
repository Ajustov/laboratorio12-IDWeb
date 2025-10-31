document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('run-ej3');
    const out = document.getElementById('out-ej3');

    function esPar(num) {
        return num % 2 === 0;
    }

    btn.addEventListener('click', () => {
        const numero = parseInt(prompt('Ingrese un número:'));
        
        if (isNaN(numero)) {
            out.textContent = 'Por favor, ingrese un número válido';
        } else {
            if (esPar(numero)) {
                out.textContent = `El número ${numero} es par.`;
            } else {
                out.textContent = `El número ${numero} no es par.`;
            }
        }
    });
});
