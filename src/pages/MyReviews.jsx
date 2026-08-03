import { useState } from "react";
import { listMyReviews } from "../api/account";
import { updateReview, deleteReview } from "../api/reviews";
import { usePaginatedList } from "../hooks/usePaginatedList";
import ReviewCard from "../components/ReviewCard";
import ReviewModal from "../components/ReviewModal";
import Pagination from "../components/Pagination";

export default function MyReviews() {
  const { items, metadata, page, setPage, loading, error, reload } =
    usePaginatedList(listMyReviews, {}, 10);

  const [editingReview, setEditingReview] = useState(null);

  async function handleUpdate({ rating, text }) {
    await updateReview(editingReview.id, { rating, text });
    reload();
  }

  async function handleDelete(reviewId) {
    if (!confirm("Tem certeza que deseja apagar esta review?")) return;
    await deleteReview(reviewId);
    reload();
  }

  return (
    <div className="my-reviews-page">
      <h2>Minhas Reviews</h2>

      {loading && <p>Carregando...</p>}
      {error && <p>Erro ao carregar reviews: {error.message}</p>}

      {!loading && !error && (
        <>
          <div className="reviews-list">
            {items.map((review) => (
              <ReviewCard
                key={review.id}
                review={review}
                showMovie
                actions={
                  <div className="review-owner-actions">
                    <button onClick={() => setEditingReview(review)}>Editar</button>
                    <button onClick={() => handleDelete(review.id)}>Deletar</button>
                  </div>
                }
              />
            ))}
            {items.length === 0 && <p>Você ainda não fez nenhuma review.</p>}
          </div>
          <Pagination metadata={metadata} page={page} setPage={setPage} />
        </>
      )}

      {editingReview && (
        <ReviewModal
          initialRating={editingReview.rating}
          initialText={editingReview.text}
          onClose={() => setEditingReview(null)}
          onSubmit={handleUpdate}
        />
      )}
    </div>
  );
}
