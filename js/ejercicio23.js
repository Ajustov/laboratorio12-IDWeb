document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('run-ej23');
    const out = document.getElementById('out-ej23');

    function potencia(base, exponente) {
        if (exponente === 0) return 1;
        return base * potencia(base, exponente - 1);
    }

    btn.addEventListener('click', () => {
        const base = parseFloat(prompt('Base:'));
        const exp = parseInt(prompt('Exponente:'));
        out.textContent = `${base}^${exp} = ${potencia(base, exp)}`;
    });
});
