import { useEffect, useState } from "react";
import { getFeaturedMovies, listMovies } from "../api/movies";
import { getRandomReviews } from "../api/reviews";
import { listGenres } from "../api/genres";
import MovieCarousel from "../components/MovieCarousel";
import ReviewCard from "../components/ReviewCard";

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [genreCarousels, setGenreCarousels] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadHome() {
      setLoading(true);
      setError(null);
      try {
        const [featuredRes, genresRes, reviewsRes] = await Promise.all([
          getFeaturedMovies({ count: 10 }),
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

  if (loading) return <p>Carregando...</p>;
  if (error) return <p>Erro ao carregar a home: {error.message}</p>;

  return (
    <div className="home-page">
      <MovieCarousel title="Em destaque" movies={featured} />

      {genreCarousels.map(({ genre, movies }) => (
        <MovieCarousel key={genre.id} title={genre.name} movies={movies} />
      ))}

      <section className="random-reviews">
        <h3>Reviews da comunidade</h3>
        <div className="reviews-list">
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} showMovie />
          ))}
        </div>
      </section>
    </div>
  );
}
