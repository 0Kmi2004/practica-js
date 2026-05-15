function obtenerPares(numeros) {
  return numeros.filter(numero => numero % 2 === 0);
}

let numeros = [1, 2, 3, 4, 5, 6];
let pares = obtenerPares(numeros);


console.log(numeros , pares); 