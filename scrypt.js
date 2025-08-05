const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "Pergunta 1: Porque o Adrian é cachorrinho das meninas?",
        alternativas: [
            "Alternativa A) Por que ele é Petista ",
            "Alternativa B) porque ele gosta de ser gado"
        ]
    },
    {
        enunciado: "Pergunta 2: Porque a NVIDIA lança placa de video nova todo ano?",
        alternativas: [
            "Alternativa A) Porque querem apenas vender placas mais potente e não tão nem ai pra nada",
            "Alternativa B)  Ela lança novas placas de vídeo anualmente como parte de sua estratégia para manter a competitividade no mercado e atender à demanda por desempenho gráfico aprimorado em jogos e aplicações de inteligência artificial."
        ]
    },
    {
        enunciado: "Pergunta 3: qual o jogo que mais vendeu em eu lançamento",
        alternativas: [
            "Alternativa A) Grand Theft Auto V",
            "Alternativa B) Wii Sports"
        ]
    },
    {
        enunciado: "Pergunta 4: Qual é o jogo de ação mais popular atualmente",
        alternativas: [
            "Alternativa A) Call of Duty",
            "Alternativa B) Battlefield 6"
        ]
    },
    {
        enunciado: "Pergunta 5: Qual é o objetivo principal do jogo Minecraft?",
        alternativas: [
            "Alternativa A) Construir estruturas e sobreviver",
            "Alternativa B) Derrotar o Ender Dragon"
        ]
    },
];
let atual = 0;
let perguntaAtual;

function mostraPergunta(){
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
}

mostraPergunta();
