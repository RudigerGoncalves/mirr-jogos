// Acervo da roleta: cada imagem (quadrada) é dividida em 3 faixas horizontais.
// Para adicionar um animal, coloque a imagem em imagens/acervo/ e inclua uma linha aqui.
const ANIMAIS = [
  { id: "cachorro", nome: "Cão",    src: "imagens/acervo/cachorro.avif",
    cientifico: "Canis lupus familiaris", classe: "Mamífero", alimentacao: "Onívoro", habitat: "Perto das pessoas",
    curiosidade: "O olfato do cão é muitas vezes mais apurado que o nosso. Por isso ele ajuda em buscas e resgates." },
  { id: "gato",     nome: "Gato",   src: "imagens/acervo/gato.avif",
    cientifico: "Felis catus", classe: "Mamífero", alimentacao: "Carnívoro", habitat: "Perto das pessoas",
    curiosidade: "Os bigodes do gato ajudam a perceber o espaço ao redor, até no escuro." },
  { id: "coelho",   nome: "Coelho", src: "imagens/acervo/coelho.avif",
    cientifico: "Oryctolagus cuniculus", classe: "Mamífero", alimentacao: "Herbívoro", habitat: "Campos e tocas",
    curiosidade: "Os dentes da frente do coelho crescem a vida toda. Roer ajuda a gastá-los." }
];

// Posição vertical de cada faixa (topo, meio, base) com background-size: 100% 300%
const POSICOES_FAIXA = ["0%", "50%", "100%"];

// Intervalo (ms) entre as trocas de imagem de cada faixa [1ª, 2ª, 3ª].
// Quanto MAIOR o número, mais LENTA a faixa.
// 1ª lenta, 2ª mediana, 3ª rápida
const VELOCIDADES_MS = [600, 450, 300];
