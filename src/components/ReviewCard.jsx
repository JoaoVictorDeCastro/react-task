import { Link } from "react-router-dom";

export default function ReviewCard({ review, showMovie = false, actions = null }) {
  return (
    <div className="review-card">
      <div className="review-header">
        <Link to={`/usuarios/${review.user.id}`} className="review-user">
          {review.user.avatarUrl ? (
            <img src={review.user.avatarUrl} alt={review.user.fullName} />
          ) : (
            <span className="avatar-initials">{review.user.initials}</span>
          )}
          <span>{review.user.fullName}</span>
        </Link>
        <span className="review-rating">⭐ {review.rating}</span>
      </div>

      {showMovie && review.movie && (
        <Link to={`/filmes/${review.movie.id}`} className="review-movie-title">
          {review.movie.title}
        </Link>
      )}

      <p className="review-text">{review.text}</p>
      <span className="review-date">
        {new Date(review.createdAt).toLocaleDateString("pt-BR")}
      </span>

      {actions}
    </div>
  );
}
