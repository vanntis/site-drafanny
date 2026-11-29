import Link from "next/link";

export default function NaoEncontrado() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-4 py-32 text-center">
      <div className="h-px w-12 bg-dourado/60" />
      <h1 className="mt-6 text-4xl">Página não encontrada</h1>
      <Link href="/" className="mt-8 text-sm text-dourado underline-offset-4 hover:underline">
        Voltar ao início
      </Link>
    </div>
  );
}
