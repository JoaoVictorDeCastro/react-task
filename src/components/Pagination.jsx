export default function Pagination({ metadata, page, setPage }) {
  if (!metadata || metadata.lastPage <= 1) return null;

  const pages = [];
  for (let i = 1; i <= metadata.lastPage; i++) {
    pages.push(i);
  }

  return (
    <div className="pagination">
      <button disabled={page <= 1} onClick={() => setPage(page - 1)}>
        Anterior
      </button>

      {pages.map((p) => (
        <button
          key={p}
          className={p === page ? "active" : ""}
          onClick={() => setPage(p)}
        >
          {p}
        </button>
      ))}

      <button disabled={page >= metadata.lastPage} onClick={() => setPage(page + 1)}>
        Proxima
      </button>
    </div>
  );
}
