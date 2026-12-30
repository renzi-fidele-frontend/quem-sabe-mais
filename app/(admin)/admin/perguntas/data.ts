const perguntas = [
  {
    enunciado: "O último rei de Gaza foi apanhado pelos portugueses, metido num barco e nunca mais voltou vivo para casa. Em que ilhas é que o cota passou os últimos anos?",
    alternativas: [
      { id: "a", texto: "Cabo Verde" },
      { id: "b", texto: "Madeira" },
      { id: "c", texto: "Açores" },
      { id: "d", texto: "São Tomé e Príncipe" }
    ],
    respostaCorreta: "c",
    categoria: "cultura_mocambicana",
    dificuldade: "dificil"
  },
  {
    enunciado: "Antes de ser o pintor mais famoso da terra, o puto de Matalana fazia uns biscates num clube de ténis em Lourenço Marques. Qual era o job dele?",
    alternativas: [
      { id: "a", texto: "Apanhar as bolas" },
      { id: "b", texto: "Pintar as linhas do campo" },
      { id: "c", texto: "Cortar a relva" },
      { id: "d", texto: "Vender refrescos na bancada" }
    ],
    respostaCorreta: "a",
    categoria: "cultura_mocambicana",
    dificuldade: "dificil"
  },
  {
    enunciado: "Em Gaza o calor aperta e tudo seca, mas há uma lagoa teimosa que nunca fica sem água. Que banda foi lá buscar o nome, mano?",
    alternativas: [
      { id: "a", texto: "Kapa Dêch" },
      { id: "b", texto: "Mabulu" },
      { id: "c", texto: "Timbila Muzimba" },
      { id: "d", texto: "Ghorwane" }
    ],
    respostaCorreta: "d",
    categoria: "cultura_mocambicana",
    dificuldade: "dificil"
  },
  {
    enunciado: "Estás em Nampula com maningue fome e a mamã serve-te caracata. A xima tu já conheces, é de milho. E essa papa aí, é feita com farinha de quê?",
    alternativas: [
      { id: "a", texto: "Mapira" },
      { id: "b", texto: "Mandioca" },
      { id: "c", texto: "Arroz" },
      { id: "d", texto: "Amendoim" }
    ],
    respostaCorreta: "b",
    categoria: "cultura_mocambicana",
    dificuldade: "dificil"
  },
  {
    enunciado: "Bazas na praia de Vilankulo, entras mato dentro para oeste e dás com muros de pedra sem cimento nenhum, parentes do Grande Zimbabwe. Onde é que foste parar, wena?",
    alternativas: [
      { id: "a", texto: "Niamara" },
      { id: "b", texto: "Manyikeni" },
      { id: "c", texto: "Chibuene" },
      { id: "d", texto: "Songo" }
    ],
    respostaCorreta: "b",
    categoria: "cultura_mocambicana",
    dificuldade: "dificil"
  },
  {
    enunciado: "Num romance do Mia Couto, um velho e um miúdo fazem casa num machimbombo queimado. À noite, o puto lê em voz alta uns cadernos que encontrou ali. Quem é que os escreveu?",
    alternativas: [
      { id: "a", texto: "Tuahir" },
      { id: "b", texto: "Siqueleto" },
      { id: "c", texto: "Taímo" },
      { id: "d", texto: "Kindzu" }
    ],
    respostaCorreta: "d",
    categoria: "cultura_mocambicana",
    dificuldade: "dificil"
  },
  {
    enunciado: "Preguiçoso, bêbado e cheio de esquemas: nos bonecos de depois da Independência, esse wey era o inimigo do povo. 'Xico' já sabes o que é. E o 'nhoca' do nome dele, é que bicho?",
    alternativas: [
      { id: "a", texto: "Cobra" },
      { id: "b", texto: "Hiena" },
      { id: "c", texto: "Rato" },
      { id: "d", texto: "Macaco" }
    ],
    respostaCorreta: "a",
    categoria: "cultura_mocambicana",
    dificuldade: "dificil"
  },
  {
    enunciado: "No Nyau, os mascarados chegam, dançam e bazam sem ninguém dizer quem são. Afinal, quem é que está debaixo da máscara?",
    alternativas: [
      { id: "a", texto: "Mulheres mais velhas da família do chefe" },
      { id: "b", texto: "Rapazes que ainda não foram iniciados" },
      { id: "c", texto: "Homens iniciados de uma sociedade secreta" },
      { id: "d", texto: "Músicos convidados de outras aldeias" }
    ],
    respostaCorreta: "c",
    categoria: "cultura_mocambicana",
    dificuldade: "dificil"
  },
  {
    enunciado: "Em plena guerra, com tropa a escoltar, a malta sobe para o comboio em Nampula com sacos de sal para trocar por açúcar. No filme de Licínio Azevedo, para que país vai essa gente?",
    alternativas: [
      { id: "a", texto: "Tanzânia" },
      { id: "b", texto: "Zâmbia" },
      { id: "c", texto: "Zimbabwe" },
      { id: "d", texto: "Malawi" }
    ],
    respostaCorreta: "d",
    categoria: "cultura_mocambicana",
    dificuldade: "dificil"
  },
  {
    enunciado: "Dizem que a igreja de Santo António da Polana tem forma de flor virada ao contrário, mas a malta de Maputo pôs-lhe uma alcunha de cozinha. Qual é?",
    alternativas: [
      { id: "a", texto: "Espremedor de limão" },
      { id: "b", texto: "Ralador de coco" },
      { id: "c", texto: "Coador de chá" },
      { id: "d", texto: "Pilão" }
    ],
    respostaCorreta: "a",
    categoria: "cultura_mocambicana",
    dificuldade: "dificil"
  },
  // {
  //   enunciado: "Estás teso, sem mola nenhuma no bolso. Mas olha só: a palavra árabe que deu o nome ao nosso metical servia, lá atrás, para quê?",
  //   alternativas: [
  //     { id: "a", texto: "Contar dias de viagem no mar" },
  //     { id: "b", texto: "Medir o comprimento dos panos" },
  //     { id: "c", texto: "Medir o peso, como o do ouro" },
  //     { id: "d", texto: "Contar cabeças de gado" }
  //   ],
  //   respostaCorreta: "c",
  //   categoria: "cultura_mocambicana",
  //   dificuldade: "dificil"
  // },
  {
    enunciado: "O tio voltou do Djone, depois de meses a trabalhar debaixo da terra, e a família toda veio recebê-lo. No sul, que nome se dava a esse homem que regressava das minas?",
    alternativas: [
      { id: "a", texto: "Cipaio" },
      { id: "b", texto: "Magaíza" },
      { id: "c", texto: "Assimilado" },
      { id: "d", texto: "Machambeiro" }
    ],
    respostaCorreta: "b",
    categoria: "cultura_mocambicana",
    dificuldade: "dificil"
  },
  {
    enunciado: "A banda da grande Zena Bacar foi buscar o nome ao macua: Eyuphuro. Se isso te apanha na rua, wena, é melhor correres para casa. O que é?",
    alternativas: [
      { id: "a", texto: "Um furacão" },
      { id: "b", texto: "Um leão" },
      { id: "c", texto: "Uma cheia do rio" },
      { id: "d", texto: "Uma queimada" }
    ],
    respostaCorreta: "a",
    categoria: "cultura_mocambicana",
    dificuldade: "dificil"
  },
  {
    enunciado: "Os cipaios queriam levar mais malta à força para carregar numa guerra que não era deles. No Báruè, o povo disse 'chega!' e pegou em armas. Que título usavam os chefes que puxaram essa revolta?",
    alternativas: [
      { id: "a", texto: "Mataka" },
      { id: "b", texto: "Mwenemutapa" },
      { id: "c", texto: "Hosi" },
      { id: "d", texto: "Makombe" }
    ],
    respostaCorreta: "d",
    categoria: "cultura_mocambicana",
    dificuldade: "dificil"
  },
  {
    enunciado: "Aprendeu em Mueda a fazer potes e panelas, mas depois pôs o barro a ganhar caras e corpos, e as peças dela já correram mundo. Que museu de Maputo deu espaço a esta mestre para trabalhar?",
    alternativas: [
      { id: "a", texto: "Museu da Revolução" },
      { id: "b", texto: "Museu Nacional da Moeda" },
      { id: "c", texto: "Museu de História Natural" },
      { id: "d", texto: "Museu Nacional de Arte" }
    ],
    respostaCorreta: "c",
    categoria: "cultura_mocambicana",
    dificuldade: "dificil"
  },
  {
    enunciado: "Luzes apagadas, malta calada, vai começar a peça no Teatro Avenida. Qual é a companhia da casa, conhecida como a primeira profissional do país?",
    alternativas: [
      { id: "a", texto: "Gungu" },
      { id: "b", texto: "Mutumbela Gogo" },
      { id: "c", texto: "Tchova Xita Duma" },
      { id: "d", texto: "M'Bêu" }
    ],
    respostaCorreta: "b",
    categoria: "cultura_mocambicana",
    dificuldade: "dificil"
  },
  {
    enunciado: "Entre os Yaawo do Niassa, chega a altura em que as raparigas passam pela sua própria escola da tradição. Yá, mas como é que se chama esse rito de iniciação?",
    alternativas: [
      { id: "a", texto: "Lobolo" },
      { id: "b", texto: "Pita-kufa" },
      { id: "c", texto: "Kuhlapsa" },
      { id: "d", texto: "Unyago" }
    ],
    respostaCorreta: "d",
    categoria: "cultura_mocambicana",
    dificuldade: "dificil"
  },
  {
    enunciado: "Não foi o Mia nem a Paulina, wena! Quem escreveu a história de João Xilim, considerada o primeiro romance moçambicano?",
    alternativas: [
      { id: "a", texto: "João Dias" },
      { id: "b", texto: "Ungulani Ba Ka Khosa" },
      { id: "c", texto: "Orlando Mendes" },
      { id: "d", texto: "Rui Knopfli" }
    ],
    respostaCorreta: "c",
    categoria: "cultura_mocambicana",
    dificuldade: "dificil"
  },
  {
    enunciado: "O brada sai da cadeia, quer endireitar a vida e arranja trabalho numa garagem, mas o crime puxa-o outra vez. Que filme nosso é este, o primeiro dos PALOP a entrar na Netflix?",
    alternativas: [
      { id: "a", texto: "Resgate" },
      { id: "b", texto: "Virgem Margarida" },
      { id: "c", texto: "Mabata Bata" },
      { id: "d", texto: "O Jardim do Outro Homem" }
    ],
    respostaCorreta: "a",
    categoria: "cultura_mocambicana",
    dificuldade: "dificil"
  },
  {
    enunciado: "  ",
    alternativas: [
      { id: "a", texto: "Namuli" },
      { id: "b", texto: "Chinhamapere" },
      { id: "c", texto: "Riane" },
      { id: "d", texto: "Binga" }
    ],
    respostaCorreta: "b",
    categoria: "cultura_mocambicana",
    dificuldade: "dificil"
  }
];

