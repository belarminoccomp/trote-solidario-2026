// Exercício 9: Gols por partida — matriz + vetor de objetos
// golsPorPartida: 5 jogadores (linhas) x 4 partidas (colunas)
// jogadores: vetor de objetos alinhado pelo índice i com a matriz

let jogadores = [
  { nome: "Ana",   posicao: "Atacante",   time: "Leões"  },
  { nome: "Bruno", posicao: "Meio-campo", time: "Águias" },
  { nome: "Carla", posicao: "Atacante",   time: "Leões"  },
  { nome: "Diego", posicao: "Zagueiro",   time: "Tigres" },
  { nome: "Elis",  posicao: "Meio-campo", time: "Águias" }
];

let golsPorPartida = [
  [2, 1, 0, 3],
  [0, 1, 1, 0],
  [1, 2, 2, 1],
  [0, 0, 0, 1],
  [1, 1, 0, 2]
];

// a) Média de gols de cada jogador (por linha)
console.log("a) Média de gols por jogador:");
let mediasJogadores = [];
for (let i = 0; i < golsPorPartida.length; i++) {
  let total = 0;
  for (let j = 0; j < golsPorPartida[i].length; j++) {
    total = total + golsPorPartida[i][j];
  }
  mediasJogadores[i] = total / golsPorPartida[i].length;
  console.log(jogadores[i].nome + ":", mediasJogadores[i].toFixed(2));
}

// b) Média de gols de cada partida (por coluna)
console.log("\nb) Média de gols por partida:");
let numPartidas = golsPorPartida[0].length;
let mediasPartidas = [];
for (let j = 0; j < numPartidas; j++) {
  let total = 0;
  for (let i = 0; i < golsPorPartida.length; i++) {
    total = total + golsPorPartida[i][j];
  }
  mediasPartidas[j] = total / golsPorPartida.length;
  console.log("Partida " + (j + 1) + ":", mediasPartidas[j].toFixed(2));
}

// c) Jogador com maior média de gols
console.log("\nc) Jogador com maior média de gols:");
let indiceMaiorMedia = 0;
for (let i = 1; i < mediasJogadores.length; i++) {
  if (mediasJogadores[i] > mediasJogadores[indiceMaiorMedia]) {
    indiceMaiorMedia = i;
  }
}
console.log(
  jogadores[indiceMaiorMedia].nome + " (" + jogadores[indiceMaiorMedia].posicao + ")"
);

// d) Partida com menor média de gols entre todos os jogadores
console.log("\nd) Partida com menor média de gols:");
let indiceMenorPartida = 0;
for (let j = 1; j < mediasPartidas.length; j++) {
  if (mediasPartidas[j] < mediasPartidas[indiceMenorPartida]) {
    indiceMenorPartida = j;
  }
}
console.log(
  "Partida " + (indiceMenorPartida + 1) +
  " (média " + mediasPartidas[indiceMenorPartida].toFixed(2) + ")"
);

// ---- DESAFIOS EXTRAS ----

// Desafio 1: nome e time do jogador com maior número total de gols (não média)
console.log("\nDesafio 1: Maior número total de gols na temporada:");
let totaisJogadores = [];
for (let i = 0; i < golsPorPartida.length; i++) {
  let total = 0;
  for (let j = 0; j < golsPorPartida[i].length; j++) {
    total = total + golsPorPartida[i][j];
  }
  totaisJogadores[i] = total;
}
let indiceMaiorTotal = 0;
for (let i = 1; i < totaisJogadores.length; i++) {
  if (totaisJogadores[i] > totaisJogadores[indiceMaiorTotal]) {
    indiceMaiorTotal = i;
  }
}
console.log(
  jogadores[indiceMaiorTotal].nome + " (" + jogadores[indiceMaiorTotal].time + ") — " +
  totaisJogadores[indiceMaiorTotal] + " gols"
);

// Desafio 2: Listar "nome (posição): média de gols" para cada jogador
console.log("\nDesafio 2: Lista de jogadores com posição e média:");
for (let i = 0; i < jogadores.length; i++) {
  console.log(jogadores[i].nome + " (" + jogadores[i].posicao + "): " + mediasJogadores[i].toFixed(2));
}

// Desafio 3: Sem usar sort(), organizar jogadores da maior para a menor média
console.log("\nDesafio 3: Jogadores ordenados por média (maior para menor):");
let ordem = [];
for (let i = 0; i < jogadores.length; i++) {
  ordem[i] = i;
}

// Seleção direta: a cada passo, encontra o maior valor restante entre os
// índices ainda não posicionados e o troca para a posição correta.
for (let i = 0; i < ordem.length - 1; i++) {
  let indiceMaior = i;
  for (let j = i + 1; j < ordem.length; j++) {
    if (mediasJogadores[ordem[j]] > mediasJogadores[ordem[indiceMaior]]) {
      indiceMaior = j;
    }
  }
  let temp = ordem[i];
  ordem[i] = ordem[indiceMaior];
  ordem[indiceMaior] = temp;
}

for (let i = 0; i < ordem.length; i++) {
  let indice = ordem[i];
  console.log(jogadores[indice].nome + ":", mediasJogadores[indice].toFixed(2));
}
