# Film{IN}hos

## Como rodar

```bash
npm install
npm run dev
```

A API usada é `https://tarefaapi.onrender.com/api/v1` 

## Ícones (lucide-react)

Os ícones do Header (busca, conta, favoritos, assistidos, avaliações, sair) e do logo vêm da biblioteca [`lucide-react`](https://lucide.dev), um pacote de ícones SVG open-source. Ela já está listada em `package.json`, então um `npm install` normal resolve — se precisar instalar isolada, é só `npm install lucide-react`.

```jsx
import { Heart, Eye, Star } from "lucide-react";

<Heart size={16} />
```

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
