document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('run-ej15');
    const out = document.getElementById('out-ej15');

    function crearContador() {
        let contador = 0;
        return {
            incrementar: () => ++contador,
            resetear: () => (contador = 0)
        };
    }

    btn.addEventListener('click', () => {
        const contador = crearContador();
        contador.incrementar();
        contador.incrementar();
        const valor = contador.incrementar();
        contador.resetear();
        out.textContent = `Valor tras incrementos: ${valor}, tras reset: ${contador.incrementar()}`;
    });
});
