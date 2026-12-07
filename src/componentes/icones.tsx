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

/** Ícone do WhatsApp (preenchido), para os botões de conversa. */
export function IconeWhatsapp({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.91-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.56.93.95-3.47-.22-.36a9.4 9.4 0 0 1-1.44-5.01C2.63 6.9 6.85 2.68 12.05 2.68c2.52 0 4.89.98 6.67 2.77a9.36 9.36 0 0 1 2.76 6.67c0 5.2-4.23 9.38-9.43 9.38m8.03-17.41A11.27 11.27 0 0 0 12.05.77C5.8.77.72 5.85.72 12.1c0 2 .52 3.95 1.52 5.67L.62 23.62l6-1.57a11.3 11.3 0 0 0 5.42 1.38h.01c6.24 0 11.33-5.08 11.33-11.33 0-3.03-1.18-5.87-3.3-8.01" />
    </svg>
  );
}
