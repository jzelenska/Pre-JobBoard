// src/components/jobs/JobFilters.jsx
import React, { useState, useEffect } from "react";

/**
 * JobFilters emits { location, type, minSalary } via onChange.
 * Kept as default export.
 */

export default function JobFilters({ initial = {}, onChange }) {
  const [location, setLocation] = useState(initial.location || "");
  const [type, setType] = useState(initial.type || "");
  const [minSalary, setMinSalary] = useState(initial.minSalary || "");

  useEffect(() => {
    // emit structured filters when any change occurs (debounce could be added)
    const payload = { location: location.trim() || undefined, type: type || undefined, minSalary: minSalary ? Number(minSalary) : undefined };
    onChange?.(payload);
  }, [location, type, minSalary, onChange]);

  return (
    <div className="row" style={{ alignItems: "center" }}>
      <input className="input" placeholder="Location" value={location} onChange={(e) => setLocation(e.target.value)} />
      <select className="input" value={type} onChange={(e) => setType(e.target.value)}>
        <option value="">Any type</option>
        <option value="full">Full-time</option>
        <option value="part">Part-time</option>
        <option value="contract">Contract</option>
      </select>
      <input className="input" type="number" placeholder="Min salary (numbers only)" value={minSalary} onChange={(e) => setMinSalary(e.target.value)} />
    </div>
  );
}
