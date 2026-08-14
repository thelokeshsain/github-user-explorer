import React from 'react';
import { Users, UserPlus, BookOpen, FileCode, Star, GitFork, Scale } from 'lucide-react';
import { formatCompactNumber, calculateRatio } from '../../utils/formatters';

export function StatsGrid({ user, insights }) {
  if (!user) return null;

  const ratio = calculateRatio(user.followers, user.following);

  const stats = [
    {
      id: 'followers',
      label: 'Followers',
      value: formatCompactNumber(user.followers),
      raw: user.followers,
      icon: <Users size={16} color="var(--primary-text)" />,
      bg: 'var(--primary-light)',
      hint: `${ratio} ratio`,
    },
    {
      id: 'following',
      label: 'Following',
      value: formatCompactNumber(user.following),
      raw: user.following,
      icon: <UserPlus size={16} color="var(--accent-success)" />,
      bg: 'var(--accent-success-bg)',
      hint: 'Following devs',
    },
    {
      id: 'repos',
      label: 'Repositories',
      value: formatCompactNumber(user.public_repos),
      raw: user.public_repos,
      icon: <BookOpen size={16} color="var(--accent-fork)" />,
      bg: 'var(--accent-fork-bg)',
      hint: 'Public repos',
    },
    {
      id: 'stars',
      label: 'Stars Earned',
      value: formatCompactNumber(insights?.totalStars || 0),
      raw: insights?.totalStars || 0,
      icon: <Star size={16} color="var(--accent-star)" />,
      bg: 'var(--accent-star-bg)',
      hint: 'Across fetched repos',
    },
    {
      id: 'forks',
      label: 'Forks Earned',
      value: formatCompactNumber(insights?.totalForks || 0),
      raw: insights?.totalForks || 0,
      icon: <GitFork size={16} color="var(--accent-fork)" />,
      bg: 'var(--accent-fork-bg)',
      hint: 'Forks received',
    },
    {
      id: 'gists',
      label: 'Public Gists',
      value: formatCompactNumber(user.public_gists),
      raw: user.public_gists,
      icon: <FileCode size={16} color="var(--accent-issue)" />,
      bg: 'var(--accent-issue-bg)',
      hint: 'Code snippets',
    },
  ];

  return (
    <section className="stats-section">
      <div className="stats-grid">
        {stats.map((item) => (
          <div key={item.id} className="stat-card">
            <div className="stat-top">
              <span className="stat-label">{item.label}</span>
              <div className="stat-icon-wrap" style={{ background: item.bg }}>
                {item.icon}
              </div>
            </div>
            <div>
              <div className="stat-value">{item.value}</div>
              <div className="stat-hint">{item.hint}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
