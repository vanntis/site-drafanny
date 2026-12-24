/**
 * TODO O TEXTO DO SITE fica aqui. Para mudar um texto, mude neste arquivo.
 * Antes de publicar, rode `npm run checar-textos`: ele confere as regras de
 * publicidade da OAB (sem promessa de resultado, sem preços, sem comparações).
 *
 * IMAGENS: coloque os arquivos em public/imagens/ com estes nomes e elas
 * aparecem sozinhas (.webp, .jpg ou .png; a .webp, mais leve, tem preferência):
 *   - fanny      → foto profissional da Dra. Fanny (retrato vertical)
 *   - logo-marca → o "FO" com a balança do logo dela (cabeçalho e rodapé)
 *   - sobre      → foto para a página "A Advogada" (opcional)
 */

export const ESCRITORIO = {
  nome: "Fanny Oliveira",
  nomeCompleto: "Dra. Fanny Nunes de Oliveira Jordão",
  especialidade: "Advogada Criminalista",
  /** Escrito junto do logo, no topo e no rodapé (pedido da Dra. Fanny). */
  legendaLogo: "Advogada Criminal",
  oab: "OAB/DF 88.490",
  /** Onde ela atende. Aparece no Início e nos títulos do Google. */
  regiao: "DF e Entorno",
  /** Só números, com DDD. Deixe vazio para esconder os botões. */
  whatsapp: "61985554267",
  whatsappExibicao: "(61) 98555-4267",
  email: "fannynunes3@gmail.com",
  endereco: "Escritório no Guará/DF",
  horario: "Plantão criminal 24 horas",
  /** Para o Google: bairro/cidade e estado (endereço completo opcional abaixo). */
  bairro: "Guará",
  uf: "DF",
  /** Rua e número, se quiser mostrar no site e no Google. Vazio = só "Guará/DF". */
  enderecoCompleto: "",
};

/** Redes sociais: preencha o endereço completo para o ícone aparecer. */
export const REDES = {
  instagram: "https://www.instagram.com/fannyoliveiraadv/",
  facebook: "",
  youtube: "",
  linkedin: "",
};

/** "@usuario" do Instagram, tirado do endereço acima. */
export const ARROBA_INSTAGRAM = REDES.instagram ? `@${REDES.instagram.split("/").filter(Boolean).pop()}` : "";

export const INICIO = {
  chamada: "Defesa criminal, da delegacia à execução da pena.",
  apresentacao:
    "Atuação em delegacia, audiência de custódia, inquérito, processo e Tribunal do Júri, com acompanhamento próximo e comunicação clara em cada etapa.",
  momento: "Em que momento você está?",
  momentoAjuda: "Escolha a situação mais parecida com a sua. Cada página explica o que acontece e o que vem depois. Nem todo caso passa por todas as fases.",
};

export type Area = {
  titulo: string;
  /** Endereço da página da área: /areas/<slug> */
  slug: string;
  /** Quando costuma acontecer, escrito ao lado do fio do processo. */
  momento: string;
  /** A situação na voz da família. */
  situacao: string;
  /** Lugar no fio: uma fase, um caminho dentro de uma fase ou algo que vale em várias. */
  lugar: "fase" | "varias" | { ramoDe: string };
  /** Atuação principal: aparece maior no fio do processo. */
  destaque?: true;
  /** Título da página no Google, quando o nome da área sozinho confunde. */
  tituloGoogle?: string;
  /** Como o assunto entra na mensagem do WhatsApp, quando o nome da área não encaixa na frase. */
  assunto?: string;
  /** Frase curta da lista de áreas e da abertura da página. */
  texto: string;
  /** Resumo para o Google (até uns 155 caracteres). */
  descricao: string;
  /** Texto explicativo da página da área (parágrafos separados por linha em branco). */
  conteudo: string;
  /** Como a advogada atua nessa fase. */
  atuacao: string[];
};

/**
 * A ordem das fases aqui é a ordem do fio do processo (ver src/lib/fases.ts).
 * Os textos são informativos, sem promessa de resultado (Provimento 205/2021).
 */
