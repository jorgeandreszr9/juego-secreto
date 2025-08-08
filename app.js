let numeroSecreto = 0;
let intentos = 1; //Al menos debemos hacer 1 intento
let listaNumerosSorteados = []; //Creamos una lista vacía para almacenar los número sorteados
let numeroMaximo = 10;
let maximosIntentos = 3;

//Declaramos una función, que será ejecutada en el HTML
//Nuestra función puede recibir parámetros
function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento); 
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento() {
    let numeroDeUsuario = parseInt( document.getElementById('valorUsuario').value ); //Buscamos el elemento por ID, en este caso el input

    console.log(intentos);
    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento('p', `Acertaste el número en ${intentos} ${(intentos === 1) ? 'vez' : 'veces'}`);
        //Activamos el botón de Nuevo juego, removemos el disabled de HTML
        //Lo hacemos utilizando el ID del botón
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        //El usuario no acertó
        if (numeroDeUsuario > numeroSecreto) {
            asignarTextoElemento('p', 'El número secreto es menor');
        } else {
            asignarTextoElemento('p', 'El número secreto es mayor');
        }
        intentos++;
        limpiarCaja();
    }
    return;
}

function limpiarCaja() {
    document.querySelector('#valorUsuario').value = ''; //Podemos buscar por ID usando el #
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor( Math.random() * numeroMaximo ) + 1;
    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    //Si ya sorteamos todos los números cerramos el juego
    if (listaNumerosSorteados.length == numeroMaximo) {
        asignarTextoElemento('p', 'Ya se sortearon todos los número posibles');
    } else {
        //Si el número generado está incluido en la lista
        //Usamos el método 'includes' para verificar si el valor está en la lista
        if (listaNumerosSorteados.includes(numeroGenerado)) {
            //Usamos recursividad para llamar a la misma función
            return generarNumeroSecreto();
        } else {
            listaNumerosSorteados.push(numeroGenerado); //Agregamos el número generado a la lista
            return numeroGenerado;
        }
    }
}

function condicionesIniciales() {
    asignarTextoElemento('h1', 'Juego del número secreto!');
    asignarTextoElemento('p', `Indica un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}

function reiniciarJuego() {
    //Limpiar la caja
    limpiarCaja();
    //Indicar mensaje de intervalo de números
    //Generar el nuevo número aleatorio
    //Iniciar el número de intentos
    condicionesIniciales();
    //Deshabilitar el botón de Nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled', 'true');
}

condicionesIniciales();