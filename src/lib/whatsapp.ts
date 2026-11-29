/** Link do WhatsApp (wa.me) a partir do número com DDD. */
export function linkWhatsapp(numero: string | null | undefined, texto?: string) {
  const d = (numero ?? "").replace(/\D/g, "");
  if (d.length < 10) return null;
  const completo = d.length <= 11 ? `55${d}` : d;
  return `https://wa.me/${completo}${texto ? `?text=${encodeURIComponent(texto)}` : ""}`;
}
