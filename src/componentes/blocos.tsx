export const Secao = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <section className={`mx-auto w-full max-w-5xl px-4 sm:px-6 ${className}`}>{children}</section>
);

export const Divisor = () => <div className="h-px w-16 bg-dourado/60" />;

/** Texto com parágrafos separados por linha em branco. */
export function Paragrafos({ texto }: { texto: string }) {
  return (
    <div className="space-y-5 text-[17px] leading-relaxed text-texto/85">
      {texto
        .split(/\n{2,}/)
        .filter(Boolean)
        .map((p, i) => (
          <p key={i} className="whitespace-pre-line">
            {p}
          </p>
        ))}
    </div>
  );
}
