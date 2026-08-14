const RECENT_SEARCHES_KEY = 'ghe_recent_searches_v2';
const THEME_KEY = 'ghe_theme_preference';
const CACHE_PREFIX = 'ghe_cache_';
const MAX_RECENT_SEARCHES = 8;
const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes cache TTL

/**
 * Get recent searches list from localStorage
 */
export function getRecentSearches() {
  try {
    const raw = localStorage.getItem(RECENT_SEARCHES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.error('Failed to read recent searches:', err);
    return [];
  }
}

/**
 * Add a username to recent searches
 */
export function addRecentSearch(username, avatarUrl = null, name = null) {
  if (!username) return;
  try {
    const cleanUsername = username.trim();
    let searches = getRecentSearches();
    // Remove if already present
    searches = searches.filter((item) => item.username.toLowerCase() !== cleanUsername.toLowerCase());
    
    // Add to top
    searches.unshift({
      username: cleanUsername,
      avatarUrl: avatarUrl || `https://avatars.githubusercontent.com/${cleanUsername}`,
      name: name || cleanUsername,
      timestamp: Date.now(),
    });

    // Limit length
    if (searches.length > MAX_RECENT_SEARCHES) {
      searches = searches.slice(0, MAX_RECENT_SEARCHES);
    }

    localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(searches));
  } catch (err) {
    console.error('Failed to save recent search:', err);
  }
}

/**
 * Remove a specific recent search
 */
export function removeRecentSearch(username) {
  try {
    const searches = getRecentSearches().filter(
      (item) => item.username.toLowerCase() !== username.toLowerCase()
    );
    localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(searches));
    return searches;
  } catch (err) {
    console.error('Failed to remove recent search:', err);
    return [];
  }
}

/**
 * Clear all recent searches
 */
export function clearRecentSearches() {
  try {
    localStorage.removeItem(RECENT_SEARCHES_KEY);
  } catch (err) {
    console.error('Failed to clear recent searches:', err);
  }
}

/**
 * Theme persistence
 */
export function getStoredTheme() {
  try {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === 'dark' || stored === 'light') return stored;
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'dark'; // default to dark
  } catch {
    return 'dark';
  }
}

export function setStoredTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (err) {
    console.error('Failed to store theme:', err);
  }
}

/**
 * In-memory & localStorage request cache
 */
const memoryCache = new Map();

export function getCachedData(key) {
  // Check memory cache first
  const mem = memoryCache.get(key);
  if (mem && Date.now() - mem.timestamp < CACHE_TTL_MS) {
    return mem.data;
  }

  // Check localStorage
  try {
    const raw = sessionStorage.getItem(CACHE_PREFIX + key);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Date.now() - parsed.timestamp < CACHE_TTL_MS) {
        memoryCache.set(key, parsed);
        return parsed.data;
      }
    }
  } catch (e) {
    // Ignore storage quota/security errors
  }
  return null;
}

export function setCachedData(key, data) {
  const item = { data, timestamp: Date.now() };
  memoryCache.set(key, item);
  try {
    sessionStorage.setItem(CACHE_PREFIX + key, JSON.stringify(item));
  } catch (e) {
    // Ignore storage quota errors
  }
}
