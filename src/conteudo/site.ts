/**
 * TODO O TEXTO DO SITE fica aqui. Para mudar um texto, mude neste arquivo.
 * Antes de publicar, rode `npm run checar-textos`: ele confere as regras de
 * publicidade da OAB (sem promessa de resultado, sem preços, sem comparações).
 *
 * IMAGENS: coloque os arquivos em public/imagens/ com estes nomes e elas
 * aparecem sozinhas (sem arquivo, o site mostra um espaço elegante no lugar):
 *   (pode ser .webp, .jpg ou .png; a .webp, mais leve, tem preferência)
 *   - fanny.jpg   → foto profissional da Dra. Fanny (retrato, fundo escuro de preferência)
 *   - logo.png       → logo completo com fundo transparente (título da página inicial)
 *   - logo-marca.png → só o "FO" com a balança (cabeçalho e rodapé)
 *   - fundo.jpg   → imagem de fundo da apresentação (ex.: estátua da Justiça, biblioteca)
 *   - sobre.jpg   → foto para a seção "Sobre a advogada" (opcional)
 */

export const ESCRITORIO = {
  nome: "Fanny Oliveira",
  nomeCompleto: "Dra. Fanny Nunes de Oliveira Jordão",
  especialidade: "Advogada Criminalista",
  oab: "OAB/DF 88.490",
  cidade: "Guará · Distrito Federal",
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
  instagram: "",
  facebook: "",
  youtube: "",
  linkedin: "",
};

export const INICIO = {
  chamada: "Defesa técnica, estratégica e humanizada em todas as fases do processo penal.",
  apresentacao:
    "Atuação em delegacia, audiência de custódia, inquérito, processo e Tribunal do Júri, com acompanhamento próximo e comunicação clara em cada etapa.",
  selo: "Advocacia criminal 24 horas",
  atuacaoResumo: "Delegacia · Audiência de Custódia · Inquérito · Processo · Tribunal do Júri",
};

export type Area = {
  titulo: string;
  /** Endereço da página da área: /areas/<slug> */
  slug: string;
  icone: string;
  /** Frase curta dos cartões da página inicial e da lista de áreas. */
  texto: string;
  /** Resumo para o Google (até uns 155 caracteres). */
  descricao: string;
  /** Texto explicativo da página da área (parágrafos separados por linha em branco). */
  conteudo: string;
  /** Como a advogada atua nessa fase. */
  atuacao: string[];
};

/**
 * Os nomes de ícone vêm da biblioteca lucide (ver src/componentes/icones.tsx).
 * Os textos são informativos, sem promessa de resultado (Provimento 205/2021).
 */
