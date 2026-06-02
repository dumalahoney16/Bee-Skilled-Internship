import './FilterBar.css';

function FilterBar({ categories, active, onChange }) {
  return (
    <nav className="filter-bar" aria-label="Filter posts by category">
      <ul className="filter-bar__list" role="list">
        <li>
          <button
            className={`filter-bar__btn${active === 'All' ? ' filter-bar__btn--active' : ''}`}
            onClick={() => onChange('All')}
            aria-pressed={active === 'All'}
          >
            All
          </button>
        </li>
        {categories.map((cat) => (
          <li key={cat}>
            <button
              className={`filter-bar__btn${active === cat ? ' filter-bar__btn--active' : ''}`}
              onClick={() => onChange(cat)}
              aria-pressed={active === cat}
            >
              {cat}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default FilterBar;
