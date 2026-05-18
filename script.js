let num;
let soma = 0;
let media = 0;
let contador = 0;
let i = 0;

do {
    num = Number(prompt("Digite qualquer número de zero à 100"));
    contador = i;
    soma = soma + num;
    i++
} while (num !== 0);

media = soma/contador;
alert("a soma de todos seus números digitados é " + soma + ", a média obtida é igual a " + media.toFixed(2) + ", com um total de " + contador + " números digitados até digitar a zero");

//ponto importante sobre o Do While: executa o comando ao menos uma vez antes de verificar se a condição é verdadeira ou não.