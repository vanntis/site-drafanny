// Lista os arquivos de public/imagens em src/lib/imagens-disponiveis.json.
// Roda sozinho antes de "npm run dev" e "npm run build".
import { readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const pasta = join(raiz, "public", "imagens");
const nomes = readdirSync(pasta)
  .filter((n) => /\.(png|jpe?g|webp|avif|svg)$/i.test(n))
  .sort();
writeFileSync(join(raiz, "src", "lib", "imagens-disponiveis.json"), JSON.stringify(nomes, null, 2) + "\n");
console.log(`Imagens encontradas: ${nomes.join(", ") || "nenhuma"}`);
