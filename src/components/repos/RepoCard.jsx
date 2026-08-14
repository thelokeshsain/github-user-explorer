import React from 'react';
import { Star, GitFork, AlertCircle, ExternalLink, Scale, GitBranch } from 'lucide-react';
import { getLanguageColor } from '../../utils/languageColors';
import { formatCompactNumber, formatTimeAgo } from '../../utils/formatters';

export function RepoCard({ repo }) {
  if (!repo) return null;

  return (
    <div className="repo-card">
      <div className="repo-card-top">
        <div className="repo-title-row">
          <a
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="repo-name-link"
            title={repo.name}
          >
            <span>{repo.name}</span>
            <ExternalLink size={13} style={{ opacity: 0.7 }} />
          </a>

          <div style={{ display: 'flex', gap: '4px' }}>
            {repo.fork && <span className="repo-badge">Fork</span>}
            {repo.archived && <span className="repo-badge">Archived</span>}
            <span className="repo-badge">{repo.private ? 'Private' : 'Public'}</span>
          </div>
        </div>

        <p className="repo-description">
          {repo.description || 'No description provided for this repository.'}
        </p>
      </div>

      <div className="repo-meta-footer">
        <div className="repo-indicators">
          {/* Primary Language */}
          {repo.language && (
            <div className="repo-stat-item">
              <span
                className="language-dot"
                style={{ backgroundColor: getLanguageColor(repo.language) }}
              />
              <span>{repo.language}</span>
            </div>
          )}

          {/* Stars */}
          {repo.stargazers_count > 0 && (
            <div className="repo-stat-item stars" title={`${repo.stargazers_count} stars`}>
              <Star size={14} fill="currentColor" />
              <span>{formatCompactNumber(repo.stargazers_count)}</span>
            </div>
          )}

          {/* Forks */}
          {repo.forks_count > 0 && (
            <div className="repo-stat-item forks" title={`${repo.forks_count} forks`}>
              <GitFork size={14} />
              <span>{formatCompactNumber(repo.forks_count)}</span>
            </div>
          )}

          {/* License */}
          {repo.license && (
            <div className="repo-stat-item" title={`License: ${repo.license.spdx_id || repo.license.name}`}>
              <Scale size={13} />
              <span>{repo.license.spdx_id || 'License'}</span>
            </div>
          )}
        </div>

        <span title={`Updated on ${new Date(repo.updated_at).toLocaleDateString()}`}>
          Updated {formatTimeAgo(repo.updated_at)}
        </span>
      </div>
    </div>
  );
}
