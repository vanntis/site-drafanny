import { AREAS, type Area } from "@/conteudo/site";

/** O fio do processo: as fases na ordem em que costumam acontecer. */
export const FASES = AREAS.filter((a) => a.lugar === "fase");

/** Áreas que podem valer em mais de uma fase (ex.: medidas cautelares). */
export const foraDoFio = AREAS.filter((a) => a.lugar === "varias");

/** Áreas que são um caminho dentro de uma fase (ex.: o júri, dentro do processo). */
export const ramosDe = (slug: string) => AREAS.filter((a) => typeof a.lugar === "object" && a.lugar.ramoDe === slug);

export type LugarNoFio = { indice: number | null; anterior?: Area; proxima?: Area };

/** Onde a área fica no fio e o que vem antes e depois dela. */
export function lugarNoFio(area: Area): LugarNoFio {
  if (area.lugar === "varias") return { indice: null };
  const ramo = typeof area.lugar === "object" ? area.lugar.ramoDe : null;
  const indice = FASES.findIndex((f) => f.slug === (ramo ?? area.slug));
  return { indice, anterior: ramo ? FASES[indice] : FASES[indice - 1], proxima: FASES[indice + 1] };
}
