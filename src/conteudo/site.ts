/**
 * TODO O TEXTO DO SITE fica aqui. Para mudar um texto, mude neste arquivo.
 * Antes de publicar, rode `npm run checar-textos`: ele confere as regras de
 * publicidade da OAB (sem promessa de resultado, sem preços, sem comparações).
 *
 * IMAGENS: coloque os arquivos em public/imagens/ com estes nomes e elas
 * aparecem sozinhas (sem arquivo, o site mostra um espaço elegante no lugar):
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
  oab: "OAB/DF 88490",
  cidade: "Guará · Distrito Federal",
  /** Só números, com DDD. Deixe vazio para esconder os botões. */
  whatsapp: "61985554267",
  whatsappExibicao: "(61) 98555-4267",
  email: "fannynunes3@gmail.com",
  endereco: "Escritório no Guará/DF",
  horario: "Plantão criminal 24 horas",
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

export type Area = { titulo: string; texto: string; icone: string };

/** Os nomes de ícone vêm da biblioteca lucide (ver src/componentes/icones.tsx). */
export const AREAS: Area[] = [
  {
    titulo: "Prisão em Flagrante",
    icone: "Siren",
    texto: "Atendimento imediato na delegacia, acompanhamento do depoimento e análise da legalidade da prisão.",
  },
  {
    titulo: "Audiência de Custódia",
    icone: "Landmark",
    texto: "Atuação na audiência para verificar a regularidade da prisão e buscar as medidas cabíveis à liberdade.",
  },
  {
    titulo: "Inquérito Policial",
    icone: "FileSearch",
    texto: "Acompanhamento da investigação, acesso aos autos, depoimentos e pedidos de diligências.",
  },
  {
    titulo: "Processos Criminais",
    icone: "Scale",
    texto: "Defesa em todas as fases da ação penal, da resposta à acusação aos recursos nos tribunais.",
  },
  {
    titulo: "Tribunal do Júri",
    icone: "Gavel",
    texto: "Atuação em crimes dolosos contra a vida, da instrução à sessão de julgamento em plenário.",
  },
  {
    titulo: "Tornozeleira Eletrônica",
    icone: "Watch",
    texto: "Pedidos e acompanhamento de monitoração eletrônica e das condições impostas pela Justiça.",
  },
  {
    titulo: "Execução Penal",
    icone: "LockKeyhole",
    texto: "Pedidos de progressão de regime, livramento condicional, remição e demais direitos na execução da pena.",
  },
];

export const SOBRE_RESUMO =
  "Advogada criminalista, com atuação firme e estratégica na defesa dos direitos e garantias fundamentais, em todas as fases da persecução penal.";

export type Diferencial = { titulo: string; icone: string };
export const DIFERENCIAIS: Diferencial[] = [
  { titulo: "Defesa técnica e personalizada", icone: "ShieldCheck" },
  { titulo: "Respeito às garantias constitucionais", icone: "Scale" },
  { titulo: "Atendimento humanizado e sigiloso", icone: "Users" },
  { titulo: "Plantão criminal 24 horas", icone: "Clock" },
];

export const SOBRE = `A Dra. Fanny Nunes de Oliveira Jordão é advogada criminalista inscrita na OAB do Distrito Federal sob o nº 88490, com escritório no Guará.

Atua em todas as fases da persecução penal: na delegacia, na audiência de custódia, durante o inquérito, no processo criminal, no Tribunal do Júri e na execução da pena.

O trabalho é próximo: cada cliente e cada família sabem em que fase está o caso e o que esperar da próxima etapa, em linguagem simples.

Todas as informações compartilhadas são protegidas pelo sigilo profissional da advocacia.`;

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
