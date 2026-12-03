// function verificarIdade() {
//     try {
//         let idade = document.getElementById("idade").value;

//         if (idade === "" || Number(idade) < 0) {
//             throw new Error("Digite uma idade válida!");
//         }

//         if (Number(idade) < 18) {
//             throw new Error("Você é menor de idade!");
//         }

//         document.getElementById("resultadoIdade").innerText =
//             "Maior de idade!";

//     } catch (erro) {
//         document.getElementById("resultadoIdade").innerText =
//             erro.message;
//     }
// }

// function dividir() {
//     try {
//         let n1 = document.getElementById("numero1").value;
//         let n2 = document.getElementById("numero2").value;

//         if (n1 === "" || n2 === "") {
//             throw new Error("Preencha os dois números!");
//         }

//         if (Number(n2) === 0) {
//             throw new Error("Não é possível dividir por zero!");
//         }

//         let resultado = Number(n1) / Number(n2);

//         document.getElementById("resultadoDivisao").innerText =
//             "Resultado: " + resultado;

//     } catch (erro) {
//         document.getElementById("resultadoDivisao").innerText =
//             erro.message;
//     }
// }

// function login() {
//     try {
//         let usuario = document.getElementById("usuario").value;
//         let senha = document.getElementById("senha").value;

//         if (usuario.trim() === "") {
//             throw new Error("Digite seu usuário!");
//         }

//         if (senha === undefined || senha === "") {
//             throw new Error("Digite sua senha!");
//         }

//         if (senha.length < 6) {
//             throw new Error("A senha deve ter pelo menos 6 caracteres!");
//         }

//         document.getElementById("resultadoLogin").innerText =
//             "Login realizado!";

//     } catch (erro) {
//         document.getElementById("resultadoLogin").innerText =
//             erro.message;

//     } finally {
//         console.log("Verificação de login finalizada.");
//     }
// }

// function sacar() {
//     try {
//         let saldo = document.getElementById("saldo").value;
//         let saque = document.getElementById("saque").value;

//         if (saldo === "" || saque === "") {
//             throw new Error("Preencha todos os campos!");
//         }

//         saldo = Number(saldo);
//         saque = Number(saque);

//         if (saldo < 0 || saque <= 0) {
//             throw new Error("Informe valores positivos!");
//         }

//         if (saque > saldo) {
//             throw new Error("Saldo insuficiente!");
//         }

//         let novoSaldo = saldo - saque;

//         document.getElementById("resultadoSaque").innerText =
//             "Saque realizado! Saldo restante: R$ " +
//             novoSaldo.toFixed(2);

//     } catch (erro) {
//         document.getElementById("resultadoSaque").innerText =
//             erro.message;
//     }
// }

document.getElementById("formCadastro").addEventListener("submit", function(event) {

    event.preventDefault();

    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let senha = document.getElementById("senha").value;

    let mensagem = document.getElementById("mensagem");
    let finalizacao = document.getElementById("finalizacao");

    mensagem.innerText = "";
    finalizacao.innerText = "";

    try {

        // Verificar nome
        if (nome.trim() === "") {
            throw new Error("O nome não pode estar vazio!");
        }

        // Verificar e-mail
        if (!email.includes("@")) {
            throw new Error("O e-mail deve conter @!");
        }

        // Verificar senha
        if (senha.length < 8) {
            throw new Error("A senha precisa ter pelo menos 8 caracteres!");
        }

        mensagem.innerText = "Cadastro realizado com sucesso!";
        mensagem.style.color = "green";

    } catch (erro) {

        mensagem.innerText = erro.message;
        mensagem.style.color = "red";

    } finally {

        finalizacao.innerText = "Cadastro finalizado!";

    }

});