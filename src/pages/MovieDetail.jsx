import { useEffect, useState, useCallback } from "react";
import { useParams } from "react-router-dom";
import { getMovie } from "../api/movies";
import { listReviews, createOrUpdateReview, deleteReview } from "../api/reviews";
import { addFavorite, removeFavorite, addWatched, removeWatched } from "../api/account";
import { useAuth } from "../context/AuthContext";
import ReviewCard from "../components/ReviewCard";
import ReviewModal from "../components/ReviewModal";
import Pagination from "../components/Pagination";

export default function MovieDetail() {
  const { id } = useParams();
  const { isAuthenticated, user } = useAuth();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [reviews, setReviews] = useState([]);
  const [reviewsMeta, setReviewsMeta] = useState(null);
  const [page, setPage] = useState(1);

  const [showModal, setShowModal] = useState(false);
  const [editingReview, setEditingReview] = useState(null);
  const [togglingFavorite, setTogglingFavorite] = useState(false);
  const [togglingWatched, setTogglingWatched] = useState(false);

  const loadMovie = useCallback(() => {
    setLoading(true);
    getMovie(id)
      .then((res) => setMovie(res.data))
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, [id]);

  const loadReviews = useCallback(() => {
    listReviews({ movieId: id, page, perPage: 10 }).then((res) => {
      setReviews(res.data);
      setReviewsMeta(res.metadata);
    });
  }, [id, page]);

  useEffect(() => {
    loadMovie();
  }, [loadMovie]);

  useEffect(() => {
    loadReviews();
  }, [loadReviews]);

  async function handleToggleFavorite() {
    if (!movie) return;
    setTogglingFavorite(true);
    try {
      if (movie.isFavorite) {
        await removeFavorite(movie.id);
      } else {
        await addFavorite(movie.id);
      }
      setMovie((m) => ({ ...m, isFavorite: !m.isFavorite }));
    } catch (err) {
      alert(err.message || "Erro ao atualizar favoritos.");
    } finally {
      setTogglingFavorite(false);
    }
  }

  async function handleToggleWatched() {
    if (!movie) return;
    setTogglingWatched(true);
    try {
      if (movie.isWatched) {
        await removeWatched(movie.id);
      } else {
        await addWatched(movie.id);
      }
      setMovie((m) => ({ ...m, isWatched: !m.isWatched }));
    } catch (err) {
      alert(err.message || "Erro ao atualizar assistidos.");
    } finally {
      setTogglingWatched(false);
    }
  }

  async function handleSubmitReview({ rating, text }) {
    // POST /reviews faz upsert por (userId, movieId), entao serve tanto para criar quanto editar a propria review
    await createOrUpdateReview({ movieId: movie.id, rating, text });
    setEditingReview(null);
    loadMovie();
    loadReviews();
  }

  function openNewReviewModal() {
    setEditingReview(null);
    setShowModal(true);
  }

  function openEditReviewModal(review) {
    setEditingReview(review);
    setShowModal(true);
  }

  async function handleDeleteOwnReview(reviewId) {
    if (!confirm("Tem certeza que deseja apagar sua review?")) return;
    await deleteReview(reviewId);
    loadMovie();
    loadReviews();
  }

  if (loading) return <p>Carregando...</p>;
  if (error) return <p>Erro ao carregar filme: {error.message}</p>;
  if (!movie) return <p>Filme não encontrado.</p>;

  return (
    <div className="movie-detail-page">
      <div className="movie-banner">
        <img
          src={movie.bannerImageUrl || movie.posterImageUrl || ""}
          alt={movie.title}
        />
      </div>

      <div className="movie-info">
        <h1>{movie.title}</h1>
        <p className="movie-meta">
          {movie.releaseYear} • {movie.durationMinutes} min • {movie.ageRating}
        </p>
        {movie.contentWarning && (
          <p className="content-warning">Aviso: {movie.contentWarning}</p>
        )}
        <div className="movie-genres">
          {movie.genres?.map((g) => (
            <span key={g.id} className="genre-tag">
              {g.name}
            </span>
          ))}
        </div>

        <p className="movie-synopsis">{movie.synopsis}</p>

        {movie.cast && (
          <p className="movie-cast">
            <strong>Elenco:</strong> {movie.cast}
          </p>
        )}

        <p className="movie-rating">
          Nota média: {movie.avgRating ?? "Sem avaliações"} ({movie.reviewCount}{" "}
          reviews)
        </p>

        <div className="movie-actions">
          <button disabled={!isAuthenticated || togglingFavorite} onClick={handleToggleFavorite}>
            {movie.isFavorite ? "Remover dos favoritos" : "Favoritar"}
          </button>

          <button disabled={!isAuthenticated || togglingWatched} onClick={handleToggleWatched}>
            {movie.isWatched ? "Remover de assistidos" : "Marcar como assistido"}
          </button>

          <button disabled={!isAuthenticated} onClick={openNewReviewModal}>
            Deixar uma review
          </button>
        </div>
      </div>

      <section className="movie-reviews">
        <h3>Reviews</h3>
        <div className="reviews-list">
          {reviews.map((review) => (
            <ReviewCard
              key={review.id}
              review={review}
              actions={
                isAuthenticated && review.user.id === user.id ? (
                  <div className="review-owner-actions">
                    <button onClick={() => openEditReviewModal(review)}>Editar</button>
                    <button onClick={() => handleDeleteOwnReview(review.id)}>
                      Deletar
                    </button>
                  </div>
                ) : null
              }
            />
          ))}
        </div>
        <Pagination metadata={reviewsMeta} page={page} setPage={setPage} />
      </section>

      {showModal && (
        <ReviewModal
          initialRating={editingReview?.rating || 0}
          initialText={editingReview?.text || ""}
          onClose={() => {
            setShowModal(false);
            setEditingReview(null);
          }}
          onSubmit={handleSubmitReview}
        />
      )}
    </div>
  );
}
