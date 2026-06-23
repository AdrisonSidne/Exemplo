// Solicita um número ao usuário
let numero = prompt("Digite um número para ver a tabuada:");

// Converte para número
numero = Number(numero);

// Exibe a tabuada de 1 a 10
for (let i = 1; i <= 10; i++) {
    console.log(`${numero} x ${i} = ${numero * i}`);
}