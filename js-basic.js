//?Exercício 1: O Cupom de Desconto
//?Situação: Um sistema de mercado aplica um desconto se o valor for alto.

//?Tarefa: Analise o código abaixo e responda:
//?O console vai conseguir mostrar o valor do desconto? Por quê?


// --- Versão Errada (Original) ---
/*
if (true) {
    let desconto = 10;
}
console.log(desconto); // Erro: desconto is not defined
*/

// --- Versão Certa ---
let desconto; // 1. Declara fora
if (true) {
    desconto = 10; // 2. Atribui dentro
}
console.log(desconto); // 3. Usa fora (Funciona!)


//!Resposta: Não, o console não vai conseguir mostrar o valor do desconto porque a variável "desconto" foi declarada com "let" dentro do bloco "if", o que significa que ela tem escopo de bloco e não é acessível fora desse bloco. Portanto, ao tentar acessar "desconto" no console.log, ocorrerá um erro de referência.


//?Exercício 2: Escopo de Função vs. Global
//?Situação: Você tem uma variável que armazena o nome da cidade da unidade SENAI.

//?Tarefa:
//?1. Crie uma variável global unidade = "São Paulo".
//?2. Crie uma função chamada alterarUnidade.
//?3. Dentro da função, crie uma nova variável com o mesmo nome (unidade = "SBC") usando let.
//?4. Execute a função e, depois, dê um console.log na variável global.

//?O valor global mudou? Explique o resultado.

let unidade = "São Paulo";

function alterarUnidade() {
    let unidade = "SBC";
}

alterarUnidade();
console.log(unidade);

//!Resposta: O valor global não mudou. Isso ocorre porque a variável "unidade" dentro da função "alterarUnidade" é uma nova variável local, criada com "let", que tem escopo apenas dentro da função. A variável global "unidade" permanece inalterada e continua a armazenar o valor "São Paulo". Portanto, ao executar o console.log(unidade), ele exibirá "São Paulo".


//?Exercício 3: O Erro do Sensor de Temperatura
//?Situação: Um sensor industrial lê a temperatura e você precisa criar um alerta.

//?Tarefa: Corrija o código abaixo para que ele funcione sem erros:

// --- Versão Errada ---
/*
function verificarClima(temp) {
    if (temp > 30) {
        let mensagem = "Alerta: Temperatura Alta!";
    } else {
        let mensagem = "Temperatura Normal.";
    }
    console.log(mensagem); // Erro: mensagem is not defined
}
verificarClima(32);
*/

//!Resposta: O erro ocorre porque a variável "mensagem" foi declarada com "let" dentro dos blocos "if" e "else", o que significa que ela tem escopo de bloco e não é acessível fora desses blocos. Para corrigir o código, podemos declarar a variável "mensagem" antes do bloco "if" para que ela seja acessível em todo o escopo da função. Aqui está a correção:

// --- Versão Certa ---
function verificarClima(temp) {
    let mensagem; // Declarar a variável antes do bloco if
    if (temp > 30) {
        mensagem = "Alerta: Temperatura Alta!";
    } else {
        mensagem = "Temperatura Normal.";
    }
    console.log(mensagem); // Agora funciona!
}

verificarClima(32);

//?Exercício 4: Vazamento de Memória
//?Situação: Um programador iniciante esqueceu de declarar uma variável dentro de um loop.

//?Tarefa: No código abaixo, a variável i "vaza" para fora do loop?
//?Como você alteraria o código para garantir que o contador i só exista dentro do laço for?

//?Tarefa: No código abaixo, a variável i "vaza" para fora do loop?
//?Como você alteraria o código para garantir que o contador i só exista dentro do laço for?


// --- Versão com Vazamento (var) ---
for (var i = 0; i < 5; i++) {
    // processando...
}
console.log("O valor final de i é: " + i);

//!Resposta: Sim, a variável "i" vaza para fora do loop porque foi declarada com "var", que tem escopo de função. Para garantir que o contador "i" só exista dentro do laço for, podemos usar "let" em vez de "var". Aqui está a alteração:

// --- Versão Segura (let) ---
for (let i = 0; i < 5; i++) {
    // processando...
}

//! Agora, se tentarmos acessar "i" fora do loop, ocorrerá um erro de referência, pois "i" não estará definido fora do escopo do loop.

//?Exercício 5: O Desafio do Hoisting
//?Situação: Em uma entrevista técnica, pediram para você prever o comportamento deste código:

//?Tarefa: Sem rodar no navegador primeiro, escreva o que aparecerá no console em cada linha e o porquê.


// --- Comportamento Hoisting (var) ---
console.log(setor);
var setor = "Manutenção";

// --- Comportamento TDZ (let) - ERRO ---
/*
console.log(maquina); // ReferenceError aqui!
let maquina = "Torno CNC";
*/

// --- Versão Certa (let) ---
let maquina = "Torno CNC";
console.log(maquina); // Funciona


//*Dica SENAI: No trabalho real, o Hoisting com var causa bugs difíceis de encontrar. O que acontece com o let nesse caso?

//!Resposta: No primeiro console.log(setor), o valor exibido será "undefined" porque a declaração da variável "setor" é "içada" (hoisted) para o topo do escopo, mas a atribuição do valor "Manutenção" ainda não ocorreu. Portanto, "setor" existe, mas seu valor é "undefined" no momento do console.log.

//!No segundo console.log(maquina), ocorrerá um erro de referência (ReferenceError) porque a variável "maquina" foi declarada com "let", que não é "içada" da mesma forma que "var". A variável "maquina" não existe no momento do console.log, resultando em um erro. 

