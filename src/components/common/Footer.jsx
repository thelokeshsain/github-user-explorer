import React from 'react';
import { Compass, Heart, ExternalLink, Code2, Sparkles } from 'lucide-react';

export function Footer() {
  return (
    <footer className="app-footer">
      <div className="footer-container">
        <div className="footer-top-row">
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="logo-icon-wrap" style={{ width: '28px', height: '28px' }}>
                <Compass size={16} strokeWidth={2.5} />
              </div>
              <span className="footer-brand-title">GitPulse Explorer</span>
            </div>
            <p className="footer-tagline">
              Modern GitHub profile discovery & developer intelligence platform.
            </p>
          </div>

          <div className="footer-badge-wrap">
            <span className="footer-api-badge">
              <Code2 size={13} color="var(--primary-text)" />
              <span>Powered by GitHub REST API v3</span>
            </span>
          </div>
        </div>

        <div className="footer-divider" />

        <div className="footer-bottom-row">
          <p className="footer-credit">
            Crafted with{' '}
            <Heart size={13} fill="var(--accent-issue)" color="var(--accent-issue)" style={{ display: 'inline', verticalAlign: 'middle', margin: '0 2px' }} />{' '}
            by{' '}
            <a
              href="https://lokeshsain.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-author-link"
            >
              <span>Lokesh Sain</span>
              <ExternalLink size={12} />
            </a>
          </p>

          <div className="footer-links">
            <span className="footer-kbd-hint">Press <kbd>⌘K</kbd> to search anytime</span>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
              aria-label="GitHub official"
            >
              <svg height="15" width="15" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
              </svg>
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
