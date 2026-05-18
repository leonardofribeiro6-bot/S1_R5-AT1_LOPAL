let opcao;
while (opcao !== 3) {
    
    opcao = Number(prompt("Escolha uma das seguintes opções: " + "\n" + "1: inserir produtos" + "\n" + "2: listar produtos" + "\n" + "3: encerrar serviço"))

switch (opcao) {
    case 1:
        alert("Você não tem acesso à aba de inserir produtos pois não possui acesso de administrador.")
        break;
    case 2:
        alert("Produtos esgotados.")
        break;
    case 3:
        alert("Você encerrou o uso do sistema.")
        break;
}}

// "!==" significa desigualdade, comparando valor e tipos