const perguntas2 = [
  {
    enunciado: "Depois de 16 anos de guerra, a paz foi assinada em Roma, em 1992. Quem ajudou a sentar o Governo e a Renamo à mesma mesa foi uma comunidade católica de lá. Qual, wena?",
    alternativas: [
      { id: "a", texto: "Opus Dei" },
      { id: "b", texto: "Movimento dos Focolares" },
      { id: "c", texto: "Comunidade de Sant'Egídio" },
      { id: "d", texto: "Comunhão e Libertação" }
    ],
    respostaCorreta: "c",
    categoria: "cultura_mocambicana",
    dificuldade: "dificil"
  },
  {
    enunciado: "Entre Janeiro e Março, quando o canhoeiro carrega de fruta, a malta do sul faz uma bebida sagrada e a primeira dose vai para os antepassados. Como se chama essa bebida?",
    alternativas: [
      { id: "a", texto: "Ukanyi" },
      { id: "b", texto: "Uputsu" },
      { id: "c", texto: "Sura" },
      { id: "d", texto: "Nipa" }
    ],
    respostaCorreta: "a",
    categoria: "cultura_mocambicana",
    dificuldade: "dificil"
  },
  {
    enunciado: "Em Maputo há um prédio do Pancho Guedes com um bicho de cimento a sorrir no canto. Como é que esse prédio ficou conhecido?",
    alternativas: [
      { id: "a", texto: "Prédio Dragão" },
      { id: "b", texto: "Edifício Prometheus" },
      { id: "c", texto: "Casa Avião" },
      { id: "d", texto: "Leão que Ri" }
    ],
    respostaCorreta: "d",
    categoria: "cultura_mocambicana",
    dificuldade: "dificil"
  },
  {
    enunciado: "O autor de 'Ualalapi' assina com um nome tsonga, mas no BI o mano chama-se outra coisa. Qual é o nome de registo dele?",
    alternativas: [
      { id: "a", texto: "Juvenal Bucuane" },
      { id: "b", texto: "Francisco Esaú Cossa" },
      { id: "c", texto: "Aldino Muianga" },
      { id: "d", texto: "Marcelo Panguana" }
    ],
    respostaCorreta: "b",
    categoria: "cultura_mocambicana",
    dificuldade: "dificil"
  },
  {
    enunciado: "Uma basquetebolista de Maputo, com 1,96 m, foi a primeira moçambicana a jogar na WNBA. Que equipa a escolheu no draft de 1999?",
    alternativas: [
      { id: "a", texto: "Los Angeles Sparks" },
      { id: "b", texto: "New York Liberty" },
      { id: "c", texto: "Houston Comets" },
      { id: "d", texto: "Phoenix Mercury" }
    ],
    respostaCorreta: "a",
    categoria: "cultura_mocambicana",
    dificuldade: "dificil"
  },
  {
    enunciado: "Na escultura maconde há um estilo de figuras torcidas, meio gente meio bicho, que mostram espíritos. Como se chama esse estilo, brada?",
    alternativas: [
      { id: "a", texto: "Ujamaa" },
      { id: "b", texto: "Binadamu" },
      { id: "c", texto: "Shetani" },
      { id: "d", texto: "Mapiko" }
    ],
    respostaCorreta: "c",
    categoria: "cultura_mocambicana",
    dificuldade: "dificil"
  },
  {
    enunciado: "Em 1983, a malta da cidade considerada 'improdutiva' foi apanhada e despachada para longe, para trabalhar a terra. Para que província foi a maior parte?",
    alternativas: [
      { id: "a", texto: "Cabo Delgado" },
      { id: "b", texto: "Niassa" },
      { id: "c", texto: "Tete" },
      { id: "d", texto: "Zambézia" }
    ],
    respostaCorreta: "b",
    categoria: "cultura_mocambicana",
    dificuldade: "dificil"
  },
  {
    enunciado: "Na costa de Cabo Delgado fala-se uma língua prima do suaíli, cujo nome quer dizer 'língua da praia'. Qual é?",
    alternativas: [
      { id: "a", texto: "Shimakonde" },
      { id: "b", texto: "Emakhuwa" },
      { id: "c", texto: "Ciyao" },
      { id: "d", texto: "Kimwani" }
    ],
    respostaCorreta: "d",
    categoria: "cultura_mocambicana",
    dificuldade: "dificil"
  },
  {
    enunciado: "Em 1978 apareceu em Maputo um realizador francês famoso, com o plano 'maluco' de pôr câmaras de vídeo nas mãos dos camponeses e pensar a nossa televisão. Quem era?",
    alternativas: [
      { id: "a", texto: "Jean-Luc Godard" },
      { id: "b", texto: "François Truffaut" },
      { id: "c", texto: "Agnès Varda" },
      { id: "d", texto: "Claude Chabrol" }
    ],
    respostaCorreta: "a",
    categoria: "cultura_mocambicana",
    dificuldade: "dificil"
  },
  {
    enunciado: "Antes de casar com o Samora, em 1969, a heroína que lembramos a 7 de Abril tinha outro apelido. Qual era?",
    alternativas: [
      { id: "a", texto: "Simbine" },
      { id: "b", texto: "Mabote" },
      { id: "c", texto: "Muthemba" },
      { id: "d", texto: "Chipande" }
    ],
    respostaCorreta: "c",
    categoria: "cultura_mocambicana",
    dificuldade: "dificil"
  },
  {
    enunciado: "Entre Sena e Mutarara, o comboio atravessa o Zambeze numa ponte que, quando ficou pronta, era a ponte ferroviária mais comprida de África. Que ponte é essa, mano?",
    alternativas: [
      { id: "a", texto: "Ponte Samora Machel" },
      { id: "b", texto: "Ponte Armando Guebuza" },
      { id: "c", texto: "Ponte da Unidade" },
      { id: "d", texto: "Ponte Dona Ana" }
    ],
    respostaCorreta: "d",
    categoria: "cultura_mocambicana",
    dificuldade: "dificil"
  },
  {
    enunciado: "Uma escritora nascida na Ilha de Moçambique estreou-se em 1988 com um livro de contos. Segundo o título, 'ninguém matou' quem?",
    alternativas: [
      { id: "a", texto: "Alima" },
      { id: "b", texto: "Suhura" },
      { id: "c", texto: "Celina" },
      { id: "d", texto: "Mariamo" }
    ],
    respostaCorreta: "b",
    categoria: "cultura_mocambicana",
    dificuldade: "dificil"
  },
  {
    enunciado: "No início de Fevereiro, a malta de Marracuene junta-se para lembrar a batalha de 1895 contra os portugueses. Como se chama essa festa?",
    alternativas: [
      { id: "a", texto: "Xigubo" },
      { id: "b", texto: "Nyau" },
      { id: "c", texto: "Gwaza Muthini" },
      { id: "d", texto: "Ngalanga" }
    ],
    respostaCorreta: "c",
    categoria: "cultura_mocambicana",
    dificuldade: "dificil"
  },
  {
    enunciado: "Ricardo Rangel passou maningue noites a fotografar os bares e as meninas da zona do porto, na série 'Pão Nosso de Cada Noite'. Que rua de Lourenço Marques era essa?",
    alternativas: [
      { id: "a", texto: "Rua Araújo" },
      { id: "b", texto: "Rua Consiglieri Pedroso" },
      { id: "c", texto: "Avenida Pinheiro Chagas" },
      { id: "d", texto: "Avenida da República" }
    ],
    respostaCorreta: "a",
    categoria: "cultura_mocambicana",
    dificuldade: "dificil"
  },
  {
    enunciado: "O avô conta que trabalhou nas plantações de chá de Vila Junqueiro, no tempo colonial. Hoje, essa terra da Zambézia chama-se como?",
    alternativas: [
      { id: "a", texto: "Milange" },
      { id: "b", texto: "Mocuba" },
      { id: "c", texto: "Alto Molócuè" },
      { id: "d", texto: "Gurúè" }
    ],
    respostaCorreta: "d",
    categoria: "cultura_mocambicana",
    dificuldade: "dificil"
  },
  {
    enunciado: "Nascido em Magude, este trompetista da banda da Rádio Moçambique ganhou em 1990 o prémio Découvertes da RFI. Quem é o mano?",
    alternativas: [
      { id: "a", texto: "Wazimbo" },
      { id: "b", texto: "Chico António" },
      { id: "c", texto: "José Mucavele" },
      { id: "d", texto: "Hortêncio Langa" }
    ],
    respostaCorreta: "b",
    categoria: "cultura_mocambicana",
    dificuldade: "dificil"
  },
  {
    enunciado: "A estátua gigante do Samora na Praça da Independência foi desenhada e feita por uma empresa estrangeira. De que país, wena?",
    alternativas: [
      { id: "a", texto: "Coreia do Norte" },
      { id: "b", texto: "China" },
      { id: "c", texto: "Cuba" },
      { id: "d", texto: "Rússia" }
    ],
    respostaCorreta: "a",
    categoria: "cultura_mocambicana",
    dificuldade: "dificil"
  },
  {
    enunciado: "Em Quelimane servem-te mucapata ao lado do caril. Que leva arroz e leite de coco, já sabes. O que mais vai lá dentro?",
    alternativas: [
      { id: "a", texto: "Amendoim" },
      { id: "b", texto: "Mandioca" },
      { id: "c", texto: "Feijão" },
      { id: "d", texto: "Folhas de abóbora" }
    ],
    respostaCorreta: "c",
    categoria: "cultura_mocambicana",
    dificuldade: "dificil"
  },
  {
    enunciado: "Antes de ser dirigente da Frelimo, Marcelino dos Santos publicava poemas nos jornais de Lourenço Marques com um nome de guerra. Qual destes usava?",
    alternativas: [
      { id: "a", texto: "Mutimati Barnabé João" },
      { id: "b", texto: "Kalungano" },
      { id: "c", texto: "Ngwenya" },
      { id: "d", texto: "Kamba Simango" }
    ],
    respostaCorreta: "b",
    categoria: "cultura_mocambicana",
    dificuldade: "dificil"
  },
  {
    enunciado: "O primeiro filme de ficção do Moçambique independente pôs o próprio povo de Mueda a reviver o massacre de 1960. Quem realizou?",
    alternativas: [
      { id: "a", texto: "Licínio Azevedo" },
      { id: "b", texto: "Sol de Carvalho" },
      { id: "c", texto: "José Cardoso" },
      { id: "d", texto: "Ruy Guerra" }
    ],
    respostaCorreta: "d",
    categoria: "cultura_mocambicana",
    dificuldade: "dificil"
  },
  {
    enunciado: "Para os macuas e os lómuès, os primeiros antepassados saíram de um monte sagrado. Que monte é esse?",
    alternativas: [
      { id: "a", texto: "Binga" },
      { id: "b", texto: "Chiperone" },
      { id: "c", texto: "Namuli" },
      { id: "d", texto: "Gorongosa" }
    ],
    respostaCorreta: "c",
    categoria: "cultura_mocambicana",
    dificuldade: "dificil"
  },
  {
    enunciado: "Em 1984, o Samora e o P.W. Botha assinaram um pacto de 'boa vizinhança' na fronteira, mesmo à beira de um rio. Que rio deu nome ao acordo?",
    alternativas: [
      { id: "a", texto: "Nkomati" },
      { id: "b", texto: "Limpopo" },
      { id: "c", texto: "Umbeluzi" },
      { id: "d", texto: "Maputo" }
    ],
    respostaCorreta: "a",
    categoria: "cultura_mocambicana",
    dificuldade: "dificil"
  },
  {
    enunciado: "Pintora nascida em Lourenço Marques e amiga do Craveirinha, bazou nos anos 60 e fez a vida de artista numa capital europeia, onde morreu em 2012. Que cidade?",
    alternativas: [
      { id: "a", texto: "Lisboa" },
      { id: "b", texto: "Roma" },
      { id: "c", texto: "Paris" },
      { id: "d", texto: "Madrid" }
    ],
    respostaCorreta: "b",
    categoria: "cultura_mocambicana",
    dificuldade: "dificil"
  },
  {
    enunciado: "Numa ilha das Quirimbas, os ourives trabalham a prata dentro de uma fortaleza em forma de estrela. Que ilha é, brada?",
    alternativas: [
      { id: "a", texto: "Matemo" },
      { id: "b", texto: "Quirimba" },
      { id: "c", texto: "Medjumbe" },
      { id: "d", texto: "Ibo" }
    ],
    respostaCorreta: "d",
    categoria: "cultura_mocambicana",
    dificuldade: "dificil"
  },
  {
    enunciado: "Quando a família precisa de falar com os antepassados, o mais velho faz uma cerimónia para os chamar. No sul, como se chama esse ritual?",
    alternativas: [
      { id: "a", texto: "Lobolo" },
      { id: "b", texto: "Xitique" },
      { id: "c", texto: "Kuphahla" },
      { id: "d", texto: "Tsoro" }
    ],
    respostaCorreta: "c",
    categoria: "cultura_mocambicana",
    dificuldade: "dificil"
  },
  {
    enunciado: "Dois manos de Lourenço Marques fundaram 'O Africano' em 1908 e, dez anos depois, 'O Brado Africano', jornais feitos por africanos. Qual era o apelido deles?",
    alternativas: [
      { id: "a", texto: "Albasini" },
      { id: "b", texto: "Honwana" },
      { id: "c", texto: "Craveirinha" },
      { id: "d", texto: "Dos Santos" }
    ],
    respostaCorreta: "a",
    categoria: "cultura_mocambicana",
    dificuldade: "dificil"
  },
  {
    enunciado: "Pouco depois da nossa independência, um cantor americano muito famoso lançou uma música chamada 'Mozambique'. Quem é?",
    alternativas: [
      { id: "a", texto: "Stevie Wonder" },
      { id: "b", texto: "Paul Simon" },
      { id: "c", texto: "Bob Marley" },
      { id: "d", texto: "Bob Dylan" }
    ],
    respostaCorreta: "d",
    categoria: "cultura_mocambicana",
    dificuldade: "dificil"
  },
  {
    enunciado: "Desde 1987, a Rádio Moçambique faz todos os anos uma parada da música nacional e premeia as melhores canções. Como se chama?",
    alternativas: [
      { id: "a", texto: "Mozambique Music Awards" },
      { id: "b", texto: "Ngoma Moçambique" },
      { id: "c", texto: "Festival da Marrabenta" },
      { id: "d", texto: "Festival Azgo" }
    ],
    respostaCorreta: "b",
    categoria: "cultura_mocambicana",
    dificuldade: "dificil"
  },
  {
    enunciado: "O autor morreu em 1949 sem ver o livro publicado. Os contos saíram em 1952 e são considerados o arranque da ficção moçambicana. Que livro é?",
    alternativas: [
      { id: "a", texto: "Nós Matámos o Cão Tinhoso" },
      { id: "b", texto: "Portagem" },
      { id: "c", texto: "Godido e Outros Contos" },
      { id: "d", texto: "Vozes Anoitecidas" }
    ],
    respostaCorreta: "c",
    categoria: "cultura_mocambicana",
    dificuldade: "dificil"
  },
  {
    enunciado: "Abriu em 1955 como o hotel mais chique da região, fechou poucos anos depois e hoje é casa de milhares de pessoas. Em que cidade fica, wena?",
    alternativas: [
      { id: "a", texto: "Beira" },
      { id: "b", texto: "Quelimane" },
      { id: "c", texto: "Inhambane" },
      { id: "d", texto: "Nampula" }
    ],
    respostaCorreta: "a",
    categoria: "cultura_mocambicana",
    dificuldade: "dificil"
  }
];