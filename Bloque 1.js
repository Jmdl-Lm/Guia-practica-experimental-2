//Ejercicio 1
//Entrada: palabra(leer), numeroCaracteres(asignar)
//Proceso: Mostrar "Ingrese la palabra para contar sus letras"
//         Leer palabra
//         para i = 0 hasta longitud(palabra) entonces i = i + 1
//         si palabra[i] !== " " entonces
//         numeroCaracteres = numeroCaracteres + 1
//         FIN SI
//         FIN PARA
//         mostrar "la palabra tiene", numeroCaracteres, "letras"

function contadorCaracteres(){
    let palabra = "", numeroCaracteres = 0;
    palabra = prompt ("Ingrese la palabra para contar el número de letras");
    for (let i = 0; i < palabra.length; i++){
        if (palabra[i] !== " "){
           numeroCaracteres++;
        }
    }
    alert(`La palabra tiene ${numeroCaracteres} letras`);
}


//Ejercicio 2
//Entrada: texto(leer), letra(leer), numeroApariciones(asignar), i(asignar)
//Proceso: Mostrar "Ingrese el texto"
//         leer texto
//         Mostrar "Ingrese la letra para contar sus apariciones"
//         leer letra
//         Si longitud(letra) > 1 entonces
//         Modtrar "Ingresa una sola letra porfavor"
//         Sino 
//         para i = 0 hasta longitud(texto) entonces i = i + 1
//         si texto[i] = letra entonces
//         numeroApariciones = numeroApariciones + 1
//         FIN SI
//         Mostrar "La letra", letra, "aparece", numeroApariciones, "veces" 
//         FIN PARA
//         FIN SI

function contadorLetras(){
    let texto = "", letra = "", numeroApariciones = 0;
    texto = prompt("Ingrese el texto");
    texto = texto.toLowerCase();
    letra = prompt("ingrese la letra para contar sus apariciones");
    letra = letra.toLowerCase();
    if (letra.length > 1){
        alert ("Ingresa una sola letra porfavor")
    } else {
        for (let i = 0; i < texto.length; i++){
            if (texto[i] === letra){
                numeroApariciones = numeroApariciones + 1;
            }
        }
    alert (`La letra ${letra} aparece ${numeroApariciones} veces`)
    }
}


//Ejercicio 3
//Entrada: texto(leer), textoInvertido(asignar), i(asignar)
//Proceso: Mostrar "Ingrese el texto"
//         leer texto
//         para i = longitud(texto) - 1 hasta 0 entonces i = i - 1
//         textoInvertido = textoInvertido + texto[i]
//         FIN PARA
//         Mostrar textoivertido

function invertirTexto(){
    let texto = "", textoInvertido = "";
    texto = prompt("Ingrese el texto");
    for (let i = texto.length - 1; i >= 0; i--){
        textoInvertido = textoInvertido + texto[i];
    }
    alert (textoInvertido)
}


//Ejercicio 4
//Entrada: nombre1(leer), nombre2(leer), nombreMayor(leer)
//Proceso: Mostrar "Ingrese el primer nombre"
//         leer nombre1
//         Mostrar "Ingrese el segundo nombre"
//         leer nombre2
//         si longitud(nombre1) > longitud(nombre2) entonces
//         nombreMayor = nombre1
//         sino
//         nombreMayor = nombre2
//         FIN SI
//         Mostrar "El nombre", nombreMayor, "tiene más letras"

function compararLongitudes(){
    let nombre1 = "", nombre2 = "", nombreMayor = "";
    nombre1 = prompt ("Ingrese el primer nombre");
    nombre2 = prompt ("Ingrese el segundo nombre");
    if (nombre1.length > nombre2.length){
        nombreMayor = nombre1;
    } else {
        nombreMayor = nombre2;
    }
    alert (`El nombre ${nombreMayor} tiene más letras`);
}


//Ejercicio 5
//Entrada: nombre(leer), iniciales(asignar)
//Proceso: Mostrar mensaje "Ingrese su nombre completo"
//         Leer nombre
//         Eliminar espacios al inicio y al final de nombre
//         iniciales = nombre[0]
//         Para i desde 0 hasta longitud de nombre - 1 hacer
//         Si nombre[i] = " " Y nombre[i + 1] != " " entonces
//         iniciales = iniciales + "." + nombre[i + 1]
//         FinSi
//         FinPara
//         Mostrar iniciales

function inicialesDeNombre(){
    let nombre = "", iniciales = "";
    nombre = prompt("Ingrese su nombre completo");
    nombre = nombre.trim();
    iniciales = nombre[0];
    for (let i = 0; i < nombre.length; i++){
        if(nombre[i] === " " && nombre[i + 1] !== " "){
            iniciales = iniciales + "." + nombre[i + 1];
        }
    } 
    alert (iniciales);
}


//Ejercicio 6
//Entrada: texto(leer), letra(leer), caracter(leer), textoReemplazado(asignar), i(asignar)
//Proceso: Mostrar mensaje "Ingrese el texto"
//         Leer texto
//         Mostrar mensaje "Ingrese la letra a reemplazar"
//         Leer letra
//         Mostrar mensaje "Ingrese el caracter por cual se reemplazará"
//         Leer caracter
//         Para i = 0 hasta longitud(texto) - 1 entonces i = i + 1
//         Si caracterActual = letra entonces
//         textoReemplazado = textoReemplazado + caracter
//         Sino
//         textoReemplazado = textoReemplazado + texto[i]
//         FinSi
//         FinPara
//         Mostrar textoReemplazado

