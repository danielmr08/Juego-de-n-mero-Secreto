/*
let titulo = document.querySelector('h1');
titulo.innerHTML = 'Juego del número secreto';

let parrafo = document.querySelector('p');
parrafo.innerHTML = 'Ingrese un numero del 1 al 10';
*/
//Con la funcion nos ahorramos en repetir codigos similiares 
let numeroSecreto = 0;
let intentos = 0; //variable para contar los intentos del usuario
let listaNumerosSorteados = []; //lista para guardar los numeros que ya fueron sorteados
let numeroMaximo = 10; //numero maximo del juego

console.log(numeroSecreto); //para mostrar en la consola del navegador que estamos usando en este caso es el navegador de microsoft


function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return; //recomentdable siempre poner por buena práctica aunq la función no devuelva nada
}

function verificarIntento(){
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value); //el punto despues del id es para obtener todo lo que ese atributo tiene en el HTML y el atributo que queremos es el value
    /*
    console.log(typeof(numeroDeUsuario));
    console.log(numeroSecreto);
    console.log(typeof(numeroSecreto));
    console.log(numeroDeUsuario);
    console.log(numeroDeUsuario === numeroSecreto);
    */
   console.log(intentos);
   if (numeroDeUsuario === numeroSecreto) {
    asignarTextoElemento('p', `Acertaste el número en ${intentos} ${(intentos === 1) ? 'vez' : 'veces'}`);
    document.getElementById('reiniciar').removeAttribute('disabled');//remueve el atributo disabled del boton reiniciar solo cuando el usuario acierte
   }else{
    //Aca el usuario no acerto
       if (numeroDeUsuario > numeroSecreto) {
    asignarTextoElemento('p', 'El número secreto es menor');
       }else{
    asignarTextoElemento('p', 'El número secreto es mayor');
       }
       intentos++;
       limpiarCaja();
   }
   return; 
}
function limpiarCaja(){
    let valorCaja = document.querySelector('#valorUsuario'); //eliminar el valor del input
    valorCaja.value = ''; //limpiar el input
}

function generarNumeroSecreto() {
    //let numeroSecreto = Math.floor(Math.random()*10)+1;
    //return numeroSecreto;
    //con la variable que puse arriba de numeroSecreto y no hace falta declararla dentro de la funcion
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;
    console.log(listaNumerosSorteados);
    console.log(numeroGenerado);
    //si ya sorteamos todos los numeros
    if (listaNumerosSorteados.length === numeroMaximo) {
       asignarTextoElemento('p', 'Ya se sortearon todos los numeros posibles');
    }else{
        //si el numero generado esta incluido en la lista
        if (listaNumerosSorteados.includes(numeroGenerado)) {
            //llamar a la funcion de nuevo para generar otro numero
            return generarNumeroSecreto(); //llama a la funcion de nuevo para generar otro numero
        }else{
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado; //retorna el numero generado
        }
    }
}

function condicionesIniciales(){
    asignarTextoElemento('h1','juego del número secreto!');
    asignarTextoElemento('p', 'Ingrese un numero del 1 al 10');
    numeroSecreto = generarNumeroSecreto(); //reiniciar el numero secreto
    intentos = 1; //reiniciar los intentos
}


function reiniciarJuego(){
 //limpiar caja
    limpiarCaja();
    //indicar mensaje de intervalo de numeros
    //generar un nuevo numero secreto
    //inicializar el numero de intentos
    condicionesIniciales();
    //deshabilitar el boton de nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled','true'); 
}

condicionesIniciales();