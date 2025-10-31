document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('run-ej4');
    const out = document.getElementById('out-ej4');

    function areaRectangulo(base, altura) {
        return base * altura;
    }

    btn.addEventListener('click', () => {
        const base = parseFloat(prompt('Ingrese la base:'));
        const altura = parseFloat(prompt('Ingrese la altura:'));
        if (isNaN(base) || isNaN(altura)) {
            out.textContent = 'Datos inválidos';
        } else {
            out.textContent = `El área del rectángulo es ${areaRectangulo(base, altura)}`;
        }
    });
});
