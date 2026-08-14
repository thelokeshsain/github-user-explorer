import React from 'react';
import { Clock, X, Trash2 } from 'lucide-react';

export function RecentSearches({ searches, onSelect, onRemove, onClearAll }) {
  if (!searches || searches.length === 0) return null;

  return (
    <div className="recent-searches-card">
      <div className="recent-header">
        <div className="recent-title">
          <Clock size={14} />
          <span>Recent Searches</span>
        </div>
        <button className="recent-clear-btn" onClick={onClearAll} title="Clear all recent searches">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            <Trash2 size={12} /> Clear all
          </span>
        </button>
      </div>

      <div className="recent-grid">
        {searches.map((item) => (
          <div key={item.username} className="recent-item">
            <img
              src={item.avatarUrl || `https://avatars.githubusercontent.com/${item.username}`}
              alt={item.username}
              className="recent-avatar"
              onError={(e) => {
                e.target.src = 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png';
              }}
            />
            <span
              className="recent-name"
              onClick={() => onSelect(item.username)}
              style={{ cursor: 'pointer' }}
            >
              {item.username}
            </span>
            <button
              className="recent-remove-btn"
              onClick={(e) => {
                e.stopPropagation();
                onRemove(item.username);
              }}
              aria-label={`Remove ${item.username} from recent searches`}
              title="Remove"
            >
              <X size={12} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
