function calcularPromedio(numeros) {
  if (!Array.isArray(numeros)) {
    throw new TypeError("El parámetro debe ser un array");
  }

  const soloNumeros = numeros.filter(n => typeof n === "number");

  if (soloNumeros.length === 0) {
    throw new Error("El array no contiene números válidos");
  }

  const suma = soloNumeros.reduce((acc, n) => acc + n, 0);

  return suma / soloNumeros.length;
}

let numeros = [1, 2, 3, "cuatro", 6];
let promedio = calcularPromedio(numeros);

let soloNumeros = numeros.filter(n => typeof n === "number");
let suma = soloNumeros.reduce((acc, n) => acc + n, 0);

console.log("el array tiene: " + numeros );
console.log("despues de filtrarlos, tengo: "+ soloNumeros);
console.log("el total es: " + suma);
console.log("el promedio es: "+ promedio);