import React, { useState, useEffect } from 'react';
import { Search, Sparkles, X, Loader2, ArrowRight } from 'lucide-react';

const SUGGESTED_DEVELOPERS = [
  { username: 'torvalds', label: 'Linus Torvalds' },
  { username: 'gaearon', label: 'Dan Abramov' },
  { username: 'shadcn', label: 'shadcn' },
  { username: 'yyx990803', label: 'Evan You' },
  { username: 'sindresorhus', label: 'Sindre Sorhus' },
  { username: 'kentcdodds', label: 'Kent C. Dodds' },
];

export function HeroSearch({ onSearch, isLoading, initialValue = '' }) {
  const [inputValue, setInputValue] = useState(initialValue);

  useEffect(() => {
    setInputValue(initialValue);
  }, [initialValue]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (trimmed) {
      onSearch(trimmed);
    }
  };

  const handleClear = () => {
    setInputValue('');
  };

  return (
    <section className="hero-section">
      <div className="hero-pill">
        <Sparkles size={14} />
        <span>Developer Intelligence & Profile Discovery</span>
      </div>

      <h1 className="hero-title">
        Explore GitHub <span className="gradient-text">Developers</span>
      </h1>

      <p className="hero-subtitle">
        Search any GitHub username to discover their projects, technologies, activity patterns,
        and developer profile metrics in real-time.
      </p>

      <form className="search-form-wrap" onSubmit={handleSubmit}>
        <div className="search-input-group">
          <div className="search-icon-leading">
            <Search size={20} />
          </div>

          <input
            type="text"
            className="search-main-input"
            placeholder="Enter GitHub username (e.g. torvalds)..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            disabled={isLoading}
            autoFocus
            aria-label="GitHub username"
          />

          {inputValue && (
            <button
              type="button"
              className="search-clear-btn"
              onClick={handleClear}
              aria-label="Clear search input"
            >
              <X size={18} />
            </button>
          )}

          <div className="kbd-shortcut" title="Press Ctrl+K or ⌘K to search anywhere">
            <span>⌘</span>
            <span>K</span>
          </div>

          <button
            type="submit"
            className="search-submit-btn"
            disabled={isLoading || !inputValue.trim()}
            aria-label="Search User"
          >
            {isLoading ? (
              <>
                <Loader2 size={16} className="spinner-icon" style={{ animation: 'spin 1s linear infinite' }} />
                <span>Searching...</span>
              </>
            ) : (
              <>
                <span>Explore</span>
                <ArrowRight size={16} />
              </>
            )}
          </button>
        </div>
      </form>

      <div className="quick-chips-wrap">
        <span className="chips-label">Popular:</span>
        {SUGGESTED_DEVELOPERS.map((dev) => (
          <button
            key={dev.username}
            type="button"
            className="quick-chip"
            onClick={() => {
              setInputValue(dev.username);
              onSearch(dev.username);
            }}
          >
            <span>{dev.label}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
