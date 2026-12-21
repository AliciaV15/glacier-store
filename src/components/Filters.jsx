import { CATEGORIES } from '../utils/categories';

export default function Filters({ search, onSearch, category, onCategory }) {
  return (
    <div className="filters">
      <input type="search" placeholder="Search products" aria-label="Search products"
        value={search} onChange={(e) => onSearch(e.target.value)} />
      {Object.keys(CATEGORIES).map((name) => (
        <button key={name} aria-pressed={category === name} onClick={() => onCategory(name)}>
          {name}
        </button>
      ))}
    </div>
  );
}