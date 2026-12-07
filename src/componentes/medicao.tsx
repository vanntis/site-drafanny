"use client";

import { useEffect } from "react";
import { registrarCliqueWhatsApp, type OrigemWhatsapp } from "@/lib/medicao";

/**
 * Escuta cliques em qualquer link com `data-medicao="whatsapp-..."` e
 * registra o evento (ver src/lib/medicao.ts). Não muda o comportamento
 * dos links: o clique continua abrindo o WhatsApp normalmente, e nada é
 * enviado para fora do navegador até um provedor de analytics ser ligado.
 */
export function MedicaoCliques() {
  useEffect(() => {
    const aoClicar = (e: MouseEvent) => {
      const alvo = (e.target as HTMLElement | null)?.closest?.("[data-medicao]");
      if (!alvo) return;
      const origem = alvo.getAttribute("data-medicao");
      if (origem?.startsWith("whatsapp-")) registrarCliqueWhatsApp(origem as OrigemWhatsapp);
    };
    document.addEventListener("click", aoClicar);
    return () => document.removeEventListener("click", aoClicar);
  }, []);
  return null;
}
