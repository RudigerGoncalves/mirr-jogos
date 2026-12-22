// Base de exemplo (pode virar /data/acervo.json depois)
const ACERVO = [
  // {
  //   id: "vaso-ceramica",
  //   titulo: "Vaso Cerâmico Inciso",
  //   ano: "Século XII–XIV",
  //   origem: "Médio Rio Branco",
  //   material: "Argila queimada e pigmento mineral",
  //   categoria: "Arqueologia",
  //   curiosidade: "As incisões geométricas próximas ao gargalo ajudavam a distribuir o calor de forma uniforme durante o cozimento.",
  //   svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
  //     <defs>
  //       <linearGradient id="bg1" x1="0" y1="0" x2="1" y2="1">
  //         <stop offset="0%" stop-color="#293b39"/><stop offset="100%" stop-color="#172120"/>
  //       </linearGradient>
  //       <linearGradient id="clay" x1="0" y1="0" x2="1" y2="0">
  //         <stop offset="0%" stop-color="#b86b43"/><stop offset="50%" stop-color="#df9767"/><stop offset="100%" stop-color="#8c492a"/>
  //       </linearGradient>
  //     </defs>
  //     <rect width="800" height="600" fill="url(#bg1)"/>
  //     <ellipse cx="400" cy="520" rx="190" ry="26" fill="rgba(0,0,0,0.35)"/>
  //     <path d="M320 120 Q400 100 480 120 L465 185 Q565 260 540 410 Q520 505 400 515 Q280 505 260 410 Q235 260 335 185 Z" fill="url(#clay)"/>
  //     <path d="M312 182 Q400 205 488 182" fill="none" stroke="#f3d5b5" stroke-width="8" opacity="0.7"/>
  //     <path d="M275 310 L525 310 M282 340 L518 340 M295 370 L505 370" stroke="#4a2515" stroke-width="5" stroke-dasharray="18 12" opacity="0.75"/>
  //     <text x="40" y="560" fill="#e6dfd1" font-family="Georgia, serif" font-size="22" opacity="0.85">Ficha #014 — Reserva Técnica</text>
  //   </svg>`
  // },
  // {
  //   id: "bussola-naval",
  //   titulo: "Bússola de Campanha em Latão",
  //   ano: "Início do séc. XX",
  //   origem: "Coleção de Navegação Fluvial",
  //   material: "Latão, vidro bisotado e esmalte",
  //   categoria: "Ciência e Técnica",
  //   curiosidade: "O amortecimento interno em líquido evitava que a agulha oscilasse excessivamente em embarcações pequenas.",
  //   svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
  //     <rect width="800" height="600" fill="#1e272e"/>
  //     <circle cx="400" cy="300" r="215" fill="#c9a24d" stroke="#8a6823" stroke-width="10"/>
  //     <circle cx="400" cy="300" r="182" fill="#f7f3e8" stroke="#3b352c" stroke-width="6"/>
  //     <polygon points="400,145 432,300 400,275 368,300" fill="#b83227"/>
  //     <polygon points="400,455 432,300 400,325 368,300" fill="#2c3e50"/>
  //     <circle cx="400" cy="300" r="16" fill="#8a6823"/>
  //     <text x="388" y="135" fill="#2c3e50" font-family="Georgia, serif" font-weight="bold" font-size="30">N</text>
  //   </svg>`
  // },
  {
    id: "logo-mirr",
    titulo: "Logo Museu Integrado de Roraima",
    ano: "1984",
    origem: "Não se aplica",
    material: "Não se aplica",
    categoria: "Não se aplica",
    curiosidade: "A logo do Museu Integrado de Roraima foi inspirada no sapo da amazônia Muiraquitã.",
    src: "imagens/acervo/mirr.jpeg"
  },

  {
    id: "identidade",
    titulo: "Identidade",
    ano: "Início do séc. XX",
    origem: "Coleção de Documentos e Identificação",
    material: "Papel, tinta e carimbo",
    categoria: "Documentos Históricos",
    curiosidade: "Documento utilizado para verificar a identidade de indivíduos em contextos históricos.",
    src: "imagens/acervo/identidade.jpg"
  },

  {
    id: "diploma-antigo",
    titulo: "Diploma Antigo",
    ano: "Início do séc. XX",
    origem: "Coleção de Documentos e Identificação",
    material: "Papel, tinta e carimbo",
    categoria: "Documentos Históricos",
    curiosidade: "Diploma emitido por instituições de ensino superior no início do século XX.",
    src: "imagens/acervo/diploma.jpg"
  },

  {
    id: "tamandua-mirim",
    titulo: "Tamanduá-Mirim",
    ano: "",
    origem: "Coleção Científica",
    material: "Pele e ossos",
    categoria: "Zoologia",
    curiosidade: "Você acabou de concluir o quebra-cabeça do Tamanduá-Mirim!\nEle é um mamífero xenartro da família Myrmecophagidae, encontrado em todo o Brasil e grande parte da América do Sul. ⁠Tem a pelagem amarelada a parda com manchas pretas que parecem um 'colete'; tem cauda preênsil e língua de até 40 cm.\nCome formigas, cupins e abelhas, usando garras longas para abrir cupinzeiros — inclusive os arbóreos.\n\n(Fontes:https://oncafari.org/especie_fauna/tamandua-mirim/,https://www.inaturalist.org/pt/taxa/47104-Tamandua-tetradactyla,https://pt.wikipedia.org/wiki/Tamandu%C3%A1-mirim,https://projetofritzmuller.ufsc.br/tamandua-mirim/)",
    src: "imagens/acervo/tamandua_mirim_des.jpeg"
  }
];
