import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="py-8 md:py-16">
      <h1 className="max-w-xl text-4xl font-bold tracking-tight md:text-5xl">
        Plantas fáceis de cuidar para quem está começando
      </h1>
      <p className="mt-4 max-w-prose text-lg text-stone-600">
        Veja quanta luz e água cada espécie precisa antes de levar uma para casa.
      </p>
      <Link
        to="/listagem"
        className="mt-8 inline-block rounded-md bg-emerald-800 px-5 py-3 font-medium text-white hover:bg-emerald-700"
      >
        Ver todas as plantas
      </Link>
    </section>
  );
}
