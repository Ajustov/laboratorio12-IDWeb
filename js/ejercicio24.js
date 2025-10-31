document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('run-ej24');
    const out = document.getElementById('out-ej24');

    function crearSecuencia(inicio, paso) {
        let actual = inicio - paso;
        return function() {
            actual += paso;
            return actual;
        };
    }
    btn.addEventListener('click', () => {
        const inicio = parseInt(prompt('Ingrese el valor inicial:'));
        const paso = parseInt(prompt('Ingrese el paso:'));
        
        if (isNaN(inicio) || isNaN(paso)) {
            out.textContent = 'Por favor, ingrese números válidos.';
            return;
        }

        const secuencia = crearSecuencia(inicio, paso);
        let resultado = 'Secuencia generada:\n';
        for (let i = 0; i < 5; i++) {
            resultado += secuencia() + '\n';
        }
        out.textContent = resultado;
    });
});
