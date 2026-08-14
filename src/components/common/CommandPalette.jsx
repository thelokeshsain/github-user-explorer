import React, { useState, useEffect, useRef } from 'react';
import { Search, User, Sun, Moon, Home, Share2, CornerDownLeft, X } from 'lucide-react';

export function CommandPalette({
  isOpen,
  onClose,
  onSearch,
  recentSearches,
  theme,
  onToggleTheme,
  onGoHome,
  currentUser,
  onShareProfile,
}) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  // Build searchable items
  const items = [];

  if (query.trim()) {
    items.push({
      id: 'search-query',
      type: 'search',
      title: `Search "${query.trim()}" on GitHub`,
      icon: <Search size={16} />,
      action: () => {
        onSearch(query.trim());
        onClose();
      },
    });
  }

  // Add recent searches
  if (recentSearches && recentSearches.length > 0) {
    recentSearches
      .filter((s) => !query || s.username.toLowerCase().includes(query.toLowerCase()))
      .slice(0, 4)
      .forEach((s) => {
        items.push({
          id: `recent-${s.username}`,
          type: 'user',
          title: `@${s.username}`,
          subtitle: s.name !== s.username ? s.name : 'Recent Search',
          icon: <User size={16} />,
          action: () => {
            onSearch(s.username);
            onClose();
          },
        });
      });
  }

  // Quick actions
  if (!query || 'home'.includes(query.toLowerCase())) {
    items.push({
      id: 'action-home',
      type: 'action',
      title: 'Go to Home / Landing Screen',
      icon: <Home size={16} />,
      action: () => {
        onGoHome();
        onClose();
      },
    });
  }

  if (currentUser && (!query || 'share'.includes(query.toLowerCase()))) {
    items.push({
      id: 'action-share',
      type: 'action',
      title: `Share @${currentUser.login}'s profile link`,
      icon: <Share2 size={16} />,
      action: () => {
        onShareProfile();
        onClose();
      },
    });
  }

  if (!query || 'theme'.includes(query.toLowerCase()) || 'dark'.includes(query.toLowerCase()) || 'light'.includes(query.toLowerCase())) {
    items.push({
      id: 'action-theme',
      type: 'action',
      title: `Toggle Theme (Switch to ${theme === 'dark' ? 'Light' : 'Dark'})`,
      icon: theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />,
      action: () => {
        onToggleTheme();
        onClose();
      },
    });
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % Math.max(1, items.length));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + items.length) % Math.max(1, items.length));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (items[selectedIndex]) {
        items[selectedIndex].action();
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="command-modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <div className="command-input-row">
          <Search size={18} color="var(--text-tertiary)" />
          <input
            ref={inputRef}
            className="command-input"
            placeholder="Type a username or command..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleKeyDown}
          />
          <button onClick={onClose} aria-label="Close command palette" style={{ color: 'var(--text-tertiary)' }}>
            <X size={18} />
          </button>
        </div>

        <div className="command-list">
          {items.length === 0 ? (
            <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-tertiary)', fontSize: '0.9rem' }}>
              No matching commands or users.
            </div>
          ) : (
            items.map((item, index) => (
              <button
                key={item.id}
                className={`command-item ${index === selectedIndex ? 'active' : ''}`}
                onClick={item.action}
                onMouseEnter={() => setSelectedIndex(index)}
              >
                <div style={{ color: index === selectedIndex ? 'var(--primary-text)' : 'var(--text-tertiary)' }}>
                  {item.icon}
                </div>
                <span style={{ flex: 1 }}>{item.title}</span>
                {item.subtitle && (
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', marginRight: '0.5rem' }}>
                    {item.subtitle}
                  </span>
                )}
                {index === selectedIndex && <CornerDownLeft size={14} color="var(--text-tertiary)" />}
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
