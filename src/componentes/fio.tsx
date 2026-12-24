import Link from "next/link";
import type { Area } from "@/conteudo/site";
import { FASES, foraDoFio, lugarNoFio, ramosDe } from "@/lib/fases";

/*
 * O fio do processo: uma linha com um ponto para cada fase. É a peça do site
 * que orienta a família. Aparece de pé (Início e Áreas) e deitado (cada área).
 */

type Modo = "situacao" | "area";

function Linha({ area, modo, trecho }: { area: Area; modo: Modo; trecho: "comeco" | "meio" | "fim" | "ramo" | "solto" }) {
  const ramo = trecho === "ramo";
  const nome = modo === "area";
  return (
    <Link
      href={`/areas/${area.slug}`}
      className="group grid grid-cols-[0.75rem_minmax(0,1fr)] gap-x-5 md:grid-cols-[12rem_0.75rem_minmax(0,1fr)] md:gap-x-7"
    >
      <span className="hidden pt-[1.2rem] text-[15px] text-suave md:block">{ramo ? "" : area.momento}</span>
      <span aria-hidden className="relative">
        {trecho !== "solto" && (
          <span className={`absolute left-1/2 w-px -translate-x-1/2 bg-fio ${trecho === "comeco" ? "top-8 bottom-0 max-md:top-14" : trecho === "fim" ? "top-0 h-8 max-md:h-14" : "inset-y-0"}`} />
        )}
        {ramo && <span className="absolute top-8 left-1/2 h-px w-8 bg-fio md:w-10" />}
        <span
          className={`absolute size-3 rounded-full border-[1.5px] border-fio bg-fundo transition-colors group-hover:bg-fio ${ramo ? "top-[1.65rem] left-8 md:left-10" : "top-[1.65rem] left-0 max-md:top-[3.15rem]"}`}
        />
      </span>
      <span className={`block py-4 ${ramo ? "pl-9 md:pl-8" : ""}`}>
        {!ramo && <span className="block pb-1 text-sm leading-5 text-suave md:hidden">{area.momento}</span>}
        <span className={`gap-x-10 lg:grid ${nome ? "lg:grid-cols-[17rem_minmax(0,1fr)]" : "lg:grid-cols-[minmax(0,1fr)_14rem]"}`}>
          <span className={`block font-serif font-medium text-texto underline ${area.destaque ? "text-[2.1rem] leading-9 sm:text-[2.6rem] sm:leading-10" : "text-[1.7rem] leading-8"} decoration-transparent decoration-1 underline-offset-8 transition-colors group-hover:decoration-fio`}>
            {nome ? area.titulo : area.situacao}
          </span>
          <span className={`mt-1 block lg:pt-[0.3rem] ${nome ? "text-suave lg:mt-0" : "text-base text-dourado lg:mt-0"}`}>{nome ? area.texto : area.titulo}</span>
        </span>
        {area.destaque && !nome && <span className="mt-2 block max-w-xl text-suave">{area.texto}</span>}
      </span>
    </Link>
  );
}

export function FioDePe({ modo }: { modo: Modo }) {
  return (
    <div>
      <ol>
        {FASES.map((f, i) => {
          const ramos = ramosDe(f.slug);
          const ultimo = i === FASES.length - 1;
          return (
            <li key={f.slug}>
              <Linha area={f} modo={modo} trecho={i === 0 ? "comeco" : ultimo ? "fim" : "meio"} />
              {ramos.length > 0 && (
                <ul>
                  {ramos.map((r) => (
                    <li key={r.slug}>
                      <Linha area={r} modo={modo} trecho="ramo" />
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ol>
      <ul className="mt-6">
        {foraDoFio.map((a) => (
          <li key={a.slug}>
            <Linha area={a} modo={modo} trecho="solto" />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** O fio deitado, com "você está aqui". No celular ficam só os pontos e a legenda. */
export function FioDeitado({ area }: { area: Area }) {
  const { indice } = lugarNoFio(area);
  const legenda =
    indice === null
      ? "Pode valer em mais de uma fase do processo."
      : typeof area.lugar === "object"
        ? `Um caminho dentro da fase “${FASES[indice].titulo}”.`
        : `${area.momento}. Nem todo caso passa por todas as fases.`;
  return (
    <nav aria-label="Fases do processo" className="mt-12 sm:mt-16">
      <div className="relative">
        <span aria-hidden className="desenha-fio absolute top-[0.9rem] right-[calc(20%-0.75rem)] left-1.5 h-px bg-fio" />
        <ol className="relative grid grid-cols-5">
          {FASES.map((f, i) => {
            const aqui = i === indice;
            return (
              <li key={f.slug}>
                <Link href={`/areas/${f.slug}`} aria-label={f.titulo} aria-current={f.slug === area.slug ? "page" : undefined} className="group block py-2 pr-4">
                  <span aria-hidden className={`block size-3 rounded-full border-[1.5px] border-fio transition-colors group-hover:bg-fio ${aqui ? "bg-fio ring-4 ring-fio/25" : "bg-fundo"}`} />
                  <span className={`mt-4 hidden text-[15px] leading-snug md:block ${aqui ? "text-texto" : "text-suave group-hover:text-texto"}`}>{f.titulo}</span>
                </Link>
              </li>
            );
          })}
        </ol>
      </div>
      <p className="mt-3 text-[15px] text-suave md:mt-5">{legenda}</p>
    </nav>
  );
}
