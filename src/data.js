// ============================================================
//  Todo o conteúdo do site fica aqui. Edite à vontade.
// ============================================================

export const profile = {
  firstName: 'Yugo',
  lastName: '',
  initials: 'SN',
  role: 'Portfólio pessoal',
  heroKicker: 'Minha versão',
  // As palavras alternam no título grande do hero
  heroWords: ['DESIGN', 'CÓDIGO', 'IDEIAS'],
  heroText:
    'Aqui eu mostro as coisas que eu faço, como eu penso e o que estou construindo agora.',
  // Imagem do hero (fica em /public). Use um PNG sem fundo, já em tons de vermelho.
  // Deixe null para mostrar o nome no lugar.
  heroImage: '/hero.png',
}

// Estátuas que aparecem ao lado das seções (PNGs sem fundo em /public).
// Troque o arquivo ou use null para tirar a imagem de uma seção.
// variant: 'stain' = mancha de fundo cobrindo a lateral esquerda do card.
export const figures = {
  sobre: null,
  projetos: { src: '/rostos.png', alt: 'Escultura de rostos fragmentados' },
  contato: { src: '/mancha.png', variant: 'stain' },
}

// Artes de linhas no espaço vazio ao lado de cada card (ficam atrás dos cards).
//   rotate: inclinação em graus     shift: desce/sobe (0.5 = meia seção para baixo)
//   size:   escala do tamanho        align: 'edge' = encostada na borda da tela
//   fade:   'top' | 'bottom' = some suavemente na ponta cortada
export const decor = {
  sobre: [{ src: '/linhas.png', rotate: 12 }],
  // do 2 para o 3: as pontas nascem atrás do card 2 e terminam atrás do card 3.
  //   tipA/tipB = posição das pontas na imagem (fração da largura/altura)
  //   inA/inB   = quanto cada ponta entra no card (x em px a partir da borda, y em fração da altura)
  faco: [
    {
      src: '/linhas-4-inclinada.png',
      bridge: {
        from: 'faco',
        to: 'projetos',
        tipA: [0.9, 0.045],
        tipB: [0, 0.69],
        inA: { x: 135, y: 0.4 },
        inB: { y: 0.07 },
      },
    },
  ],
  // do 3 para o 4: as duas pontas saem pela borda direita da página
  projetos: [{ src: '/ondas-1-girada.png', align: 'edge', size: 0.6, shift: 0.5 }],
  // do 4 para o rodapé
  contato: [{ src: '/ondas-2.png', align: 'edge', size: 0.95, shift: 0.55, fade: 'bottom' }],
}

export const about = {
  title: 'Sobre mim',
  tabs: ['Quem sou', 'Começo', 'Hoje', 'Próximos passos'],
  paragraphs: [
    'Escreva aqui uma apresentação curta: quem você é, de onde vem e o que te move. Duas ou três frases bastam para o visitante entender quem está por trás do trabalho.',
    'No segundo parágrafo, conte como começou e o que você faz hoje. Depois a gente detalha cada área na seção seguinte.',
  ],
}

// Seção "O que eu faço" — troque pelos seus itens quando decidir
export const services = [
  {
    icon: 'browser',
    tag: 'Desenvolvimento',
    title: 'Aplicação Web',
    text: 'De landing pages e sites pessoais a lojas virtuais e sistemas completos. Código rápido, responsivo e pronto para crescer, com integração de IA quando ela realmente ajuda o seu negócio.',
  },
  {
    icon: 'toggles',
    tag: 'Interfaces',
    title: 'UI/UX Design',
    text: 'Interfaces claras e agradáveis, pensadas a partir de quem vai usar. Organizo o conteúdo, desenho telas e fluxos e testo a usabilidade para que cada clique faça sentido.',
  },
  {
    icon: 'image',
    tag: 'Identidade visual',
    title: 'Design gráfico',
    text: 'Logos, paletas, tipografia e peças gráficas que dão personalidade à marca. Uma identidade visual coerente, que fica na memória e funciona da tela ao impresso.',
  },
]

export const projects = [
  { tag: 'Site', title: 'Record of Blasphemies', year: '2026', href: 'https://record-of-blasphemies.vercel.app/' },
  { tag: 'Projeto', title: 'Projeto dois', year: '2026' },
  { tag: 'Projeto', title: 'Projeto três', year: '2025' },
  { tag: 'Projeto', title: 'Projeto quatro', year: '2025' },
]

export const contact = {
  title: 'Contato',
  text: 'Tem um projeto em mente ou só quer conversar? Me manda uma mensagem.',
  email: 'yugoynn@proton.me',
  links: [
    { label: 'GitHub', href: 'https://github.com/yugoynn' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/yugoynn' },
    { label: 'Instagram', href: 'https://www.instagram.com/yugoynn' },
  ],
}

export const nav = [
  { id: 'sobre', label: 'Sobre' },
  { id: 'faco', label: 'O que faço' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'contato', label: 'Contato' },
]
