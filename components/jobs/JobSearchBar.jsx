// src/components/jobs/JobSearchBar.jsx
import React, { useState, useEffect } from "react";
import { debounce } from "../../utils/debounce";

/**
 * A small wrapper around a search input that debounces callback calls.
 * export default function component for consistency.
 */

export default function JobSearchBar({ initial = "", onSearch }) {
  const [q, setQ] = useState(initial);

  // debounce the onSearch callback
  useEffect(() => {
    const debounced = debounce(() => onSearch?.(q), 350);
    debounced();
    return () => {}; // debounce function handles timers internally
  }, [q, onSearch]);

  return (
    <form onSubmit={(e) => { e.preventDefault(); onSearch?.(q); }} className="row">
      <input className="input" placeholder="Search jobs or companies..." value={q} onChange={(e) => setQ(e.target.value)} />
      <button className="btn btn-primary">Search</button>
    </form>
  );
}
