// Ejercicio 11
// Entrada: numeros = [24, 6]
// Proceso: Para i = 0 hasta longitud de numeros - 1 hacer i = i + 1
// numero = numeros[i]
// divisores = lista vacía
// Para c desde 1 hasta numero hacer c = c + 1
// Si numero MOD j = 0 entonces
// Agregar c a la lista divisores
// FinSi
// FinPara
// Mostrar "Divisores de numero: divisores"
// FinPara

function divisores (){
    let numeros = [24, 6], divisores = [], numero = 0;
    for (let i = 0; i < numeros.length; i++) {
        numero = numeros [i]
        divisores = []
        for (let c = 1; c <= numero; c++){
            if (numero % c === 0){
                divisores.push(c)
            }
        }
        alert(`Divisores de ${numero}: ${divisores.join(", ")}`);
    }
}


// Ejercicio 12
// Entrada: numeros = [24, 6], numero(asignar), suma(asignar)
// Proceso:Para i = 0 hasta longitud de numeros - 1 hacer i = i + 1
// numero = numeros[i]
// divisores = lista vacía
// suma = 0
// Para c = 1 hasta numero hacer c = c + 1
// Si numero MOD c = 0 entonces
// suma = suma + c
// FinSi
// FinPara
// Mostrar "Suma de divisores de numero = suma"
// FinPara

function sumaDivisores (){
    let numeros = [24, 6], numero = 0, suma = 0;
    for (let i = 0; i < numeros.length; i++) {
        numero = numeros [i]
        suma = 0
        for (let c = 1; c <= numero; c++){
            if (numero % c === 0){
                suma = suma + c
            }  
        }
        alert (`Suma de divisores de ${numero} = ${suma}`)
    }
}


// Ejercicio 13
// Entrada: numeros = [24, 6, 28, 496], numero(asignar), suma(asignar), numeroPer = []
// Proceso: Para i desde 0 hasta longitud de numeros - 1 hacer i = i + 1
// numero = numeros[i]
// suma = 0
// Para c desde 1 hasta numero - 1 hacer c = c + 1
// Si numero MOD c = 0 entonces
// suma = suma + c
// FinSi
// FinPara
// Si suma = numero entonces
// Agregar numero a la lista numerosPerfectos
// FinSi
// FinPara
// Mostrar "Números perfectos: numerosPerfectos"

function numerosPerfectos (){
    let numeros = [24, 6, 28, 496], numero = 0, suma = 0, numeroPer = [];
    for (let i = 0; i < numeros.length; i++) {
        numero = numeros [i]
        suma = 0
        for (let c = 1; c < numero; c++){
            if (numero % c === 0){
                suma = suma + c
            }  
        }
        if (suma === numero){
            numeroPer.push(numero)
        }
   }
   alert (`Numeros perfectos: ${numeroPer} `)
}

// Ejercicio 14
// Entrada: numeros = [7, 4, 13], numero = 0, primo = 0, numerosPrimos = []
// Proceso: Para i desde 0 hasta longitud de numeros hacer i = i + 1
// numero = numeros[i]
// contador = 0
// Para c desde 1 hasta numero hacer c = c +1
// Si numero MOD c = 0 entonces
// contador = contador + 1
// FinSi
// FinPara
// Si contador = 2 entonces
// Agregar numero a la lista numerosPrimos
// FinSi
// FinPara
// Mostrar "Números primos: numerosPrimos"

function numeroPrimos (){
    let numeros = [7, 4, 13], numero = 0, primo = 0, numerosPrimos = []
    for (let i = 0; i < numeros.length; i++){
        numero = numeros[i]
        primo = 0
        for (let c = 1; c <= numero; c++){
            if (numero % c === 0){
                primo++
            }
        }
        if (primo === 2){
            numerosPrimos.push(numero)
        }
    }
    alert (`Numeros primos: ${numerosPrimos}`)
}

// Ejercicio 15
// Entrada: numeros = [8, 12], numero(asignar), acumulador(asignar)
// Proceso: Para i desde 0 hasta longitud de numeros hacer i = i + 1
// numero ← numeros[i]
// factorial ← 1
// Para c desde 2 hasta numero hacer c = c + 1
// factorial ← factorial × j
// FinPara
// Mostrar "numero! = factorial"
// FinPara