export const AREAS: Area[] = [
  {
    titulo: "Delegacia 24h",
    slug: "delegacia-24-horas",
    momento: "Primeiras horas",
    situacao: "Alguém foi preso agora",
    lugar: "fase",
    tituloGoogle: "Advogada na delegacia 24 horas",
    assunto: "uma prisão",
    texto: "Atendimento na delegacia a qualquer hora, em prisão em flagrante e em cumprimento de mandado de prisão.",
    descricao:
      "Atendimento em delegacia 24 horas no DF e Entorno: prisão em flagrante, mandado de prisão, acompanhamento do depoimento e análise da prisão.",
    conteudo: `A prisão em flagrante acontece quando a pessoa é detida no momento do fato ou logo depois dele. Ela é levada à delegacia, onde a autoridade policial ouve os envolvidos e lavra o auto de prisão em flagrante.

No mandado de prisão é diferente: a ordem foi dada antes por um juiz, e a polícia a cumpre. Nesse caso, é preciso saber qual processo deu origem ao mandado e se ele ainda é válido.

Nas duas situações, a Constituição assegura o direito de permanecer calado, de ter a família avisada e de ser assistido por advogado. No flagrante, em até 24 horas a pessoa recebe a nota de culpa e o auto de prisão é enviado ao juiz.

Nas primeiras horas, a orientação técnica faz diferença: o depoimento na delegacia fica registrado no processo e é o ponto de partida da defesa.`,
    atuacao: [
      "Comparecimento à delegacia para conversar reservadamente com a pessoa presa",
      "Acompanhamento do depoimento e orientação sobre o direito ao silêncio",
      "Análise da legalidade do flagrante ou do mandado de prisão",
      "Pedido de fiança, quando a lei permite, e preparação para a audiência de custódia",
    ],
  },
  {
    titulo: "Audiência de Custódia",
    slug: "audiencia-de-custodia",
    momento: "Em regra, até 24 horas",
    situacao: "A pessoa presa vai ser ouvida por um juiz",
    lugar: "fase",
    texto: "Atuação na audiência depois de flagrante ou de mandado de prisão, para verificar a regularidade da prisão e buscar as medidas cabíveis à liberdade.",
    descricao:
      "Audiência de custódia no DF e Entorno, em flagrante ou mandado de prisão: verificação da regularidade da prisão e pedido das medidas cabíveis à liberdade.",
    conteudo: `Toda pessoa presa deve ser apresentada a um juiz, em regra em até 24 horas. Nessa audiência de custódia, o juiz verifica se a prisão foi legal, se houve maus-tratos e se a pessoa precisa continuar presa enquanto o caso é investigado.

A audiência acontece tanto na prisão em flagrante quanto na prisão por mandado. No mandado, o juiz confere se a ordem foi cumprida de forma regular e como a pessoa foi tratada.

No flagrante, ao final, o juiz pode relaxar a prisão ilegal, conceder a liberdade provisória (com ou sem medidas cautelares, como comparecimento periódico ou tornozeleira) ou converter a prisão em preventiva.

A família ajuda muito reunindo documentos que mostrem endereço fixo, trabalho e laços com a comunidade, como comprovante de residência e carteira de trabalho.`,
    atuacao: [
      "Entrevista reservada com a pessoa presa antes da audiência",
      "Análise do auto de prisão ou do mandado e das circunstâncias do caso",
      "Pedido de relaxamento da prisão ou de liberdade provisória",
      "Orientação à família sobre documentos e próximos passos",
    ],
  },
  {
    titulo: "Inquérito Policial",
    slug: "inquerito-policial",
    momento: "Investigação",
    situacao: "Recebi uma intimação para depor",
    lugar: "fase",
    texto: "Acompanhamento da investigação, acesso aos autos, depoimentos e pedidos de diligências.",
    descricao:
      "Inquérito policial no DF e Entorno: acompanhamento da investigação, acesso aos autos, preparação para depoimentos e pedidos de diligências.",
    conteudo: `O inquérito policial é a fase de investigação conduzida pela Polícia Civil. Nela são ouvidas testemunhas, feitas perícias e reunidas as provas que depois vão ao Ministério Público.

Quem recebe uma intimação para depor, como investigado ou testemunha, tem o direito de ir acompanhado de advogado. A lei também assegura ao advogado o acesso às provas já documentadas no inquérito.

Acompanhar essa fase desde o começo permite apresentar documentos, indicar testemunhas e pedir diligências antes de o caso chegar à Justiça.`,
    atuacao: [
      "Acesso aos autos do inquérito e análise das provas já reunidas",
      "Preparação e acompanhamento em depoimentos e interrogatórios",
      "Pedidos de diligências, perícias e oitiva de testemunhas",
      "Atuação contra medidas como busca e apreensão e quebras de sigilo, quando cabível",
    ],
  },
  {
    titulo: "Processos Criminais e Tribunais Superiores",
    slug: "processos-criminais",
    momento: "Na Justiça",
    situacao: "Existe um processo criminal",
    lugar: "fase",
    texto: "Defesa em todas as fases da ação penal, da resposta à acusação aos recursos no STJ e no STF.",
    descricao:
      "Defesa em processos criminais no DF, no Entorno e nos Tribunais Superiores: audiências, recursos ao STJ e ao STF e habeas corpus.",
    conteudo: `O processo criminal começa quando o Ministério Público oferece a denúncia e o juiz a recebe. A pessoa acusada é citada e tem 10 dias para apresentar a resposta à acusação, que é a primeira manifestação da defesa no processo.

Depois vêm as audiências, com testemunhas e o interrogatório, as alegações finais e a sentença. Da sentença cabe recurso ao Tribunal de Justiça.

Em alguns casos, o processo chega aos Tribunais Superiores: o Superior Tribunal de Justiça (STJ), quando se discute a aplicação da lei federal, e o Supremo Tribunal Federal (STF), quando a questão é da Constituição. Em regra, eles não reexaminam as provas.

Em vários casos a lei prevê alternativas ao processo, como o acordo de não persecução penal, a transação penal e a suspensão condicional do processo. A defesa avalia se alguma delas se aplica.`,
    atuacao: [
      "Resposta à acusação e análise completa das provas",
      "Atuação nas audiências e no interrogatório",
      "Avaliação de acordos e benefícios previstos em lei",
      "Recursos e habeas corpus no Tribunal de Justiça, no STJ e no STF",
    ],
  },
  {
    titulo: "Tribunal do Júri",
    slug: "tribunal-do-juri",
    momento: "Na Justiça",
    situacao: "O caso pode ir a júri popular",
    lugar: { ramoDe: "processos-criminais" },
    texto: "Atuação em crimes dolosos contra a vida, da instrução à sessão de julgamento em plenário.",
    descricao:
      "Tribunal do Júri no DF e Entorno: defesa em crimes dolosos contra a vida, da primeira fase à sessão de julgamento em plenário.",
    conteudo: `O Tribunal do Júri julga os crimes dolosos contra a vida, como o homicídio e o feminicídio. Nele, quem decide se a pessoa é culpada não é o juiz, mas sete jurados sorteados entre cidadãos da comunidade.

O processo tem duas fases. Na primeira, o juiz ouve as provas e decide se o caso vai ou não a julgamento pelo júri. Na segunda, acontece a sessão em plenário, com debates entre acusação e defesa diante dos jurados.

Por isso a preparação é longa e cuidadosa: estudo das provas, das testemunhas e da forma de apresentar a defesa a pessoas que não são da área jurídica.`,
    atuacao: [
      "Defesa na primeira fase, até a decisão de pronúncia",
      "Recursos contra a pronúncia, quando cabíveis",
      "Preparação para o plenário e estudo das provas",
      "Atuação nos debates da sessão de julgamento",
    ],
  },
  {
    titulo: "Medidas Cautelares",
    slug: "medidas-cautelares",
    momento: "Em mais de uma fase",
    situacao: "O juiz determinou tornozeleira ou medida protetiva",
    lugar: "varias",
    texto: "Tornozeleira eletrônica, medida protetiva e defesa em caso de quebra de medidas cautelares.",
    descricao:
      "Medidas cautelares no DF e Entorno: tornozeleira eletrônica, medida protetiva, ajuste das condições e defesa em caso de alegada quebra das medidas.",
    conteudo: `Medidas cautelares são condições que o juiz pode fixar no lugar da prisão, como comparecer em juízo, não sair da cidade, ficar em casa à noite ou usar tornozeleira.

Tornozeleira: a monitoração eletrônica pode ser fixada como medida cautelar ou durante o cumprimento da pena. Junto com ela, o juiz define horários, áreas permitidas e cuidados com o equipamento. Quando a rotina muda, como um novo trabalho, estudo ou tratamento de saúde, é possível pedir o ajuste das condições ou a retirada do equipamento.

Medida protetiva: prevista na Lei Maria da Penha, pode determinar o afastamento do lar e proibir contato ou aproximação. Descumprir uma medida protetiva é crime, mesmo que o contato tenha sido combinado entre as partes.

Quebra de medidas cautelares: quando há notícia de descumprimento, o juiz pode trocar a medida, somar outra ou, em último caso, decretar a prisão preventiva. Por isso é importante explicar o que aconteceu o quanto antes, inclusive em situações sem intenção, como a bateria que acabou.`,
    atuacao: [
      "Pedido de medidas cautelares no lugar da prisão, quando cabível",
      "Pedidos de ajuste ou retirada da tornozeleira por trabalho, estudo ou saúde",
      "Atuação em processos de medida protetiva e orientação sobre as condições fixadas",
      "Defesa em casos de alegada quebra de medidas cautelares",
    ],
  },
  {
    titulo: "Acolhimento da Família",
    slug: "acolhimento-da-familia",
    momento: "Em mais de uma fase",
    situacao: "Minha família precisa de orientação",
    lugar: "varias",
    tituloGoogle: "Auxílio-reclusão e acolhimento da família do preso",
    assunto: "a família de uma pessoa presa",
    texto: "Orientação à família da pessoa presa e pedido de auxílio-reclusão.",
    descricao:
      "Acolhimento da família da pessoa presa no DF e Entorno: orientação sobre os próximos passos e pedido de auxílio-reclusão ao INSS.",
    conteudo: `A prisão de uma pessoa muda a vida da família inteira. Surgem dúvidas sobre onde ela está, como visitar, quais documentos reunir e como ficam as contas da casa.

O auxílio-reclusão é um benefício do INSS pago aos dependentes, como filhos, cônjuge ou companheiro, e não à pessoa presa. Em regra, ela precisa estar em regime fechado, ser segurada do INSS, ter o tempo mínimo de contribuição e ser de baixa renda na data da prisão.

A lei prevê exceções, e nem toda família tem direito. Por isso cada caso precisa ser analisado, com os documentos da prisão, do trabalho e dos dependentes.`,
    atuacao: [
      "Explicação à família sobre a situação da pessoa presa e os próximos passos",
      "Orientação sobre visitas e documentos",
      "Análise dos requisitos do auxílio-reclusão",
      "Pedido do benefício ao INSS e recurso em caso de negativa",
    ],
  },
  {
    titulo: "Execução Penal",
    slug: "execucao-penal",
    momento: "Cumprimento de pena",
    situacao: "Alguém está cumprindo pena",
    lugar: "fase",
    destaque: true,
    texto: "Progressão de regime, livramento condicional, remição, trabalho do preso e demais direitos no cumprimento da pena.",
    descricao:
      "Execução penal no DF e Entorno: progressão de regime, livramento condicional, remição, trabalho do preso e demais direitos de quem cumpre pena.",
    conteudo: `Depois da condenação, começa a execução penal, regida pela Lei de Execução Penal. É nessa fase que se acompanham o cálculo da pena e os direitos de quem a cumpre.

Entre eles estão a progressão de regime (do fechado para o semiaberto e depois para o aberto), o livramento condicional e a remição, que desconta dias de pena pelo trabalho, pelo estudo ou pela leitura.

Trabalho do preso: a Lei de Execução Penal prevê o trabalho dentro da unidade e, com autorização, fora dela. Ele é remunerado e, nos regimes fechado e semiaberto, cada três dias trabalhados descontam um dia da pena.

Os prazos dependem do crime, da pena e do histórico de cada pessoa. Acompanhar o processo de execução evita que um direito seja pedido com atraso.`,
    atuacao: [
      "Conferência do cálculo da pena e dos prazos",
      "Pedidos de progressão de regime e livramento condicional",
      "Pedidos de trabalho interno ou externo, quando cabíveis",
      "Pedidos de remição por trabalho, estudo ou leitura",
      "Defesa em procedimentos por falta disciplinar",
    ],
  },
];

