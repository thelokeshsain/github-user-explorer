import { getCachedData, setCachedData } from '../utils/storage';

const GITHUB_API_BASE = 'https://api.github.com';

/**
 * Handle API responses and throw structured errors
 */
async function handleResponse(response) {
  const rateLimitRemaining = response.headers.get('x-ratelimit-remaining');
  const rateLimitReset = response.headers.get('x-ratelimit-reset');

  if (response.status === 404) {
    const err = new Error('GitHub user not found');
    err.status = 404;
    err.type = 'USER_NOT_FOUND';
    throw err;
  }

  if (response.status === 403 || response.status === 429) {
    const err = new Error('GitHub API rate limit exceeded');
    err.status = 403;
    err.type = 'RATE_LIMIT';
    err.rateLimitReset = rateLimitReset ? new Date(parseInt(rateLimitReset, 10) * 1000) : null;
    throw err;
  }

  if (!response.ok) {
    const err = new Error(`GitHub API Error: ${response.statusText || response.status}`);
    err.status = response.status;
    err.type = 'API_ERROR';
    throw err;
  }

  const data = await response.json();
  return {
    data,
    meta: {
      rateLimitRemaining: rateLimitRemaining ? parseInt(rateLimitRemaining, 10) : null,
      rateLimitReset: rateLimitReset ? new Date(parseInt(rateLimitReset, 10) * 1000) : null,
    },
  };
}

/**
 * Fetch GitHub user profile data
 */
export async function fetchUserProfile(username) {
  const cleanUsername = username.trim();
  const cacheKey = `user_${cleanUsername.toLowerCase()}`;
  const cached = getCachedData(cacheKey);
  if (cached) return cached;

  try {
    const response = await fetch(`${GITHUB_API_BASE}/users/${cleanUsername}`, {
      headers: {
        Accept: 'application/vnd.github.v3+json',
      },
    });

    const { data } = await handleResponse(response);
    setCachedData(cacheKey, data);
    return data;
  } catch (error) {
    if (!navigator.onLine) {
      const err = new Error('No internet connection. Please check your network.');
      err.type = 'OFFLINE';
      throw err;
    }
    throw error;
  }
}

/**
 * Fetch user repositories (up to 100 most recently updated)
 */
export async function fetchUserRepos(username) {
  const cleanUsername = username.trim();
  const cacheKey = `repos_${cleanUsername.toLowerCase()}`;
  const cached = getCachedData(cacheKey);
  if (cached) return cached;

  try {
    const response = await fetch(
      `${GITHUB_API_BASE}/users/${cleanUsername}/repos?per_page=100&sort=updated`,
      {
        headers: {
          Accept: 'application/vnd.github.v3+json',
        },
      }
    );

    const { data } = await handleResponse(response);
    setCachedData(cacheKey, data);
    return data;
  } catch (error) {
    console.error('Failed to fetch repositories:', error);
    return [];
  }
}

/**
 * Fetch user organizations
 */
export async function fetchUserOrgs(username) {
  const cleanUsername = username.trim();
  const cacheKey = `orgs_${cleanUsername.toLowerCase()}`;
  const cached = getCachedData(cacheKey);
  if (cached) return cached;

  try {
    const response = await fetch(`${GITHUB_API_BASE}/users/${cleanUsername}/orgs?per_page=50`, {
      headers: {
        Accept: 'application/vnd.github.v3+json',
      },
    });

    const { data } = await handleResponse(response);
    setCachedData(cacheKey, data);
    return data;
  } catch (error) {
    console.error('Failed to fetch organizations:', error);
    return [];
  }
}

/**
 * Fetch user public activity events
 */
export async function fetchUserEvents(username) {
  const cleanUsername = username.trim();
  const cacheKey = `events_${cleanUsername.toLowerCase()}`;
  const cached = getCachedData(cacheKey);
  if (cached) return cached;

  try {
    const response = await fetch(
      `${GITHUB_API_BASE}/users/${cleanUsername}/events/public?per_page=30`,
      {
        headers: {
          Accept: 'application/vnd.github.v3+json',
        },
      }
    );

    const { data } = await handleResponse(response);
    setCachedData(cacheKey, data);
    return data;
  } catch (error) {
    console.error('Failed to fetch user events:', error);
    return [];
  }
}

/**
 * Fetch user contribution activity data (last year)
 */
export async function fetchUserContributions(username) {
  const cleanUsername = username.trim();
  const cacheKey = `contrib_${cleanUsername.toLowerCase()}`;
  const cached = getCachedData(cacheKey);
  if (cached) return cached;

  try {
    const response = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${cleanUsername}?y=last`
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch contributions: ${response.statusText}`);
    }

    const data = await response.json();
    setCachedData(cacheKey, data);
    return data;
  } catch (error) {
    console.warn('Could not fetch external contribution graph:', error);
    return null;
  }
}


/**
 * Aggregated developer profile intelligence from API responses
 */
export function calculateDeveloperInsights(repos = []) {
  if (!repos || repos.length === 0) {
    return {
      totalStars: 0,
      totalForks: 0,
      originalRepos: 0,
      forkedRepos: 0,
      archivedRepos: 0,
      languages: [],
      mostStarredRepo: null,
    };
  }

  let totalStars = 0;
  let totalForks = 0;
  let originalRepos = 0;
  let forkedRepos = 0;
  let archivedRepos = 0;
  const languageCounts = {};

  let mostStarredRepo = null;

  for (const repo of repos) {
    const stars = repo.stargazers_count || 0;
    const forks = repo.forks_count || 0;
    totalStars += stars;
    totalForks += forks;

    if (repo.fork) {
      forkedRepos++;
    } else {
      originalRepos++;
    }

    if (repo.archived) {
      archivedRepos++;
    }

    if (repo.language) {
      languageCounts[repo.language] = (languageCounts[repo.language] || 0) + 1;
    }

    if (!mostStarredRepo || stars > (mostStarredRepo.stargazers_count || 0)) {
      mostStarredRepo = repo;
    }
  }

  // Calculate language distribution percentages
  const totalWithLanguage = Object.values(languageCounts).reduce((a, b) => a + b, 0);
  const languages = Object.entries(languageCounts)
    .map(([name, count]) => ({
      name,
      count,
      percentage: totalWithLanguage > 0 ? ((count / totalWithLanguage) * 100).toFixed(1) : 0,
    }))
    .sort((a, b) => b.count - a.count);

  return {
    totalStars,
    totalForks,
    originalRepos,
    forkedRepos,
    archivedRepos,
    languages,
    mostStarredRepo,
  };
}
