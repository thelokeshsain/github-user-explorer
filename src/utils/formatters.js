/**
 * Format numbers with K/M abbreviations
 */
export function formatCompactNumber(num) {
  if (num === null || num === undefined) return '0';
  if (num >= 1_000_000) {
    return (num / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
  }
  if (num >= 1_000) {
    return (num / 1_000).toFixed(1).replace(/\.0$/, '') + 'k';
  }
  return num.toLocaleString();
}

/**
 * Format date to full readable string (e.g. "August 14, 2024")
 */
export function formatDate(dateString) {
  if (!dateString) return 'Unknown';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

/**
 * Format relative time ago (e.g. "3 days ago", "just now")
 */
export function formatTimeAgo(dateString) {
  if (!dateString) return 'Never';
  const date = new Date(dateString);
  const now = new Date();
  const seconds = Math.floor((now - date) / 1000);

  if (seconds < 60) return 'just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo ago`;
  const years = Math.floor(days / 365);
  return `${years}y ago`;
}

/**
 * Calculate account age in years and months
 */
export function calculateAccountAge(createdAt) {
  if (!createdAt) return 'Unknown';
  const created = new Date(createdAt);
  const now = new Date();
  
  let years = now.getFullYear() - created.getFullYear();
  let months = now.getMonth() - created.getMonth();
  
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  
  if (years > 0) {
    return `${years} yr${years > 1 ? 's' : ''}${months > 0 ? `, ${months} mo` : ''}`;
  }
  return `${months} month${months !== 1 ? 's' : ''}`;
}

/**
 * Calculate followers-to-following ratio
 */
export function calculateRatio(followers, following) {
  if (!following || following === 0) {
    return followers > 0 ? `${followers}:0` : '1.0';
  }
  const ratio = (followers / following).toFixed(2);
  return ratio;
}

/**
 * Ensure clean safe external URL
 */
export function sanitizeUrl(url) {
  if (!url) return '';
  const trimmed = url.trim();
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed;
  }
  return `https://${trimmed}`;
}
