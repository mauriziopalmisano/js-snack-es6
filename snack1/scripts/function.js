'use strict'


function trovabiciPiuPesante(array) {
    let bicicletta = {
        nome: '',
        peso: 0
    };
    for (const bici of array) {
        if (bicicletta.peso < bici.peso) {
            bicicletta.peso = bici.peso;
            bicicletta.nome = bici.nome
        }
    }
    console.log(bicicletta);
    
}