/** Procura a área pelo endereço (slug). */
export const areaPorSlug = (slug: string) => AREAS.find((a) => a.slug === slug);

/** Início: o que a família precisa saber primeiro. Tirado das páginas de Flagrante e de Custódia. */
export const PRIMEIRAS_HORAS = {
  titulo: "Se alguém foi preso, as primeiras 24 horas",
  passos: [
    { titulo: "Direito ao silêncio", texto: "A Constituição assegura a quem é preso o direito de permanecer calado e de ter a família avisada." },
    { titulo: "Advogado na delegacia", texto: "A pessoa pode ser assistida por advogado já no depoimento, que fica registrado no processo." },
    { titulo: "Documentos para reunir", texto: "Comprovante de residência, carteira de trabalho e o que mostrar laços com a comunidade." },
    { titulo: "A decisão do juiz", texto: "Na custódia de um flagrante, ele pode relaxar a prisão ilegal, conceder a liberdade provisória ou converter a prisão em preventiva." },
  ],
};

/** Início: quem atende, só com fatos que já estão na página "A Advogada". */
export const QUEM_ATENDE = [
  { titulo: "Tribunal do Júri", texto: "Vice-Presidente da Comissão do Tribunal do Júri da OAB/DF, Subseção do Recanto das Emas." },
  { titulo: "Pós-graduação", texto: "Perícia Criminal, Direito Penal e Direito Processual Penal, entre outras áreas." },
  { titulo: "Atendimento", texto: "Plantão criminal 24 horas, com sigilo profissional." },
];

