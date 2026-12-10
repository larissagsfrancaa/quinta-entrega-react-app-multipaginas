# Catálogo de Plantas (React Router + Tailwind)

Projeto de estudo sobre **roteamento em SPA** com React Router e **Tailwind CSS** responsivo.

Repositório: (https://github.com/larissagsfrancaa/quinta-entrega-react-app-multipaginas.git

## Como rodar

```bash
npm install
npm run dev
```

## Estrutura

```
src/
├── main.jsx                 # BrowserRouter
├── App.jsx                  # Routes e Route (aninhadas no Layout)
├── components/
│   ├── Layout.jsx           # NavBar + <Outlet /> + Footer
│   └── NavBar.jsx           # fixa no topo, responsiva, NavLink
├── pages/
│   ├── Home.jsx
│   ├── Listagem.jsx
│   ├── Detalhes.jsx         # useParams
│   └── NaoEncontrada.jsx
└── data/itens.js
```

## Parte 1 – Configuração

`npm install react-router-dom`, `BrowserRouter` em `main.jsx` e `Routes`/`Route` em `App.jsx`.

## Parte 2 – App multi-páginas

- Páginas: `Home` (`/`), `Listagem` (`/listagem`) e `Detalhes` (`/item/:id`).
- `NavBar` fixa no topo (`fixed inset-x-0 top-0`), com menu recolhível no celular (`md:hidden` / `md:flex`).
- `NavLink` com `className` em função de `isActive` aplica o estilo do link ativo. A Home usa `end` para não ficar ativa em todas as rotas.
- `Layout` renderiza a NavBar e o Footer uma única vez, e as páginas aparecem no `<Outlet />` (rotas aninhadas).

## Parte 3 – Desafio

A rota dinâmica `/item/:id` abre a página `Detalhes`, que usa `useParams()` para ler o `id` da URL e exibi-lo na tela. Se o ID não existir, aparece uma mensagem de "não encontrada".

## Parte 4 – Reflexão

**Qual a diferença entre o roteamento tradicional do HTML (vários arquivos .html) e o roteamento de uma SPA com React Router?**

No **HTML tradicional**, cada página é um arquivo. Ao clicar em um link, o navegador faz uma **nova requisição ao servidor**, que devolve outro `.html`, e **recarrega tudo** (HTML, CSS e JS). Há uma tela em branco entre as páginas e o estado da aplicação se perde.

Em uma **SPA com React Router**, o servidor entrega **um único HTML** e o JavaScript é carregado uma vez. Ao navegar, o React Router **intercepta o clique**, atualiza a URL pela History API e **troca apenas os componentes** exibidos, **sem recarregar** a página. A navegação é mais rápida e fluida e o estado pode ser mantido. Em contrapartida, o servidor precisa devolver o `index.html` para qualquer rota (fallback) e o SEO exige mais cuidado.

## Como publicar no GitHub

```bash
git init
git add .
git commit -m "App multi-paginas com React Router e Tailwind"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/app-multipaginas.git
git push -u origin main
```

Depois, cole o link do repositório no topo deste README e na entrega.
