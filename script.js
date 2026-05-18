let num;
//repetir prompt se o usuário não digitar um número
do {
    num = Number(prompt("Digite um número para ver a tabuada dele"));
} while (isNaN(num));

let resultadoTabuada = 0;
let resposta = " ";

for (let i = 1; i <= 10; i++) {
    resultadoTabuada = num * i;
    resposta += num + " x " + i + " = " + resultadoTabuada + "\n"
}
alert(resposta)

// barra e N quebra a linha do alert (\n)
// "+=" serve para somar um valor a uma variável existente e guardar o novo resultado nela
