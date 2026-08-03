import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getFeaturedMovies, listMovies } from "../api/movies";
import { getRandomReviews } from "../api/reviews";
import { listGenres } from "../api/genres";
import MovieCarousel from "../components/MovieCarousel";
import ReviewCard from "../components/ReviewCard";
import "./Home.css";

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [genreCarousels, setGenreCarousels] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [heroIndex, setHeroIndex] = useState(0);

  useEffect(() => {
    async function loadHome() {
      setLoading(true);
      setError(null);
      try {
        const [featuredRes, genresRes, reviewsRes] = await Promise.all([
          getFeaturedMovies({ count: 8 }),
          listGenres(),
          getRandomReviews({ count: 8 }),
        ]);

        setFeatured(featuredRes.data);
        setReviews(reviewsRes.data);

        // Para cada genero, busca uma pequena lista de filmes daquela categoria
        const genres = genresRes.data;
        const perGenre = await Promise.all(
          genres.map((genre) =>
            listMovies({ genreIds: [genre.id], perPage: 10 }).then((res) => ({
              genre,
              movies: res.data,
            }))
          )
        );

        setGenreCarousels(perGenre.filter((g) => g.movies.length > 0));
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    }

    loadHome();
  }, []);

  // Troca automatica do slide do hero a cada 5s
  useEffect(() => {
    if (featured.length < 2) return;
    const interval = setInterval(() => {
      setHeroIndex((i) => (i + 1) % featured.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [featured.length]);

  if (loading) return <p className="page-loading">Carregando...</p>;
  if (error) return <p className="page-error">Erro ao carregar a home: {error.message}</p>;

  const heroMovie = featured[heroIndex];

  return (
    <div className="home-page">
      {heroMovie && (
        <section className="hero-banner">
          <Link to={`/filmes/${heroMovie.id}`} className="hero-banner-link">
            <img
              src={
                heroMovie.posterImageUrl ||
                "https://via.placeholder.com/1200x420?text=Film%7BIN%7Dhos"
              }
              alt={heroMovie.title}
            />
            <div className="hero-banner-overlay">
              <h2>{heroMovie.title}</h2>
              <span>{heroMovie.releaseYear}</span>
            </div>
          </Link>

          <div className="hero-dots">
            {featured.map((movie, index) => (
              <button
                key={movie.id}
                className={index === heroIndex ? "active" : ""}
                onClick={() => setHeroIndex(index)}
                aria-label={`Mostrar ${movie.title}`}
              />
            ))}
          </div>
        </section>
      )}

      {genreCarousels.map(({ genre, movies }) => (
        <MovieCarousel key={genre.id} title={genre.name} movies={movies} />
      ))}

      <section className="random-reviews">
        <h3>Reviews</h3>
        <div className="reviews-list">
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} showMovie />
          ))}
        </div>
      </section>
    </div>
  );
}
