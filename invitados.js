function encontrarPareja(invitados) {
    let p1 = 0;
    let p2 = 1;

    while (p2 < invitados.length) {
        let persona1 = invitados[p1];
        let persona2 = invitados[p2];

        if (persona1[0] === persona2[0]) {
            return [persona1, persona2];
        }

        p1++;
        p2++;
    }

    return "No se encontro pareja";
}

const lista = ["Ana", "Alberto", "Bernardo", "Beto", "Carlos", "Cristian"];
const resultado = encontrarPareja(lista);
console.log(resultado);
