let listaNumerosSorteados = [];
let limiteNumerico = 10;
let numeroSecreto = gerarNumeroAleatorio();
let tentetiva = 1;

document.getElementById('reiniciar').removeAttribute('disabled');

mensagemInicial();

function verificarChute() {
    let chute = document.querySelector('input').value;
    
    if(chute == numeroSecreto){
        exibirTexto('h1', 'Acertou!!')
        let palavraTentativas = tentetiva > 1? 'tentetivas' : 'tentetiva';
        let mensagemTentativas = `Você descobriu o número secreto com ${tentetiva} ${palavraTentativas}!!`;
        exibirTexto('p', mensagemTentativas);
    }else{
        if(chute > numeroSecreto){
            exibirTexto('p', 'O número secreto é menor.');
        }else{
            exibirTexto('p', 'O número secreto é maior.');
        }
        tentetiva++;
        limparCampo();
    }
}

function mensagemInicial() {
    exibirTexto('h1', 'Jogo do número secreto!');
    exibirTexto('p', 'Escolha um número de 1 a 10.');
}

function limparCampo(){
    let chute = document.querySelector('input');
    chute.value = '';
}

function gerarNumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() * limiteNumerico + 1);
    let quantidadeDeElementosNaLista = listaNumerosSorteados.length;

    if(quantidadeDeElementosNaLista == limiteNumerico){
        listaNumerosSorteados = [];
    }
    if(listaNumerosSorteados.includes(numeroEscolhido)) {
        return gerarNumeroAleatorio();
    } else{
        listaNumerosSorteados.push(numeroEscolhido);
        console.log(listaNumerosSorteados);
        return numeroEscolhido;
    }
}

function exibirTexto(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
}

function reiniciarJogo(){
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentetiva = 1;
    mensagemInicial();
}






//Não é errado, mas dependendo da situação não é eficiente!
//let titulo = document.querySelector('h1');
//titulo.innerHTML = 'Jogo do numero secreto';

//let paragrafo = document.querySelector('p');
//paragrafo.innerHTML = 'Escolha um numero de 1 a 10';
