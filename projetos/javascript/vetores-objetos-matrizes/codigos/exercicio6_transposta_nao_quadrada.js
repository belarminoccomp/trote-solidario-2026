// Exercício 6: Transposta de uma matriz não quadrada (2 linhas x 3 colunas)
// transposta[j][i] = matriz[i][j] — uma matriz m x n vira uma matriz n x m

let matriz = [
  [1, 2, 3],
  [4, 5, 6]
];

let linhas = matriz.length;      // 2
let colunas = matriz[0].length;  // 3

let transposta = [];

for (let j = 0; j < colunas; j++) {
  transposta[j] = [];
  for (let i = 0; i < linhas; i++) {
    transposta[j][i] = matriz[i][j];
  }
}

console.log("Matriz original (2x3):");
for (let i = 0; i < linhas; i++) {
  console.log(matriz[i].join("  "));
}

console.log("\nTransposta (3x2):");
for (let i = 0; i < transposta.length; i++) {
  console.log(transposta[i].join("  "));
}
