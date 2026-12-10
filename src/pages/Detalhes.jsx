import { Link, useParams } from "react-router-dom";
import { itens } from "../data/itens.js";

export default function Detalhes() {
  // useParams devolve os parametros da URL (sempre como string).
  const { id } = useParams();
  const item = itens.find((i) => i.id === Number(id));

  if (!item) {
    return (
      <section>
        <h1 className="text-3xl font-bold">Planta não encontrada</h1>
        <p className="mt-2 text-stone-600">Nenhuma planta com o ID {id}.</p>
        <Link to="/listagem" className="mt-4 inline-block text-emerald-800 underline">
          Voltar para a listagem
        </Link>
      </section>
    );
  }

  return (
    <article>
      <p className="text-sm text-stone-500">ID capturado da URL: {id}</p>
      <h1 className="mt-1 text-3xl font-bold">{item.nome}</h1>
      <p className="mt-4 max-w-prose text-stone-700">{item.descricao}</p>
      <dl className="mt-6 grid max-w-md grid-cols-[auto_1fr] gap-x-6 gap-y-2">
        <dt className="font-semibold">Luz</dt>
        <dd>{item.luz}</dd>
        <dt className="font-semibold">Rega</dt>
        <dd>{item.rega}</dd>
      </dl>
      <Link to="/listagem" className="mt-8 inline-block text-emerald-800 underline">
        Voltar para a listagem
      </Link>
    </article>
  );
}
