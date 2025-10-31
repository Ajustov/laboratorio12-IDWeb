document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('run-ej12');
    const out = document.getElementById('out-ej12');

    const mayusculas = texto => texto.toUpperCase();
    const agregarSigno = texto => texto + '!';
    const componerTransformaciones = (f1, f2) => texto => f2(f1(texto));

    const transformar = componerTransformaciones(mayusculas, agregarSigno);

    btn.addEventListener('click', () => {
        const texto = prompt('Ingrese texto:');
        out.textContent = transformar(texto);
    });
});