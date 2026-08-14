import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/common/Header';
import { ToastContainer } from './components/common/Toast';
import { CommandPalette } from './components/common/CommandPalette';
import { HeroSearch } from './components/search/HeroSearch';
import { RecentSearches } from './components/search/RecentSearches';
import { ProfileHero } from './components/profile/ProfileHero';
import { StatsGrid } from './components/profile/StatsGrid';
import { ContributionGraph } from './components/profile/ContributionGraph';
import { DeveloperInsights } from './components/profile/DeveloperInsights';
import { Organizations } from './components/profile/Organizations';
import { RepoList } from './components/repos/RepoList';
import { ActivityTimeline } from './components/activity/ActivityTimeline';
import { ErrorDisplay } from './components/error/ErrorDisplay';
import {
  ProfileSkeleton,
  StatsSkeleton,
  InsightsSkeleton,
  RepoSkeleton,
} from './components/common/Skeleton';
import {
  fetchUserProfile,
  fetchUserRepos,
  fetchUserOrgs,
  fetchUserEvents,
  fetchUserContributions,
  calculateDeveloperInsights,
} from './services/githubApi';
import {
  getRecentSearches,
  addRecentSearch,
  removeRecentSearch,
  clearRecentSearches,
  getStoredTheme,
  setStoredTheme,
} from './utils/storage';
import Footer from './components/common/Footer';

