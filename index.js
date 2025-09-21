let nomeHeroi = "He-Man";

// Pontuação das Fases
const fase1 = 1000;
const fase2 = 2550;
const fase3 = 3250;

let venceuFase1 = true;
let venceuFase2 = false;
let venceuFase3 = true;

let xp = 0;

// Acumula XP conforme fases vencidas
if (venceuFase1) {
  xp += fase1;
}
if (venceuFase2) {
  xp += fase2;
}
if (venceuFase3) {
  xp += fase3;
}

// Classificação do nível
let nivel = "";

if (xp < 1000) {
  nivel = "Ferro";
} else if (xp <= 2000) {
  nivel = "Bronze";
} else if (xp <= 5000) {
  nivel = "Prata";
} else if (xp <= 7000) {
  nivel = "Ouro";
} else if (xp <= 8000) {
  nivel = "Platina";
} else if (xp <= 9000) {
  nivel = "Ascendente";
} else if (xp <= 10000) {
  nivel = "Imortal";
} else {
  nivel = "Radiante";
}

// Saída final
console.log("O Heroi de nome " + nomeHeroi + " está no nível " + nivel);
