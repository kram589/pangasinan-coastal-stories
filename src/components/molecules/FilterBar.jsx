export default function FilterBar({ query, setQuery, category, setCategory }) {
  const categories = ["All", "Nature", "Heritage", "Wellness"];
  return <div className="filter-bar">
    <label className="search-box">
      <span aria-hidden="true">⌕</span>
      <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search a destination..." aria-label="Search destinations" />
    </label>
    <div className="filter-pills" aria-label="Filter by category">
      {categories.map(value => <button key={value} className={category === value ? "filter-pill active" : "filter-pill"} onClick={() => setCategory(value)}>{value}</button>)}
    </div>
  </div>;
}