function reemplazar () {
    let texto = "", letra = "", caracter = "", textoReemplazado = "", caracterActual = "";
    texto = prompt ("Ingrese el texto");
    letra = prompt ("Ingrese la letra a reemplazar");
    caracter = prompt ("Ingrese el caracter por cual se reemplazara");
    for (let i = 0; i < texto.length; i++){
        if(texto[i] === letra){
        textoReemplazado = textoReemplazado + caracter;
        } else {
            textoReemplazado = textoReemplazado + texto[i];
        }
    } 
        alert (textoReemplazado);
}


//Ejercicio 7 
//Entrada: texto(leer), textoInvertido(asignar), i(asignar)
//Proceso: Mostrar mensaje "Ingrese la palabra"
//         Leer texto
//         textoInvertido ← cadena vacía
//         Para i = longitud(texto) - 1 hasta 0 entonces i--
//         textoInvertido = textoInvertido + texto[i]
//         FinPara
//         Si texto = textoInvertido entonces
//         Mostrar "La palabra 'texto' es un palíndromo"
//         Sino
//         Mostrar "La palabra 'texto' no es un palíndromo"
//         FinSi

function reconocerPalindromo () {
    let texto = "", textoInvertido = "";
    texto = prompt ("Ingrese la palabra");
    for (let i = texto.length - 1; i >= 0; i--){
        textoInvertido = textoInvertido + texto[i];
    }
    if (texto === textoInvertido) {
        alert (`La palabra '${texto}' es un palindromo`);
    } else {
        alert (`La palara '${texto}' no es un palindromo`);
    }
}


//Ejercicio 8
//Entrada: frase1(leer), frase2(leer), caracterFrase1(asignar), caracteresFrase2(asignar);
//Proceso: Mostrar mensaje "Ingrese la primera frase"
//         Leer frase1
//         Mostrar mensaje "Ingrese la segunda frase"
//         Leer frase2
//         Eliminar espacios al inicio y al final de frase1
//         Eliminar espacios al inicio y al final de frase2
//         caracteresFrase1 = 1
//         caracteresFrase2 = 1
//         Para i = 0 hasta longitud(frase1) - 1 entonces i = i + 1
//         Si frase1[i] = " " Y frase1[i + 1] != " " entonces
//         caracteresFrase1 = caracteresFrase1 + 1
//         FinSi
//         FinPara
//         Para i = 0 hasta longitud(frase2) - 1 entonces i = i + 1
//         Si frase2[i] = " " Y frase2[i + 1] != " " entonces
//         caracteresFrase2 = caracteresFrase2 + 1
//         FinSi
//         FinPara
//         Si caracteresFrase1 > caracteresFrase2 entonces
//         Mostrar "La frase 'frase1' tiene más caracteres"
//         Sino
//         Mostrar "La frase 'frase2' tiene más caracteres"
//         FinSi

function fraseMayor () {
    let frase1 = "", frase2 = "", caracteresFrase1 = 1, caracteresFrase2 = 1;
    frase1 = prompt ("Ingrese la primera frase");
    frase2 = prompt ("Ingrese la segunda frase");
    frase1 = frase1.trim();
    frase2 = frase2.trim();
    for (let i = 0; i < frase1.length; i++){
        if (frase1[i] === " " && frase1[i + 1] !== " "){
            caracteresFrase1++
        }
    }
    for (let i = 0; i < frase2.length; i++){
        if (frase2[i] === " " && frase2[i + 1] !== " "){
            caracteresFrase2++
        }
    }
    if (caracteresFrase1 > caracteresFrase2){
        alert (`La frase '${frase1}' tiene más caracteres`)
    } else {
        alert (`La frase '${frase2}' tiene más caracteres `)
    }
}


//Ejercicio 9
//Entrada: texto(leer), caracter(leer), numeroApariciones(asignar), i(asignar)
//Proceso: Mostrar mensaje "Ingrese el texto"
//         Leer texto
//         Mostrar mensaje "Ingrese el caracter a contar en: texto"
//         Leer caracter
//         Si longitud de caracter = 1 entonces
//         numeroApariciones = 0
//         Para i = 0 hasta longitud de texto - 1 entonces i = i + 1
//         Si texto[i] = caracter entonces
//         numeroApariciones = numeroApariciones + 1
//         FinSi
//         FinPara
//         Si numeroApariciones > 0 entonces
//         Mostrar "El caracter caracter aparece numeroApariciones veces"
//         Sino
//         Mostrar "El caracter no se encuentra en el texto"
//         FinSi
//         Sino
//         Mostrar "Ingrese solo un caracter"
//         FinSi

function contadorAparicionesCaracter () {
    let texto = "", caracter = "", numeroApariciones = 0;
    texto = prompt ("Ingrese el texto");
    texto = texto.toLowerCase()
    caracter = prompt (`Ingrese el caracter a contar en: ${texto}`);
    caracter = caracter.toLowerCase()
    if (caracter.length === 1){
        for (let i = 0; i < texto.length; i++){
            if (caracter === texto[i]){
                numeroApariciones++;
            }
        }
        if (numeroApariciones > 0){
            alert (`el caracter ${caracter} aparece ${numeroApariciones} veces `);
        } else {
            alert (`El caracter no se encuentra en el texto`);
        }
    } else {
        alert (`Ingrese solo un caracter`);
    }
}


// Ejercicio 10
// Entrada: texto(leer), palabras(asignar), i(asignar)
// Proceso: Mostrar mensaje "Ingrese su oración"
//          Leer texto
//          Eliminar espacios al inicio y al final de texto
//          palabras = dividir texto por espacios
//          Para i = 0 hasta longitud de palabras - 1 entonces i = i + 1
//          Mostrar palabras[i]
//          FinPara

function oracionaPalabra (){
    let texto = "", palabras = [];
    texto = prompt ("Ingrese su oración");
    palabras = texto.trim().split(" ")
    for (let i = 0; i < palabras.length; i++){
        alert(palabras[i])
    }
}
