// Exercício 7: Soma de duas matrizes de mesma dimensão
// soma[i][j] = a[i][j] + b[i][j]

let a = [
  [1, 2, 3],
  [4, 5, 6]
];

let b = [
  [10, 20, 30],
  [40, 50, 60]
];

let soma = [];

for (let i = 0; i < a.length; i++) {
  soma[i] = [];
  for (let j = 0; j < a[i].length; j++) {
    soma[i][j] = a[i][j] + b[i][j];
  }
}

console.log("Resultado da soma, uma linha por vez:");
for (let i = 0; i < soma.length; i++) {
  let linha = "";
  for (let j = 0; j < soma[i].length; j++) {
    linha = linha + soma[i][j] + "  ";
  }
  console.log(linha);
}
