

function fecharModal(modal) {
    modal.style.display= "none";
}

function abrirModal(modal) {
    modal.style.display= "block";
}

// Valores iniciais das velocidades
const velocidadeInicial = [2, 2.5, 3.2, 5, 3.3, 2.3];

function dificil() {
    velocidadeCarros = velocidadeInicial.map(v => v * 3);
    fecharModal(document.getElementById('modalDificuldade'));
};

function medio() {
    velocidadeCarros = velocidadeInicial.map(v => v * 2);
    fecharModal(document.getElementById('modalDificuldade'));
};

function facil() {
    velocidadeCarros = velocidadeInicial.map(v => v * 1);
    fecharModal(document.getElementById('modalDificuldade'));
};

// Abrir modal inicial assim que a página carregar
window.onload = function() {
    abrirModal(document.getElementById('modalInicialContainer'));
};