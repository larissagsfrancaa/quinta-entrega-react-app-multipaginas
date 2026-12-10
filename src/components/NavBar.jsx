import { useState } from "react";
import { NavLink } from "react-router-dom";

const links = [
  { to: "/", rotulo: "Início", end: true },
  { to: "/listagem", rotulo: "Plantas", end: false },
];

// NavLink recebe uma funcao em className com { isActive }.
function classeLink({ isActive }) {
  return [
    "rounded-md px-3 py-2 text-sm font-medium transition-colors",
    isActive
      ? "bg-emerald-100 text-emerald-900"
      : "text-emerald-50 hover:bg-emerald-700",
  ].join(" ");
}

export default function NavBar() {
  const [aberto, setAberto] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-emerald-800 shadow">
      <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
        <NavLink to="/" className="text-lg font-bold text-white">
          Catálogo de Plantas
        </NavLink>

        {/* Botao do menu: visivel so em telas pequenas */}
        <button
          type="button"
          className="rounded-md p-2 text-white hover:bg-emerald-700 md:hidden"
          aria-expanded={aberto}
          aria-controls="menu-principal"
          aria-label={aberto ? "Fechar menu" : "Abrir menu"}
          onClick={() => setAberto((a) => !a)}
        >
          {aberto ? "Fechar" : "Menu"}
        </button>

        <ul
          id="menu-principal"
          className={`${
            aberto ? "flex" : "hidden"
          } absolute left-0 top-16 w-full flex-col gap-1 bg-emerald-800 px-4 pb-4 md:static md:flex md:w-auto md:flex-row md:p-0`}
        >
          {links.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                end={l.end}
                className={classeLink}
                onClick={() => setAberto(false)}
              >
                {l.rotulo}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