function factorial (){
    let numeros = [8, 12], numero = 0, acumulador = 0
    for (let i = 0; i < numeros.length; i++){
        numero = numeros[i]
        acumulador = 1
        for (let c = 2; c <= numero; c++){
            acumulador = acumulador * c
        }
        alert (`${numero}! = ${acumulador}`)
    }
}


// Ejercicio 16
// Entrada:numeros = [24, 38], numero(asignar), numeroInvertido(asignar), numerosInvertidos = []
// Para i desde 0 hasta longitud de numeros - 1 hacer
// numero = numeros[i]
// numero = convertir numero a cadena    
// numeroInvertido = cadena vacía
// Para c desde longitud de texto - 1 hasta 0 hacer c = c - 1
// numeroInvertido = numeroInvertido + numero[c]
// FinPara
// numerosInvertidos = convertir numeroInvertido a número
// Agregar numeroInvertido a la lista numerosInvertidos
// FinPara
// Mostrar numerosInvertidos

function invertirNumeros (){
    let numeros = [24, 38], numero = 0, numeroInvertido = "", numerosInvertidos = []
    for (let i = 0; i < numeros.length; i++){
        numero = numeros[i].toString()
        numeroInvertido = ""
        for (let c = numero.length - 1; c >= 0; c--){
            numeroInvertido = numeroInvertido + numero[c]
        }
        numerosInvertidos.push(parseInt(numeroInvertido))
    }
    alert (numerosInvertidos)
}


// Ejercicio 17
// Entrada: notas = [10, 4, 7, 8 ,9, 9, 10], promedio(calcular), nota(asignar), suma(calcular) 
// Para i desde 0 hasta longitud de notas hacer i = i + 1
// nota = notas[i]
// suma = suma + nota
// FinPara
// promedio = suma / longitud de notas
// Mostrar "El promedio es promedio con dos decimales"

function promedio (){
    let notas = [10, 4, 7, 8 ,9, 9, 10], promedio = 0, nota = 0, suma = 0;
    for (let i = 0; i < notas.length; i++){
        nota = notas[i]
        suma = suma + nota
    }
    promedio = suma / notas.length
    alert (`El promedio es ${promedio.toFixed(2)}`)
}


// Ejercicio 18
// Entrada: numeros = [2, 3, 7, 5, 9, 10, 12], numerosImpares(asignar)
// Proceso: Para i desde 0 hasta longitud de numeros hacer i = i + 1
// Si numeros[i] MOD 2 !== 0 entonces
// numerosImpares = numerosImpares + 1
// FinSi
// FinPara
// Mostrar "Cantidad de impares: numerosImpares"

function contadorImpares (){
    let numeros = [2, 3, 7, 5, 9, 10, 12], numerosImpares = 0
    for (let i = 0; i < numeros.length; i++){
        if (numeros[i] % 2 !== 0){
            numerosImpares++
        }
    }
    alert (`Cantidad de impares: ${numerosImpares} `)
}


// Ejercicio 19
// Entradas: edades = [18, 15, 9, 20, 22, 30, 14], mayoresDeEdad(asignar)
// Para i desde 0 hasta longitud de edades hacer i = i + 1
// Si edades[i] >= 18 entonces
// mayoresDeEdad ← mayoresDeEdad + 1
// FinSi
// FinPara
// Mostrar "Mayores de edad: mayoresDeEdad"

function mayoresDeEdad (){
    let edades = [18, 15, 9, 20, 22, 30, 14], mayoresDeEdad = 0
    for (let i = 0; i < edades.length; i++){
        if(edades[i] >= 18){
            mayoresDeEdad++
        }
    }
    alert (`Mayores de edad: ${mayoresDeEdad}`)
}


// Ejercicio 20
// Entrada: valores = [6, 7, 24, 32, 9], buscador(leer), existe(asignar)
// Proceso: Mostrar "Ingrese el valor a buscar en el arreglo"
// leer buscador
// Para i desde 0 hasta longitud de valores hacer i = i + 1
// Si valores[i] = buscador entonces
// existe = verdadero
// Salir del ciclo
// FinSi
// FinPara
// Si existe entonces
// Mostrar "El valor buscador sí existe en el arreglo"
// Sino
// Mostrar "El valor buscador no existe en el arreglo"
// FinSi

function buscadorValores (){
    let valores = [6, 7, 24, 32, 9], buscador = 0, existe = ""
    buscador = parseInt(prompt("Ingrese el valor a buscar en el arreglo"))
    for (let i = 0; i < valores.length; i++){
        if (valores[i] === buscador){
            existe = true
            break
        }
    }
    if (existe === true){
        alert (`El valor ${buscador} sí existe en el arreglo`)
    } else {
        alert (`El valor ${buscador} no existe en el arreglo`)
    }
}


