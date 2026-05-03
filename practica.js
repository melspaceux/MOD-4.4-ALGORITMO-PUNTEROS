function dosPunterosSuma(arr, objetivo) {
    let inicio = 0;
    let fin = arr.length - 1;

    while (inicio < fin) {
        const suma = arr[inicio] + arr[fin];

        if (suma === objetivo) {
            return [arr[inicio], arr[fin]];
        }

        if (suma < objetivo) {
            inicio++;
        } else {
            fin--;
        }
    }

    return null;
}

function esPalindromo(palabra) {
    let inicio = 0;
    let fin = palabra.length - 1;

    while (inicio < fin) {
        if (palabra[inicio] !== palabra[fin]) {
            return false;
        }
        inicio++;
        fin--;
    }
    return true;
}

function eliminarDuplicados(arr) {
    let puntero = 0;

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] !== arr[puntero]) {
            puntero++;
            arr[puntero] = arr[i];
        }
    }
    return arr.slice(0, puntero + 1);
}

console.log(dosPunterosSuma([1, 2, 3, 4, 6], 6));
console.log(esPalindromo("radar"));
console.log(eliminarDuplicados([1, 1, 2, 2, 3, 4, 4]));
