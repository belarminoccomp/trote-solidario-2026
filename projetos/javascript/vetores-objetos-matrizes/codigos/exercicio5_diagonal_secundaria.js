// Exercício 5: Soma dos elementos da diagonal secundária
// A diagonal secundária é formada pelos elementos matriz[i][n - 1 - i]

let matriz = [
  [4, 9, 2],
  [3, 5, 7],
  [8, 1, 6]
];

let n = matriz.length;
let somaDiagonalSecundaria = 0;

for (let i = 0; i < n; i++) {
  somaDiagonalSecundaria += matriz[i][n - 1 - i];
}

console.log("Matriz:");
for (let i = 0; i < n; i++) {
  let linha = "";
  for (let j = 0; j < matriz[i].length; j++) {
    linha = linha + matriz[i][j] + "  ";
  }
  console.log(linha);
}

console.log("Soma da diagonal secundária:", somaDiagonalSecundaria);
