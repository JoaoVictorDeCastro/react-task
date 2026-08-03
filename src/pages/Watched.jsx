import { useState } from "react";
import { listWatched } from "../api/account";
import { usePaginatedList } from "../hooks/usePaginatedList";
import MovieCard from "../components/MovieCard";
import Pagination from "../components/Pagination";

export default function Watched() {
  const [search, setSearch] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");

  const { items, metadata, page, setPage, loading, error } = usePaginatedList(
    listWatched,
    { search: appliedSearch },
    12
  );

  function handleSubmit(e) {
    e.preventDefault();
    setAppliedSearch(search);
  }

  return (
    <div className="watched-page">
      <h2>Filmes Assistidos</h2>

      <form className="search-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Filtrar por nome..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="submit">Filtrar</button>
      </form>

      {loading && <p>Carregando...</p>}
      {error && <p>Erro ao carregar assistidos: {error.message}</p>}

      {!loading && !error && (
        <>
          <div className="movies-grid">
            {items.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
            {items.length === 0 && <p>Nenhum filme assistido ainda.</p>}
          </div>
          <Pagination metadata={metadata} page={page} setPage={setPage} />
        </>
      )}
    </div>
  );
}
