export default function FilterBar({ filters, setFilters }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <input
        type="text"
        placeholder="Search by title..."
        value={filters.title}
        onChange={e => setFilters({ ...filters, title: e.target.value })}
      />
      <select
        value={filters.type}
        onChange={e => setFilters({ ...filters, type: e.target.value })}
      >
        <option value="">All Types</option>
        <option value="Full-time">Full-time</option>
        <option value="Part-time">Part-time</option>
        <option value="Internship">Internship</option>
      </select>
    </div>
  );
}
