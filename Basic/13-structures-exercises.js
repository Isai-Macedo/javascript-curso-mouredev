/*
Clase 28 - Ejercicios: Estructuras
Vídeo: https://youtu.be/1glVfFxj8a4?t=11451
*/

// 1. Crea un array que almacene cinco animales
let miArreglo = []
miArreglo = ["León", "Elefate", "Perico", "Mosca", "Foca"]
console.log(miArreglo)

// 2. Añade dos más. Uno al principio y otro al final
miArreglo.push("Leopardo", "Gallina", "Caballo");
console.log(miArreglo)

// 3. Elimina el que se encuentra en tercera posición
delete miArreglo[3]
console.log(miArreglo)

// 4. Crea un set que almacene cinco libros
let miSet = new Set()
miSet = new Set(["Libro 1", "Libro 2", "Libro 3", "Libro 4", "Libro 5"])
console.log(miSet)

// 5. Añade dos más. Uno de ellos repetido
miSet.add("Libro 6")
console.log(miSet)

// 6. Elimina uno concreto a tu elección
miSet.delete("Libro 6")
console.log(miSet)

// 7. Crea un mapa que asocie el número del mes a su nombre

// 8. Comprueba si el mes número 5 existe en el map e imprime su valor

// 9. Añade al mapa una clave con un array que almacene los meses de verano

// 10. Crea un Array, transfórmalo a un Set y almacénalo en un Map