"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function Menu({ itens }: { itens: { href: string; rotulo: string }[] }) {
  const atual = usePathname();
  return (
    <nav className="-mx-3 flex flex-wrap items-center">
      {itens.map((i) => {
        const ativo = i.href === "/" ? atual === "/" : atual.startsWith(i.href);
        return (
          <Link
            key={i.href}
            href={i.href}
            className={cn(
              "relative px-3 py-2 text-sm transition-colors",
              i.href === "/contato" ? "text-dourado hover:text-texto" : ativo ? "text-texto" : "text-suave hover:text-texto",
            )}
          >
            {i.rotulo}
            {ativo && <span className="absolute inset-x-3 -bottom-px h-px bg-dourado" />}
          </Link>
        );
      })}
    </nav>
  );
}
