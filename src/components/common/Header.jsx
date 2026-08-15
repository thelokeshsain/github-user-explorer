import React from 'react';
import { Compass, Sun, Moon, Search } from 'lucide-react';

export function Header({ theme, onToggleTheme, onOpenCommandPalette, onGoHome }) {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo-brand" onClick={onGoHome} style={{ cursor: 'pointer' }}>
          <div className="logo-icon-wrap">
            <Compass size={20} strokeWidth={2.5} />
          </div>
          <span>GitPulse</span>
          <span className="logo-badge">Explorer</span>
        </div>

        <div className="header-actions">
          <button
            className="header-btn"
            onClick={onOpenCommandPalette}
            aria-label="Open Command Palette"
            title="Search or jump (Ctrl+K)"
          >
            <Search size={16} />
            <span className="header-quick-search-text">Quick Search</span>
            <span className="kbd-shortcut header-kbd" style={{ margin: 0 }}>⌘K</span>
          </button>

          <button
            className="theme-toggle-btn"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="header-btn"
            aria-label="GitHub Home"
          >
            <svg height="18" width="18" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
            </svg>
          </a>
        </div>
      </div>
    </header>
  );
}

