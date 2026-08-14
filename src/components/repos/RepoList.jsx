import React, { useState, useMemo } from 'react';
import { RepoCard } from './RepoCard';
import { Search, FolderGit2, ChevronDown, Sparkles } from 'lucide-react';

const PAGE_SIZE = 8;

export function RepoList({ repos }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('ALL');
  const [selectedType, setSelectedType] = useState('ALL'); // ALL, SOURCE, FORK
  const [sortBy, setSortBy] = useState('STARS_DESC'); // STARS_DESC, FORKS_DESC, UPDATED_DESC, NAME_ASC
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  // Extract unique languages
  const availableLanguages = useMemo(() => {
    const langs = new Set();
    repos.forEach((r) => {
      if (r.language) langs.add(r.language);
    });
    return Array.from(langs).sort();
  }, [repos]);

  // Filter & sort repositories
  const filteredRepos = useMemo(() => {
    return repos
      .filter((repo) => {
        // Search by repo name or description
        if (searchTerm.trim()) {
          const term = searchTerm.toLowerCase();
          const matchesName = repo.name.toLowerCase().includes(term);
          const matchesDesc = repo.description?.toLowerCase().includes(term);
          if (!matchesName && !matchesDesc) return false;
        }

        // Language filter
        if (selectedLanguage !== 'ALL' && repo.language !== selectedLanguage) {
          return false;
        }

        // Type filter
        if (selectedType === 'SOURCE' && repo.fork) return false;
        if (selectedType === 'FORK' && !repo.fork) return false;

        return true;
      })
      .sort((a, b) => {
        switch (sortBy) {
          case 'STARS_DESC':
            return (b.stargazers_count || 0) - (a.stargazers_count || 0);
          case 'FORKS_DESC':
            return (b.forks_count || 0) - (a.forks_count || 0);
          case 'UPDATED_DESC':
            return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
          case 'NAME_ASC':
            return a.name.localeCompare(b.name);
          default:
            return 0;
        }
      });
  }, [repos, searchTerm, selectedLanguage, selectedType, sortBy]);

  const displayedRepos = filteredRepos.slice(0, visibleCount);
  const hasMore = visibleCount < filteredRepos.length;

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + PAGE_SIZE);
  };

  return (
    <section className="repos-section">
      <div className="repos-header-controls">
        <div className="repos-title-wrap">
          <FolderGit2 size={22} color="var(--primary-text)" />
          <h2 className="repos-section-title">Repositories</h2>
          <span className="repos-count-badge">
            {filteredRepos.length} {filteredRepos.length === 1 ? 'repo' : 'repos'}
          </span>
        </div>

        {/* Search, Filter and Sorting controls */}
        <div className="repo-filters-bar">
          <div className="repo-search-input-wrap">
            <Search size={14} className="repo-search-icon" />
            <input
              type="text"
              className="repo-search-input"
              placeholder="Find a repository..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              aria-label="Filter repositories"
            />
          </div>

          {/* Language filter */}
          <select
            className="select-filter"
            value={selectedLanguage}
            onChange={(e) => {
              setSelectedLanguage(e.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            aria-label="Filter by programming language"
          >
            <option value="ALL">All Languages</option>
            {availableLanguages.map((lang) => (
              <option key={lang} value={lang}>
                {lang}
              </option>
            ))}
          </select>

          {/* Type filter */}
          <select
            className="select-filter"
            value={selectedType}
            onChange={(e) => {
              setSelectedType(e.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            aria-label="Filter by repository type"
          >
            <option value="ALL">All Types</option>
            <option value="SOURCE">Sources (Original)</option>
            <option value="FORK">Forks</option>
          </select>

          {/* Sort selector */}
          <select
            className="select-filter"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort repositories"
          >
            <option value="STARS_DESC">Most Stars</option>
            <option value="FORKS_DESC">Most Forks</option>
            <option value="UPDATED_DESC">Recently Updated</option>
            <option value="NAME_ASC">Name (A-Z)</option>
          </select>
        </div>
      </div>

      {displayedRepos.length === 0 ? (
        <div className="state-box" style={{ padding: '2.5rem 1.5rem' }}>
          <p className="state-desc" style={{ marginBottom: 0 }}>
            No repositories match your current filter criteria. Try searching for a different keyword
            or clearing the filters.
          </p>
        </div>
      ) : (
        <>
          <div className="repos-grid">
            {displayedRepos.map((repo) => (
              <RepoCard key={repo.id} repo={repo} />
            ))}
          </div>

          {hasMore && (
            <div className="load-more-wrap">
              <button className="btn-secondary" onClick={handleLoadMore}>
                <span>Show More ({filteredRepos.length - visibleCount} remaining)</span>
                <ChevronDown size={16} />
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
