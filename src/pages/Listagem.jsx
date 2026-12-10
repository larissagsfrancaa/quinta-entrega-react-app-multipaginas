import { Link } from "react-router-dom";
import { itens } from "../data/itens.js";

export default function Listagem() {
  return (
    <section>
      <h1 className="text-3xl font-bold">Plantas</h1>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {itens.map((item) => (
          <li key={item.id}>
            <Link
              to={`/item/${item.id}`}
              className="block h-full rounded-lg border border-stone-200 bg-white p-5 hover:border-emerald-600"
            >
              <h2 className="text-lg font-semibold">{item.nome}</h2>
              <p className="mt-1 text-sm text-stone-600">{item.luz}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
