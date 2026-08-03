import MovieCard from "./MovieCard";
import "./MovieCarousel.css";

export default function MovieCarousel({ title, movies }) {
  if (!movies || movies.length === 0) return null;

  return (
    <section className="movie-carousel">
      {title && <h3>{title}</h3>}
      <div className="carousel-track">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
}
