import { useState, useMemo } from 'react';
import posts from './data/posts.json';
import PostCard from './components/PostCard';
import SearchBar from './components/SearchBar';
import FilterBar from './components/FilterBar';
import './App.css';

// Derive unique categories from data
const ALL_CATEGORIES = [...new Set(posts.map((p) => p.category))].sort();

function App() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory =
        activeCategory === 'All' || post.category === activeCategory;
      const matchesSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.author.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [query, activeCategory]);

  return (
    <div className="blog-layout">
      {/* Header */}
      <header className="blog-header">
        <div className="blog-header__inner">
          <div className="blog-header__brand">
            <span className="blog-header__logo" aria-hidden="true">✦</span>
            <span className="blog-header__name">DevBlog</span>
          </div>
          <p className="blog-header__tagline">Thoughts on code, design &amp; the web</p>
        </div>
      </header>

      {/* Controls */}
      <section className="blog-controls" aria-label="Search and filter">
        <SearchBar value={query} onChange={setQuery} />
        <FilterBar
          categories={ALL_CATEGORIES}
          active={activeCategory}
          onChange={setActiveCategory}
        />
      </section>

      {/* Results summary */}
      <main className="blog-main">
        <p className="blog-results-count" aria-live="polite">
          {filtered.length === 0
            ? 'No posts found'
            : `${filtered.length} post${filtered.length === 1 ? '' : 's'} found`}
        </p>

        {filtered.length > 0 ? (
          <div className="blog-grid">
            {filtered.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="blog-empty">
            <span className="blog-empty__icon" aria-hidden="true">🔍</span>
            <p>No posts match your search. Try adjusting the filters.</p>
            <button
              className="blog-empty__reset"
              onClick={() => { setQuery(''); setActiveCategory('All'); }}
            >
              Reset filters
            </button>
          </div>
        )}
      </main>

      <footer className="blog-footer">
        <p>© 2026 DevBlog · Built with React &amp; Vite</p>
      </footer>
    </div>
  );
}

export default App;
