# Film{IN}hos

Aplicação React (funcionalidades apenas, sem estilização ainda) para a tarefa inspirada no Letterboxd.

## Como rodar

```bash
npm install
npm run dev
```

A API usada é `https://tarefaapi.onrender.com/api/v1` (já configurada em `src/api/client.js`).

## Estrutura

```
src/
  api/          -> funções que chamam cada grupo de endpoints (auth, movies, reviews, account, users, genres)
  context/      -> AuthContext (login, cadastro, logout, usuário logado, token salvo no localStorage)
  hooks/        -> usePaginatedList (hook genérico para listas paginadas com filtros)
  components/   -> Header, Footer, MovieCard, MovieCarousel, ReviewCard, ReviewModal, Pagination, RequireAuth
  pages/        -> Home, MovieDetail, Search, Favorites, Watched, MyReviews, UserProfile, Login, Signup
  App.jsx       -> rotas (react-router-dom)
  main.jsx      -> entrada da aplicação
```

## Rotas

| Rota | Página | Protegida? |
|---|---|---|
| `/` | Home (destaques, carrosséis por categoria, reviews aleatórias) | não |
| `/filmes/:id` | Detalhe do filme (favoritar, assistido, reviews, modal de review) | não (ações exigem login) |
| `/pesquisa` | Busca por título + filtros por gênero (adicionar/remover) | não |
| `/favoritos` | Lista paginada de favoritos, com busca por nome | sim |
| `/assistidos` | Lista paginada de assistidos, com busca por nome | sim |
| `/minhas-reviews` | Lista paginada das próprias reviews, editar/deletar | sim |
| `/usuarios/:id` | Perfil público de outro usuário | não |
| `/login`, `/cadastro` | Autenticação | não |

## Observações

- O token de acesso é salvo em `localStorage` (`filminhos_token`) e enviado como `Authorization: Bearer <token>` nas rotas que precisam.
- `POST /reviews` faz upsert por (usuário, filme) — é usado tanto para criar quanto editar a review do próprio usuário na página do filme.
- Nenhum CSS foi aplicado ainda, apenas `className`s já deixados nos componentes para facilitar a estilização depois.
