import React from 'react';
import { Building } from 'lucide-react';

export function Organizations({ orgs }) {
  if (!orgs || orgs.length === 0) return null;

  return (
    <div className="dashboard-card" style={{ marginBottom: '2rem' }}>
      <div className="card-title-row">
        <div className="card-title">
          <Building size={18} color="var(--primary-text)" />
          <span>Organizations & Teams ({orgs.length})</span>
        </div>
      </div>

      <div className="orgs-grid">
        {orgs.map((org) => (
          <a
            key={org.id}
            href={`https://github.com/${org.login}`}
            target="_blank"
            rel="noopener noreferrer"
            className="org-chip"
            title={`View ${org.login} on GitHub`}
          >
            <img
              src={org.avatar_url}
              alt={org.login}
              className="org-avatar"
              onError={(e) => {
                e.target.src = 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png';
              }}
            />
            <span>{org.login}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
