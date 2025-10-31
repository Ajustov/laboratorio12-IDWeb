document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('run-ej9');
    const out = document.getElementById('out-ej9');

    const calcularDescuento = function(precio, porcentaje) {
        return precio - (precio * porcentaje / 100);
    };

    btn.addEventListener('click', () => {
        const precio = parseFloat(prompt('Ingrese el precio:'));
        const descuento = parseFloat(prompt('Ingrese el porcentaje de descuento:'));
        if (isNaN(precio) || isNaN(descuento)) {
            out.textContent = 'Datos inválidos';
        } else {
            out.textContent = `Precio final: ${calcularDescuento(precio, descuento)}`;
        }
    });
});