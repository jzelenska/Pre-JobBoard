import React from 'react';

export default function JobSearchForm({ filters, setFilters }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <form className="mb-3">
      <input
        className="form-control mb-2"
        name="title"
        placeholder="Search by title"
        value={filters.title}
        onChange={handleChange}
      />
      <input
        className="form-control mb-2"
        name="location"
        placeholder="Search by location"
        value={filters.location}
        onChange={handleChange}
      />
      <select
        className="form-control"
        name="type"
        value={filters.type}
        onChange={handleChange}
      >
        <option value="">All Types</option>
        <option>Full-Time</option>
        <option>Part-Time</option>
        <option>Internship</option>
      </select>
    </form>
  );
}
