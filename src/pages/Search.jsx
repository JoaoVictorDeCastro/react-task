import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { listMovies } from "../api/movies";
import { listGenres } from "../api/genres";
import { usePaginatedList } from "../hooks/usePaginatedList";
import MovieCard from "../components/MovieCard";
import Pagination from "../components/Pagination";

export default function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQ = searchParams.get("q") || "";

  const [queryInput, setQueryInput] = useState(initialQ);
  const [appliedQuery, setAppliedQuery] = useState(initialQ);

  const [allGenres, setAllGenres] = useState([]);
  const [showFilterPicker, setShowFilterPicker] = useState(false);
  const [selectedGenreIds, setSelectedGenreIds] = useState([]);

  useEffect(() => {
    listGenres().then((res) => setAllGenres(res.data));
  }, []);

  // Mantem a URL sincronizada com a busca aplicada
  useEffect(() => {
    setSearchParams(appliedQuery ? { q: appliedQuery } : {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [appliedQuery]);

  const { items, metadata, page, setPage, loading, error } = usePaginatedList(
    listMovies,
    { q: appliedQuery, genreIds: selectedGenreIds },
    20
  );

  function handleSearchSubmit(e) {
    e.preventDefault();
    setAppliedQuery(queryInput);
  }

  function addFilter(genreId) {
    if (!selectedGenreIds.includes(genreId)) {
      setSelectedGenreIds([...selectedGenreIds, genreId]);
    }
    setShowFilterPicker(false);
  }

  function removeFilter(genreId) {
    setSelectedGenreIds(selectedGenreIds.filter((id) => id !== genreId));
  }

  const availableGenres = allGenres.filter(
    (g) => !selectedGenreIds.includes(g.id)
  );

  return (
    <div className="search-page">
      <h2>Pesquisa</h2>

      <form className="search-form" onSubmit={handleSearchSubmit}>
        <input
          type="text"
          placeholder="Buscar por titulo..."
          value={queryInput}
          onChange={(e) => setQueryInput(e.target.value)}
        />
        <button type="submit">Pesquisar</button>
      </form>

      <div className="filters-bar">
        <div className="applied-filters">
          {selectedGenreIds.map((id) => {
            const genre = allGenres.find((g) => g.id === id);
            return (
              <span key={id} className="filter-chip">
                {genre?.name || id}
                <button onClick={() => removeFilter(id)}>✕</button>
              </span>
            );
          })}
        </div>

        <div className="add-filter-wrapper">
          <button onClick={() => setShowFilterPicker((v) => !v)}>
            + Adicionar filtro
          </button>

          {showFilterPicker && (
            <ul className="filter-picker-dropdown">
              {availableGenres.length === 0 && <li>Sem mais filtros disponíveis</li>}
              {availableGenres.map((genre) => (
                <li key={genre.id}>
                  <button onClick={() => addFilter(genre.id)}>{genre.name}</button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {loading && <p>Carregando...</p>}
      {error && <p>Erro ao buscar filmes: {error.message}</p>}

      {!loading && !error && (
        <>
          <div className="movies-grid">
            {items.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
            {items.length === 0 && <p>Nenhum filme encontrado.</p>}
          </div>
          <Pagination metadata={metadata} page={page} setPage={setPage} />
        </>
      )}
    </div>
  );
}
