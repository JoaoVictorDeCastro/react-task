import { Link } from "react-router-dom";
import "./MovieCard.css";

export default function MovieCard({ movie }) {
  return (
    <Link to={`/filmes/${movie.id}`} className="movie-card">
      <img
        src={movie.posterImageUrl || "https://via.placeholder.com/200x300?text=Sem+Imagem"}
        alt={movie.title}
      />
      <h4>{movie.title}</h4>
      <span>{movie.releaseYear}</span>
      <div className="movie-card-genres">
        {movie.genres?.map((g) => (
          <span key={g.id} className="genre-tag">
            {g.name}
          </span>
        ))}
      </div>
    </Link>
  );
}
