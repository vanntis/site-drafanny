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

export function imagem(...nomes: string[]): string | null {
  // Aceita vários nomes: devolve o primeiro que existir (ex.: a versão .webp
  // leve primeiro e, se não houver, a .png/.jpg).
  const nome = nomes.find((n) => existentes.has(n));
  return nome ? `/imagens/${nome}` : null;
}
