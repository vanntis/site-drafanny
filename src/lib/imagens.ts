import disponiveis from "./imagens-disponiveis.json";

/**
 * Devolve o endereço da imagem se o arquivo existir em public/imagens/,
 * ou null (aí o site mostra um espaço no lugar).
 *
 * A lista de arquivos é montada ANTES de cada build/dev pelo script
 * scripts/listar-imagens.mjs (no Cloudflare o site não tem acesso a pastas,
 * então não dá para olhar a pasta na hora). Colocou uma imagem nova? Basta
 * publicar de novo, que ela entra sozinha.
 */
const existentes = new Set<string>(disponiveis);

export function imagem(nome: string): string | null {
  return existentes.has(nome) ? `/imagens/${nome}` : null;
}
