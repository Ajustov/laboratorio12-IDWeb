document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('run-ej22');
    const out = document.getElementById('out-ej22');

    function descargarArchivo(url, callback) {
        out.textContent = `Descargando ${url}...`;
        setTimeout(() => callback(url), 2000);
    }

    btn.addEventListener('click', () => {
        const url = prompt('Ingrese la URL del archivo:');
        descargarArchivo(url, (u) => {
            out.textContent = `Descarga completa de ${u}`;
        });
    });
});