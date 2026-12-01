import { useEffect, useRef, useState } from "react";
import { searchAlbums } from "../services/albumSearchService.js";

const MIN_LENGTH = 2;
const DEBOUNCE_MS = 300; // Discogs allows 25-60 req/min

export function useAlbumSearch(q) {
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(null); // "live" | "submit" | null
  const latestRequest = useRef(0);

  const tooShort = q.trim().length < MIN_LENGTH;

  async function search(query, signal, source) {
    const requestId = ++latestRequest.current;
    setLoading(source);
    try {
      // Parse.Cloud.run can't be aborted, so drop the result if the query changed meanwhile.
      const body = await searchAlbums(query);
      if (signal?.aborted) return;
      setResults(body);
      setError("");
    } catch (e) {
      if (!signal?.aborted) setError(e.message);
    } finally {
      if (requestId === latestRequest.current) setLoading(null);
    }
  }

  useEffect(() => {
    if (tooShort) return;
    const ctrl = new AbortController();
    const t = setTimeout(() => search(q, ctrl.signal, "live"), DEBOUNCE_MS);
    return () => {
      clearTimeout(t);
      ctrl.abort();
    };
  }, [q]);

  return {
    results: tooShort ? [] : results,
    error,
    loading: tooShort ? null : loading,
    tooShort,
    searchNow: () => !tooShort && search(q, undefined, "submit"),
  };
}