// Ejercicio 21
// Entrada: palabras = ["Me", "gusta", "programar"], textoUnido(asignar)
// Proceso: Para i desde 0 hasta longitud de palabras hacer i = i + 1
// textoUnido = textoUnido + palabras[i] + " "
// FinPara
// Mostrar textoUnido

function concatenar (){
    let palabras = ["Me", "gusta", "programar"], textoUnido = ""
    for (let i = 0; i < palabras.length; i++){
        textoUnido = textoUnido + palabras[i] + " "
    }
    alert (textoUnido)
}


// Ejercicio 22
// Entrada: numeros = [24, 6, 12], cubo(calcular), cuboDeNumeros = []
// Para i desde 0 hasta longitud de numeros hacer i = i + 1
// cubo = numeros[i] elevado a la 3
// Agregar cubo a la lista cuboDeNumeros
// FinPara
// Mostrar cuboDeNumeros

function cuboDeElemntos (){
    let numeros = [24, 6, 12], cubo = 0, cuboDeNumeros = []
    for (let i = 0; i < numeros.length; i++){
        cubo = numeros[i] ** 3
        cuboDeNumeros.push(cubo)
    }
    alert (cuboDeNumeros)
}


// Ejercicio 23
// Entrada: numeros = [24, 6], numero(asignar), multi(calcular), tablaDeMulti = []
// Para i desde 0 hasta longitud de numeros hacer i = i + 1
// numero = numeros[i]
// multi = 0
// tablaDeMulti = lista vacía
// Para c desde 1 hasta 10 hacer c = c + 1
// multi = numero * c
// Agregar multi a tablaDeMulti
// FinPara
// Mostrar "Tabla de numero: tablaDeMulti"
// FinPara

function tablaDeMultiplicar (){
    let numeros = [24, 6], numero = 0, multi = 0, tablaDeMulti = []
    for (let i = 0; i < numeros.length; i++){
        numero = numeros[i]
        multi = 0
        tablaDeMulti = []
        for (let c = 1; c <= 10; c++){
            multi = numero * c
            tablaDeMulti.push(multi)
        }
        alert (`Tabla de ${numero}: ${tablaDeMulti}`)    
    }
}


// Ejercicio 24
// Entrada: numeros = [8, 12], numero(asignar), acumulador(asignar), factoriales = []
// Proceso: Para i desde 0 hasta longitud de numeros hacer i = i + 1
// numero = numeros[i]
// acumulador = 1
// Para c desde 2 hasta numero hacer c = c + 1
// acumulador = acumulador * c
// FinPara
// Agregar acumulador a la lista factoriales
// FinPara
// Mostrar factoriales

function factorialArreglo (){
    let numeros = [8, 12], numero = 0, acumulador = 0, factoriales = []
    for (let i = 0; i < numeros.length; i++){
        numero = numeros[i]
        acumulador = 1
        for (let c = 2; c <= numero; c++){
            acumulador = acumulador * c
        }
        factoriales.push(acumulador)
    }
    alert (factoriales)
}


// Ejercicio 25
// Entrada: numeros = [2, 3, 6, 7, 12, 24], numerosPares = []
// Para i desde 0 hasta longitud de numeros hacer i = i + 1
// Si numeros[i] MOD 2 = 0 entonces
// Agregar numeros[i] a numerosPares
// FinSi
// FinPara
// Mostrar numerosPares

function copiarPares (){
    let numeros = [2, 3, 6, 7, 12, 24], numerosPares = []
    for (let i = 0; i < numeros.length; i++){
        if (numeros[i] % 2 === 0){
            numerosPares.push(numeros[i])
        }
    }
    alert (numerosPares)
}


// Ejercicio 26
// Entrada: numeros = [4, 24, 7], numeros2 = [9, 6, 2], suma = []
// Para i desde 0 hasta longitud de numeros hacer i = i +1
// numeros[i] + numeros2[i]
// Agregar resultado a suma
// FinPara
// Mostrar suma

function sumaDeArreglos (){
    let numeros = [4, 24, 7], numeros2 = [9, 6, 2], suma = []
    for (let i = 0; i < numeros.length; i++){
        suma.push(numeros[i] + numeros2[i])
    }
    alert (suma)
}


