// Exercício 8 (Desafio): Matriz 5x5 onde cada posição vale matriz[i][j] = i + j

let matriz = [];

for (let i = 0; i < 5; i++) {
  matriz[i] = [];
  for (let j = 0; j < 5; j++) {
    matriz[i][j] = i + j;
  }
}

console.log("Matriz 5x5 (matriz[i][j] = i + j):");
for (let i = 0; i < matriz.length; i++) {
  let linha = "";
  for (let j = 0; j < matriz[i].length; j++) {
    linha = linha + matriz[i][j] + "  ";
  }
  console.log(linha);
}
