import { Link } from "react-router-dom";
import { Star } from "lucide-react";
import "./ReviewCard.css";

export default function ReviewCard({ review, showMovie = false, actions = null }) {
  return (
    <div className="review-card">
      {showMovie && review.movie && (
        <Link to={`/filmes/${review.movie.id}`} className="review-poster">
          <img
            src={review.movie.posterImageUrl || "https://via.placeholder.com/80x110?text=%20"}
            alt={review.movie.title}
          />
        </Link>
      )}

      <div className="review-body">
        {showMovie && review.movie && (
          <div className="review-movie-row">
            <Link to={`/filmes/${review.movie.id}`} className="review-movie-title">
              {review.movie.title}
            </Link>
            <span className="review-movie-year">{review.movie.releaseYear}</span>
            <span className="review-rating">
              <Star size={14} fill="currentColor" /> {review.rating}
            </span>
          </div>
        )}

        <div className="review-header">
          <Link to={`/usuarios/${review.user.id}`} className="review-user">
            {review.user.avatarUrl ? (
              <img src={review.user.avatarUrl} alt={review.user.fullName} />
            ) : (
              <span className="avatar-initials">{review.user.initials}</span>
            )}
            <span>{review.user.fullName}</span>
          </Link>
          {!showMovie && (
            <span className="review-rating">
              <Star size={14} fill="currentColor" /> {review.rating}
            </span>
          )}
        </div>

        <p className="review-text">{review.text}</p>
        <span className="review-date">
          {new Date(review.createdAt).toLocaleDateString("pt-BR")}
        </span>

        {actions}
      </div>
    </div>
  );
}