export const AREAS: Area[] = [
  {
    titulo: "Prisão em Flagrante",
    slug: "prisao-em-flagrante",
    icone: "Siren",
    texto: "Atendimento imediato na delegacia, acompanhamento do depoimento e análise da legalidade da prisão.",
    descricao:
      "Prisão em flagrante no Guará e no DF: atendimento na delegacia, acompanhamento do depoimento e análise da legalidade da prisão. Plantão 24 horas.",
    conteudo: `A prisão em flagrante acontece quando a pessoa é detida no momento do fato ou logo depois dele. Ela é levada à delegacia, onde a autoridade policial ouve os envolvidos e lavra o auto de prisão em flagrante.

A Constituição assegura a quem é preso o direito de permanecer calado, de ter a família avisada e de ser assistido por advogado. Em até 24 horas, a pessoa recebe a nota de culpa e o auto de prisão é enviado ao juiz.

Nas primeiras horas, a orientação técnica faz diferença: o depoimento na delegacia fica registrado no processo e é o ponto de partida da defesa.`,
    atuacao: [
      "Comparecimento à delegacia para conversar reservadamente com a pessoa presa",
      "Acompanhamento do depoimento e orientação sobre o direito ao silêncio",
      "Análise da legalidade da prisão e do auto de prisão em flagrante",
      "Pedido de fiança, quando a lei permite, e preparação para a audiência de custódia",
    ],
  },
  {
    titulo: "Audiência de Custódia",
    slug: "audiencia-de-custodia",
    icone: "Landmark",
    texto: "Atuação na audiência para verificar a regularidade da prisão e buscar as medidas cabíveis à liberdade.",
    descricao:
      "Audiência de custódia no DF: atuação para verificar a regularidade da prisão e pedir a liberdade provisória ou medidas cautelares cabíveis.",
    conteudo: `Toda pessoa presa deve ser apresentada a um juiz, em regra em até 24 horas. Nessa audiência de custódia, o juiz verifica se a prisão foi legal, se houve maus-tratos e se a pessoa precisa continuar presa enquanto o caso é investigado.

Ao final, o juiz pode relaxar a prisão ilegal, conceder a liberdade provisória (com ou sem medidas cautelares, como comparecimento periódico ou tornozeleira) ou converter a prisão em preventiva.

A família ajuda muito reunindo documentos que mostrem endereço fixo, trabalho e laços com a comunidade, como comprovante de residência e carteira de trabalho.`,
    atuacao: [
      "Entrevista reservada com a pessoa presa antes da audiência",
      "Análise do auto de prisão e das circunstâncias do caso",
      "Pedido de relaxamento da prisão ou de liberdade provisória",
      "Orientação à família sobre documentos e próximos passos",
    ],
  },
  {
    titulo: "Inquérito Policial",
    slug: "inquerito-policial",
    icone: "FileSearch",
    texto: "Acompanhamento da investigação, acesso aos autos, depoimentos e pedidos de diligências.",
    descricao:
      "Inquérito policial no DF: acompanhamento da investigação, acesso aos autos, preparação para depoimentos e pedidos de diligências.",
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
    titulo: "Processos Criminais",
    slug: "processos-criminais",
    icone: "Scale",
    texto: "Defesa em todas as fases da ação penal, da resposta à acusação aos recursos nos tribunais.",
    descricao:
      "Defesa em processos criminais no DF: resposta à acusação, audiências, alegações finais, recursos e habeas corpus.",
    conteudo: `O processo criminal começa quando o Ministério Público oferece a denúncia e o juiz a recebe. A pessoa acusada é citada e tem 10 dias para apresentar a resposta à acusação, que é a primeira manifestação da defesa no processo.

Depois vêm as audiências, com testemunhas e o interrogatório, as alegações finais e a sentença. Da sentença cabe recurso ao Tribunal de Justiça e, em alguns casos, aos tribunais superiores.

Em vários casos a lei prevê alternativas ao processo, como o acordo de não persecução penal, a transação penal e a suspensão condicional do processo. A defesa avalia se alguma delas se aplica.`,
    atuacao: [
      "Resposta à acusação e análise completa das provas",
      "Atuação nas audiências e no interrogatório",
      "Avaliação de acordos e benefícios previstos em lei",
      "Recursos e habeas corpus nos tribunais",
    ],
  },
  {
    titulo: "Tribunal do Júri",
    slug: "tribunal-do-juri",
    icone: "Gavel",
    texto: "Atuação em crimes dolosos contra a vida, da instrução à sessão de julgamento em plenário.",
    descricao:
      "Tribunal do Júri no DF: defesa em crimes dolosos contra a vida, da primeira fase à sessão de julgamento em plenário.",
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
    titulo: "Tornozeleira Eletrônica",
    slug: "tornozeleira-eletronica",
    icone: "Watch",
    texto: "Pedidos e acompanhamento de monitoração eletrônica e das condições impostas pela Justiça.",
    descricao:
      "Tornozeleira eletrônica no DF: pedidos de monitoração, ajustes de horários e áreas, e acompanhamento das condições fixadas pela Justiça.",
    conteudo: `A monitoração eletrônica pode ser fixada como medida cautelar, no lugar da prisão, ou durante o cumprimento da pena. Junto com ela, o juiz define regras como horários de recolhimento, áreas permitidas e cuidados com o equipamento.

Descumprir as condições, mesmo sem querer (por exemplo, deixar a bateria acabar), pode trazer consequências sérias, inclusive a volta à prisão.

Quando a rotina muda, como um novo trabalho, estudo ou tratamento de saúde, é possível pedir ao juiz o ajuste das condições ou a retirada do equipamento.`,
    atuacao: [
      "Pedido de monitoração eletrônica no lugar da prisão, quando cabível",
      "Orientação sobre as condições e cuidados com o equipamento",
      "Pedidos de ajuste de horários e áreas por trabalho, estudo ou saúde",
      "Defesa em casos de alegado descumprimento",
    ],
  },
  {
    titulo: "Execução Penal",
    slug: "execucao-penal",
    icone: "LockKeyhole",
    texto: "Pedidos de progressão de regime, livramento condicional, remição e demais direitos na execução da pena.",
    descricao:
      "Execução penal no DF: progressão de regime, livramento condicional, remição de pena e demais direitos de quem cumpre pena.",
    conteudo: `Depois da condenação, começa a execução penal, regida pela Lei de Execução Penal. É nessa fase que se acompanham o cálculo da pena e os direitos de quem a cumpre.

Entre eles estão a progressão de regime (do fechado para o semiaberto e depois para o aberto), o livramento condicional e a remição, que desconta dias de pena pelo trabalho, pelo estudo ou pela leitura.

Os prazos dependem do crime, da pena e do histórico de cada pessoa. Acompanhar o processo de execução evita que um direito seja pedido com atraso.`,
    atuacao: [
      "Conferência do cálculo da pena e dos prazos",
      "Pedidos de progressão de regime e livramento condicional",
      "Pedidos de remição por trabalho, estudo ou leitura",
      "Defesa em procedimentos por falta disciplinar",
    ],
  },
];

/** Procura a área pelo endereço (slug). */
export const areaPorSlug = (slug: string) => AREAS.find((a) => a.slug === slug);

export const SOBRE_RESUMO =
  "Advogada criminalista, com atuação firme e estratégica na defesa dos direitos e garantias fundamentais, em todas as fases da persecução penal.";

export type Diferencial = { titulo: string; icone: string };
export const DIFERENCIAIS: Diferencial[] = [
  { titulo: "Defesa técnica e personalizada", icone: "ShieldCheck" },
  { titulo: "Respeito às garantias constitucionais", icone: "Scale" },
  { titulo: "Atendimento humanizado e sigiloso", icone: "Users" },
  { titulo: "Plantão criminal 24 horas", icone: "Clock" },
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
