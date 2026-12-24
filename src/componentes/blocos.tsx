export const Secao = ({ children, id, className = "" }: { children: React.ReactNode; id?: string; className?: string }) => (
  <section id={id} className={`mx-auto w-full max-w-6xl px-5 sm:px-6 ${className}`}>
    {children}
  </section>
);

/** Abertura escura das páginas internas: título e, se houver, o que vem junto dele. */
export function Abertura({ titulo, children }: { titulo: string; children?: React.ReactNode }) {
  return (
    <div className="escuro">
      <Secao className="py-14 sm:py-20">
        <h1 className="max-w-3xl text-5xl sm:text-6xl">{titulo}</h1>
        {children}
      </Secao>
    </div>
  );
}

/** Título de um lado, conteúdo do outro, separados por um fio (sem caixas). */
export function Bloco({ titulo, primeiro = false, children }: { titulo: string; primeiro?: boolean; children: React.ReactNode }) {
  return (
    <section className={`grid gap-6 md:grid-cols-[17rem_minmax(0,40rem)] md:gap-16 ${primeiro ? "pb-14" : "border-t border-borda py-14"}`}>
      <h2 className="text-3xl sm:text-4xl">{titulo}</h2>
      <div>{children}</div>
    </section>
  );
}

/** Texto com parágrafos separados por linha em branco. */
export function Paragrafos({ texto }: { texto: string }) {
  return (
    <div className="space-y-5">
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
