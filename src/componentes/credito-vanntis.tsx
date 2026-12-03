/**
 * Crédito "Desenvolvido por Vanntis" para o rodapé dos sites de clientes.
 *
 * Feito para ser copiado sem mudanças para outros sites: não depende das
 * cores deste projeto. O texto herda a cor do rodapé (fica discreto) e o nome
 * "Vanntis" usa a cor de destaque do site, lida da variável CSS `--dourado`
 * (ou outra, passada em `corDestaque`). Abre em nova aba.
 */
const SITE_VANNTIS = "https://vanntis.com.br";

type Props = {
  /** Cor do nome "Vanntis". Padrão: a variável --dourado do site, ou a cor do texto. */
  corDestaque?: string;
  className?: string;
};

export function CreditoVanntis({ corDestaque = "var(--dourado, currentColor)", className = "" }: Props) {
  return (
    <a
      href={SITE_VANNTIS}
      target="_blank"
      rel="noopener"
      aria-label="Desenvolvido por Vanntis (abre em nova aba)"
      className={`group inline-flex items-baseline gap-1.5 text-[11px] tracking-[0.18em] uppercase opacity-70 transition-opacity hover:opacity-100 focus-visible:opacity-100 ${className}`}
    >
      <span>Desenvolvido por</span>
      <span
        className="font-medium tracking-[0.28em] underline-offset-4 decoration-1 group-hover:underline"
        style={{ color: corDestaque }}
      >
        Vanntis
      </span>
    </a>
  );
}
