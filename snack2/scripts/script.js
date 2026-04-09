'use strict'

const campionatoCalcio = [
  { nome: "Real Virtus", puntiFatti: 0, falliSubiti: 0 },
  { nome: "Inter Valdagno", puntiFatti: 0, falliSubiti: 0 },
  { nome: "Atletico Dinamo", puntiFatti: 0, falliSubiti: 0 },
  { nome: "Borussia San Siro", puntiFatti: 0, falliSubiti: 0 },
  { nome: "Sporting Galaxia", puntiFatti: 0, falliSubiti: 0 },
  { nome: "Olympique City", puntiFatti: 0, falliSubiti: 0 },
  { nome: "United Bulls", puntiFatti: 0, falliSubiti: 0 },
  { nome: "Zenith Rangers", puntiFatti: 0, falliSubiti: 0 }
];

const arrayResult = [];

for (const squadra of campionatoCalcio) {
    squadra.puntiFatti = generaRandom(0, 7); // 7 numero di partite totali che una squadra fara
    squadra.falliSubiti = generaRandom(0, 49);
    const statisticheFalli = {
        nome: squadra.nome,
        falliSubiti: squadra.falliSubiti
    }
    arrayResult.push(statisticheFalli);
}
console.log(campionatoCalcio);

console.log(arrayResult);
