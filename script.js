const pantalla = document.getElementById('pantalla');
const botones = document.querySelectorAll('.btn');

let operacionActual = '';
let primerNumero = '';
let operador = null;
let reiniciarPantalla = false;

botones.forEach(boton => {
    boton.addEventListener('click', () => {
        const valor = boton.innerText;
        const n = boton.dataset.numero;
        const o = boton.dataset.operador;
        const accion = boton.dataset.accion;

        // Si es un número o el punto
        if (n !== undefined) {
            if (pantalla.innerText === '0' || reiniciarPantalla) {
                pantalla.innerText = n;
                reiniciarPantalla = false;
            } else {
                // Evitar que pongan dos puntos
                if (n === '.' && pantalla.innerText.includes('.')) return;
                pantalla.innerText += n;
            }
        }

        // Si es un operador (+, -, *, /)
        if (o !== undefined && o !== 'mrc' && o !== 'm-' && o !== 'm+') {
            primerNumero = pantalla.innerText;
            operador = o;
            reiniciarPantalla = true;
        }

        // Si es el botón de igual
        if (accion === 'igual') {
            if (operador === null) return;
            
            let resultado;
            const num1 = parseFloat(primerNumero);
            const num2 = parseFloat(pantalla.innerText);

            if (operador === '+') resultado = num1 + num2;
            if (operador === '-') resultado = num1 - num2;
            if (operador === '*') resultado = num1 * num2;
            if (operador === '/') resultado = num1 / num2;
            if (operador === '%') resultado = (num1 * num2) / 100;

            pantalla.innerText = resultado;
            operador = null;
            reiniciarPantalla = true;
        }

        // Botón AC (Limpiar todo)
        if (accion === 'limpiar') {
            pantalla.innerText = '0';
            primerNumero = '';
            operador = null;
        }

        // Botón C (Borrar el último número)
        if (accion === 'borrar') {
            if (pantalla.innerText.length > 1) {
                pantalla.innerText = pantalla.innerText.slice(0, -1);
            } else {
                pantalla.innerText = '0';
            }
        }
    });
});