/**
 * Página "A Advogada" (/sobre). Texto enviado pela Dra. Fanny em dezembro de 2026:
 * mude só com a aprovação dela.
 */
export const ADVOGADA = {
  apresentacao: `Com atuação pautada na ética, na responsabilidade e no compromisso com a Justiça, a Dra. Fanny Oliveira exerce a advocacia com dedicação à defesa dos direitos e das garantias fundamentais, oferecendo atendimento jurídico humanizado, individualizado e estratégico.

Advogada criminalista, com atendimento 24 horas, atua na defesa dos interesses de seus clientes desde a fase investigativa até as instâncias judiciais, incluindo acompanhamento em delegacias, audiências de custódia, Tribunal do Júri e execução penal. Sua atuação profissional também abrange outras áreas do Direito, proporcionando assistência jurídica de acordo com as particularidades de cada demanda.`,
  formacao: {
    titulo: "Formação acadêmica",
    introducao: "Possui formação de pós-graduação nas seguintes áreas:",
    areas: [
      "Perícia Criminal",
      "Direito Penal",
      "Direito Processual Penal",
      "Direito Civil",
      "Direito Processual Civil",
      "Direito Tributário",
      "Direito Processual Tributário",
    ],
  },
  institucional: {
    titulo: "Atuação institucional na OAB",
    introducao:
      "Comprometida com o fortalecimento da advocacia, a valorização das prerrogativas profissionais e o aprimoramento do sistema de Justiça, integra importantes comissões da Ordem dos Advogados do Brasil:",
    comissoes: [
      { funcao: "Vice-Presidente da Comissão do Tribunal do Júri", onde: "OAB/DF, Subseção do Recanto das Emas" },
      { funcao: "Membro da Comissão Especial em Defesa do Tribunal do Júri", onde: "Seccional da OAB/DF" },
      { funcao: "Membro da Comissão de Ciências Criminais", onde: "Seccional da OAB/DF" },
      { funcao: "Membro da Comissão de Direito Tributário", onde: "OAB/DF, Subseção de Águas Claras" },
    ],
  },
  compromisso: {
    titulo: "Compromisso profissional",
    texto: `A Dra. Fanny Oliveira acredita que o exercício da advocacia vai além do conhecimento técnico: exige sensibilidade, responsabilidade, coragem e respeito à dignidade humana.

Sua atuação é fundamentada no estudo contínuo, na análise criteriosa de cada caso, na transparência e no respeito ao sigilo profissional, buscando soluções jurídicas adequadas às necessidades de cada cliente.`,
  },
  frase: "A advocacia é mais do que uma profissão: é um compromisso permanente com a liberdade, a dignidade humana e a Justiça.",
};

export const POLITICA_PRIVACIDADE = `Esta política explica como ${ESCRITORIO.nome} trata os dados pessoais enviados pelo formulário de contato deste site, conforme a Lei nº 13.709/2018 (LGPD).

Quais dados coletamos: nome, telefone, e-mail, área de interesse e o resumo que você escrever.

Para que usamos: apenas para responder ao seu contato e avaliar se podemos atender o seu caso. Não vendemos nem compartilhamos esses dados para publicidade.

Por quanto tempo: enquanto houver conversa sobre o atendimento. Se você não se tornar cliente, pode pedir a exclusão a qualquer momento.

Seus direitos: você pode pedir acesso, correção ou exclusão dos seus dados pelos canais de contato deste site.

Sigilo: as informações do seu relato são tratadas com o sigilo profissional da advocacia.`;

export type Post = { slug: string; titulo: string; resumo: string; data: string; conteudo: string };

/**
 * Artigos do blog (mais recente primeiro). Enquanto a lista estiver vazia,
 * o menu não mostra "Blog".
 */
export const POSTS: Post[] = [];
