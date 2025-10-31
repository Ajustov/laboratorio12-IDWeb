document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('run-ej19');
    const out = document.getElementById('out-ej19');

    function mostrarDatos(nombre, edad, ...hobbies) {
        return `Nombre: ${nombre}\nEdad: ${edad}\nHobbies: ${hobbies.join(', ')}`;
    }

    btn.addEventListener('click', () => {
        const nombre = prompt('Nombre:');
        const edad = parseInt(prompt('Edad:'));
        const hobbies = prompt('Hobbies separados por comas:').split(',');
        out.textContent = mostrarDatos(nombre, edad, ...hobbies);
    });
});