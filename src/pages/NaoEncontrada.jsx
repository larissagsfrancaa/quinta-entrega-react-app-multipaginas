import { Link } from "react-router-dom";

export default function NaoEncontrada() {
  return (
    <section>
      <h1 className="text-3xl font-bold">Página não encontrada</h1>
      <Link to="/" className="mt-4 inline-block text-emerald-800 underline">
        Ir para o início
      </Link>
    </section>
  );
}
