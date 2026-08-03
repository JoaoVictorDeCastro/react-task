import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getUser, getUserFavorites, getUserWatched, getUserReviews } from "../api/users";
import MovieCarousel from "../components/MovieCarousel";
import ReviewCard from "../components/ReviewCard";

export default function UserProfile() {
  const { id } = useParams();

  const [profile, setProfile] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [watched, setWatched] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    Promise.all([
      getUser(id),
      getUserFavorites(id, { perPage: 10 }),
      getUserWatched(id, { perPage: 10 }),
      getUserReviews(id, { perPage: 10 }),
    ])
      .then(([userRes, favRes, watchedRes, reviewsRes]) => {
        setProfile(userRes.data);
        setFavorites(favRes.data);
        setWatched(watchedRes.data);
        setReviews(reviewsRes.data);
      })
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p>Carregando...</p>;
  if (error) return <p>Erro ao carregar perfil: {error.message}</p>;
  if (!profile) return <p>Usuário não encontrado.</p>;

  return (
    <div className="user-profile-page">
      <div className="profile-header">
        {profile.avatarUrl ? (
          <img src={profile.avatarUrl} alt={profile.fullName} />
        ) : (
          <span className="avatar-initials large">{profile.initials}</span>
        )}
        <h2>{profile.fullName}</h2>
      </div>

      <MovieCarousel title="Favoritos" movies={favorites} />
      <MovieCarousel title="Assistidos" movies={watched} />

      <section className="user-reviews">
        <h3>Reviews</h3>
        <div className="reviews-list">
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} showMovie />
          ))}
          {reviews.length === 0 && <p>Nenhuma review ainda.</p>}
        </div>
      </section>
    </div>
  );
}
