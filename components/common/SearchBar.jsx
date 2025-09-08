import React, { useState } from "react";
export default function SearchBar({ placeholder = "Search jobs…", onSearch }) {
  const [q, setQ] = useState("");
  const submit = (e) => { e.preventDefault(); onSearch?.(q); };
  return (
    <form onSubmit={submit} className="row">
      <input className="input" value={q} onChange={(e) => setQ(e.target.value)} placeholder={placeholder} />
      <button className="btn btn-primary">Search</button>
    </form>
  );
}