export function App() {
  const [theme, setTheme] = useState(getStoredTheme);
  const [activeUsername, setActiveUsername] = useState('');
  const [searchInputValue, setSearchInputValue] = useState('');

  // Data states
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [orgs, setOrgs] = useState([]);
  const [events, setEvents] = useState([]);
  const [contributions, setContributions] = useState(null);
  const [insights, setInsights] = useState(null);

  // Status states
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // UI state
  const [recentSearches, setRecentSearches] = useState(getRecentSearches);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  // Apply theme to document
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.body.setAttribute('data-theme', theme);
    setStoredTheme(theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const addToast = (message, type = 'success') => {
    const id = Date.now() + Math.random().toString(36).substr(2, 4);
    setToasts((prev) => [...prev, { id, message, type }]);
  };

  const dismissToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Execute User Search
  const handleSearch = useCallback(async (rawUsername) => {
    const username = rawUsername.trim();
    if (!username) return;

    setIsLoading(true);
    setError(null);
    setActiveUsername(username);
    setSearchInputValue(username);

    // Update URL without page reload
    const url = new URL(window.location);
    url.searchParams.set('user', username);
    window.history.pushState({}, '', url);

    try {
      // 1. Fetch main user profile first
      const userData = await fetchUserProfile(username);
      setUser(userData);
      document.title = `${userData.name || userData.login} (@${userData.login}) — GitHub Explorer`;

      // Add to recent searches
      addRecentSearch(userData.login, userData.avatar_url, userData.name);
      setRecentSearches(getRecentSearches());

      // 2. Fetch repos, orgs, events, and contributions concurrently
      const [reposData, orgsData, eventsData, contribData] = await Promise.all([
        fetchUserRepos(username),
        fetchUserOrgs(username),
        fetchUserEvents(username),
        fetchUserContributions(username),
      ]);

      setRepos(reposData || []);
      setOrgs(orgsData || []);
      setEvents(eventsData || []);
      setContributions(contribData || null);

      // Calculate developer intelligence metrics
      const calculatedInsights = calculateDeveloperInsights(reposData || []);
      setInsights(calculatedInsights);
    } catch (err) {
      console.error('Search failed:', err);
      setUser(null);
      setRepos([]);
      setOrgs([]);
      setEvents([]);
      setContributions(null);
      setInsights(null);
      setError(err);
      document.title = `User Not Found — GitHub Explorer`;
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Return to Home / Landing View
  const handleGoHome = () => {
    setUser(null);
    setRepos([]);
    setOrgs([]);
    setEvents([]);
    setContributions(null);
    setInsights(null);
    setError(null);
    setActiveUsername('');
    setSearchInputValue('');
    document.title = 'GitHub User Explorer — Developer Intelligence & Profile Discovery';
    const url = new URL(window.location);
    url.searchParams.delete('user');
    window.history.pushState({}, '', url);
  };

  // Share profile
  const handleShareProfile = async () => {
    if (!user) return;
    const shareUrl = `${window.location.origin}${window.location.pathname}?user=${encodeURIComponent(user.login)}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: `${user.name || user.login} on GitHub`,
          text: `Check out @${user.login}'s GitHub profile intelligence on GitPulse Explorer!`,
          url: shareUrl,
        });
        addToast('Profile shared successfully!');
        return;
      } catch (err) {
        if (err.name !== 'AbortError') {
          console.log('Share canceled/fallback');
        }
      }
    }

    // Fallback: Copy to clipboard
    try {
      await navigator.clipboard.writeText(shareUrl);
      addToast('Profile link copied to clipboard!');
    } catch (err) {
      addToast('Failed to copy link', 'error');
    }
  };

  // Keyboard shortcut for Command Palette (⌘K / Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Initial load check for query parameter `?user=username`
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const userParam = params.get('user');
    if (userParam) {
      handleSearch(userParam);
    }
  }, [handleSearch]);

  // Handle browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      const userParam = params.get('user');
      if (userParam) {
        handleSearch(userParam);
      } else {
        handleGoHome();
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [handleSearch]);

  return (
    <div className="app-layout">
      {/* Top Navigation */}
      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        onGoHome={handleGoHome}
      />

      <main className="main-content">
        {/* Search Bar / Hero Section */}
        <HeroSearch
          onSearch={handleSearch}
          isLoading={isLoading}
          initialValue={searchInputValue}
        />

        {/* Show Recent Searches if no active profile and not loading */}
        {!user && !isLoading && !error && (
          <RecentSearches
            searches={recentSearches}
            onSelect={handleSearch}
            onRemove={(username) => {
              const updated = removeRecentSearch(username);
              setRecentSearches(updated);
              addToast(`Removed @${username} from recent searches`, 'info');
            }}
            onClearAll={() => {
              clearRecentSearches();
              setRecentSearches([]);
              addToast('Cleared recent searches', 'info');
            }}
          />
        )}

        {/* Loading Skeletons */}
        {isLoading && (
          <div>
            <ProfileSkeleton />
            <StatsSkeleton />
            <InsightsSkeleton />
            <RepoSkeleton />
          </div>
        )}

        {/* Error States */}
        {!isLoading && error && (
          <ErrorDisplay
            error={error}
            onRetry={() => handleSearch(activeUsername)}
            onGoHome={handleGoHome}
            onSearchUser={handleSearch}
          />
        )}

        {/* Active Profile Results */}
        {!isLoading && !error && user && (
          <div>
            {/* Profile Hero */}
            <ProfileHero user={user} onShare={handleShareProfile} />

            {/* Profile Statistics Grid */}
            <StatsGrid user={user} insights={insights} />

            {/* Contribution Calendar Heatmap */}
            <ContributionGraph contributionsData={contributions} isLoading={isLoading} />

            {/* Developer Insights & Composition */}
            <DeveloperInsights insights={insights} />

            {/* Organizations */}
            <Organizations orgs={orgs} />

            {/* Repositories Explorer */}
            <RepoList repos={repos} />

            {/* Activity Timeline */}
            <ActivityTimeline events={events} />
          </div>
        )}
      </main>

      <Footer />

      {/* Command Palette Modal */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onSearch={handleSearch}
        recentSearches={recentSearches}
        theme={theme}
        onToggleTheme={toggleTheme}
        onGoHome={handleGoHome}
        currentUser={user}
        onShareProfile={handleShareProfile}
      />

      {/* Floating Toast Notifications */}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
