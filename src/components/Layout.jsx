import { Outlet } from "react-router-dom";
import NavBar from "./NavBar.jsx";

// Layout padrao: NavBar e Footer repetidos em todas as paginas.
// As paginas filhas aparecem no lugar do <Outlet />.
export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-stone-50 text-stone-900">
      <NavBar />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 pb-12 pt-24">
        <Outlet />
      </main>
      <footer className="border-t border-stone-200 py-6 text-center text-sm text-stone-500">
        Catálogo de Plantas · projeto de estudo com React Router
      </footer>
    </div>
  );
}
