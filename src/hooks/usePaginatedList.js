import { useEffect, useState, useCallback } from "react";

/**
 * Hook generico para listas paginadas.
 * @param {(params: object) => Promise<{data: any[], metadata: object}>} fetchFn
 * @param {object} extraParams - parametros extras (ex: search, filtros) que reiniciam a pagina ao mudar
 * @param {number} perPage
 */
export function usePaginatedList(fetchFn, extraParams = {}, perPage = 20) {
  const [items, setItems] = useState([]);
  const [metadata, setMetadata] = useState(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const extraKey = JSON.stringify(extraParams);

  // Sempre que os filtros mudam, volta para a pagina 1
  useEffect(() => {
    setPage(1);
  }, [extraKey]);

  const load = useCallback(() => {
    setLoading(true);
    setError(null);
    fetchFn({ ...extraParams, page, perPage })
      .then((res) => {
        setItems(res.data);
        setMetadata(res.metadata || null);
      })
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [extraKey, page, perPage]);

  useEffect(() => {
    load();
  }, [load]);

  return {
    items,
    metadata,
    page,
    setPage,
    loading,
    error,
    reload: load,
  };
}
