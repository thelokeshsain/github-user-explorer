import React, { useState } from 'react';
import {
  ExternalLink,
  MapPin,
  Building2,
  Globe,
  Calendar,
  Clock,
  Share2,
  UserCheck,
} from 'lucide-react';
import { formatDate, calculateAccountAge, sanitizeUrl } from '../../utils/formatters';

export function ProfileHero({ user, onShare }) {
  const [avatarLoaded, setAvatarLoaded] = useState(false);
  const [avatarError, setAvatarError] = useState(false);

  if (!user) return null;

  const blogUrl = sanitizeUrl(user.blog);
  const twitterUrl = user.twitter_username
    ? `https://twitter.com/${user.twitter_username}`
    : null;

  return (
    <div className="profile-hero-card">
      <div className="profile-hero-main">
        {/* Avatar with fallback and hireable status */}
        <div className="profile-avatar-wrap">
          <img
            src={
              avatarError
                ? 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png'
                : user.avatar_url
            }
            alt={user.name || user.login}
            className="profile-avatar"
            onLoad={() => setAvatarLoaded(true)}
            onError={() => setAvatarError(true)}
          />
          {user.hireable && (
            <div className="hireable-badge" title="Open to job opportunities">
              <UserCheck size={12} />
              <span>Hireable</span>
            </div>
          )}
        </div>

        {/* User Details & Identity */}
        <div className="profile-details">
          <div className="profile-header-row">
            <div className="profile-names">
              <h1 className="profile-name">{user.name || user.login}</h1>
              <div className="profile-username">@{user.login}</div>
            </div>

            <div className="profile-actions">
              <button
                className="btn-secondary"
                onClick={onShare}
                aria-label="Share profile link"
                title="Share or copy profile link"
              >
                <Share2 size={16} />
                <span>Share</span>
              </button>

              <a
                href={user.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                aria-label="View official GitHub profile"
              >
                <span>View on GitHub</span>
                <ExternalLink size={16} />
              </a>
            </div>
          </div>

          {user.bio && <p className="profile-bio">{user.bio}</p>}

          {/* Structured Metadata Grid */}
          <div className="profile-meta-grid">
            {user.location && (
              <div className="meta-item">
                <MapPin size={16} className="meta-icon" />
                <span className="meta-text">{user.location}</span>
              </div>
            )}

            {user.company && (
              <div className="meta-item">
                <Building2 size={16} className="meta-icon" />
                <span className="meta-text">{user.company}</span>
              </div>
            )}

            {user.blog && (
              <div className="meta-item">
                <Globe size={16} className="meta-icon" />
                <a
                  href={blogUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="meta-link meta-text"
                >
                  {user.blog.replace(/^https?:\/\//, '')}
                </a>
              </div>
            )}

            {user.twitter_username && (
              <div className="meta-item">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="meta-icon"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
                <a
                  href={twitterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="meta-link meta-text"
                >
                  @{user.twitter_username}
                </a>
              </div>
            )}

            <div className="meta-item">
              <Calendar size={16} className="meta-icon" />
              <span className="meta-text">Joined {formatDate(user.created_at)}</span>
            </div>

            <div className="meta-item">
              <Clock size={16} className="meta-icon" />
              <span className="meta-text">Tenure: {calculateAccountAge(user.created_at)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
