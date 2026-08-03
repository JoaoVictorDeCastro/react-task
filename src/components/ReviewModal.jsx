import { useState } from "react";

const STAR_VALUES = [0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5];

export default function ReviewModal({ initialRating = 0, initialText = "", onClose, onSubmit }) {
  const [rating, setRating] = useState(initialRating);
  const [text, setText] = useState(initialText);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!rating) {
      setError("Selecione uma quantidade de estrelas.");
      return;
    }
    if (!text.trim()) {
      setError("Escreva o texto da sua review.");
      return;
    }

    setSubmitting(true);
    setError(null);
    try {
      await onSubmit({ rating, text: text.trim() });
      onClose();
    } catch (err) {
      setError(err.message || "Erro ao enviar review.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          ✕
        </button>
        <h3>Escreva sua review</h3>

        <form onSubmit={handleSubmit}>
          <div className="star-picker">
            {STAR_VALUES.map((value) => (
              <button
                type="button"
                key={value}
                className={`star-btn ${rating >= value ? "selected" : ""}`}
                onClick={() => setRating(value)}
                aria-label={`${value} estrelas`}
              >
                ⭐
              </button>
            ))}
            <span className="rating-value">{rating || "-"} / 5</span>
          </div>

          <textarea
            placeholder="O que voce achou do filme?"
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={2000}
            rows={5}
          />

          {error && <p className="form-error">{error}</p>}

          <div className="modal-actions">
            <button type="button" onClick={onClose} disabled={submitting}>
              Cancelar
            </button>
            <button type="submit" disabled={submitting}>
              {submitting ? "Enviando..." : "Enviar review"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
