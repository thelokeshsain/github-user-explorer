import React from 'react';
import { Code2, PieChart, GitBranch, Archive, Layers } from 'lucide-react';
import { getLanguageColor } from '../../utils/languageColors';

export function DeveloperInsights({ insights }) {
  if (!insights) return null;

  const { languages = [], originalRepos = 0, forkedRepos = 0, archivedRepos = 0 } = insights;
  const topLanguages = languages.slice(0, 6);

  return (
    <div className="two-column-grid">
      {/* Language Breakdown */}
      <div className="dashboard-card">
        <div className="card-title-row">
          <div className="card-title">
            <Code2 size={18} color="var(--primary-text)" />
            <span>Technology Profile</span>
          </div>
          <span className="card-badge">Inferred from Repos</span>
        </div>

        {languages.length === 0 ? (
          <p style={{ color: 'var(--text-tertiary)', fontSize: '0.875rem' }}>
            No programming language data detected in public repositories.
          </p>
        ) : (
          <>
            {/* Multi-segment Language Bar */}
            <div className="language-bar-track" title="Primary languages distribution">
              {topLanguages.map((lang) => (
                <div
                  key={lang.name}
                  className="language-bar-segment"
                  style={{
                    width: `${lang.percentage}%`,
                    backgroundColor: getLanguageColor(lang.name),
                  }}
                  title={`${lang.name}: ${lang.percentage}%`}
                />
              ))}
            </div>

            {/* Language items list */}
            <div className="language-list">
              {topLanguages.map((lang) => (
                <div key={lang.name} className="language-item">
                  <div
                    className="language-dot"
                    style={{ backgroundColor: getLanguageColor(lang.name) }}
                  />
                  <span className="language-name" title={lang.name}>
                    {lang.name}
                  </span>
                  <span className="language-percent">{lang.percentage}%</span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Repository Composition */}
      <div className="dashboard-card">
        <div className="card-title-row">
          <div className="card-title">
            <Layers size={18} color="var(--accent-fork)" />
            <span>Repository Composition</span>
          </div>
          <span className="card-badge">Activity Split</span>
        </div>

        <div className="composition-grid">
          <div className="comp-box">
            <div className="comp-num" style={{ color: 'var(--primary-text)' }}>
              {originalRepos}
            </div>
            <div className="comp-label">Original Projects</div>
          </div>

          <div className="comp-box">
            <div className="comp-num" style={{ color: 'var(--accent-fork)' }}>
              {forkedRepos}
            </div>
            <div className="comp-label">Forks Maintained</div>
          </div>

          <div className="comp-box">
            <div className="comp-num" style={{ color: 'var(--text-secondary)' }}>
              {archivedRepos}
            </div>
            <div className="comp-label">Archived Repos</div>
          </div>
        </div>
      </div>
    </div>
  );
}
