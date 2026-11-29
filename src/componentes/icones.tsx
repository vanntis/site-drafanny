import { Clock, FileSearch, Gavel, Landmark, LockKeyhole, Scale, ShieldCheck, Siren, Users, Watch, type LucideIcon } from "lucide-react";

const ICONES: Record<string, LucideIcon> = { Clock, FileSearch, Gavel, Landmark, LockKeyhole, Scale, ShieldCheck, Siren, Users, Watch };

export function Icone({ nome, className }: { nome: string; className?: string }) {
  const C = ICONES[nome] ?? Scale;
  return <C className={className} strokeWidth={1.4} aria-hidden />;
}

/* Ícones das redes (traço simples, no mesmo estilo dos demais). */
const base = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export const IconeRede = {
  instagram: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" className={p.className} aria-hidden {...base}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  ),
  facebook: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" className={p.className} aria-hidden {...base}>
      <path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V10H6.5v3.5H9V21h3.5v-7.5H15l.5-3.5h-3V7a1 1 0 0 1 1-1H15z" />
    </svg>
  ),
  youtube: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" className={p.className} aria-hidden {...base}>
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="m10 9.5 5 2.5-5 2.5z" fill="currentColor" />
    </svg>
  ),
  linkedin: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" className={p.className} aria-hidden {...base}>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />
    </svg>
  ),
};
