import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FileText, Plus, Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/notes', label: 'Notes' },
  { to: '/categories', label: 'Categories' },
  { to: '/favourite', label: 'Favourites' },
  { to: '/stats', label: 'Stats' },
  { to: '/trash', label: 'Trash' },
  { to: '/note-form', label: 'Quick Form' },
];

export default function Navbar({
  notesCount = 0,
  favouriteCount = 0,
  trashCount = 0,
  darkMode,
  onToggleTheme,
}) {
  const [open, setOpen] = useState(false);

  const counts = {
    '/notes': notesCount,
    '/favourite': favouriteCount,
    '/trash': trashCount,
  };

  return (
    <header className="ns-header">
      <div className="ns-topbar">
        <Link to="/" className="ns-brand" onClick={() => setOpen(false)}>
          <span className="ns-brand-mark" aria-hidden="true">
            <FileText size={18} strokeWidth={2.2} />
          </span>
          <span className="ns-brand-text">
            <strong>Notes Studio</strong>
            <small>Workspace</small>
          </span>
        </Link>

        <div className="ns-actions">
          <button
            type="button"
            className="ns-icon-btn"
            onClick={onToggleTheme}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            title={darkMode ? 'Light mode' : 'Dark mode'}
          >
            {darkMode ? '☀️' : '🌙'}
          </button>

          <Link
            to="/editor"
            className="ns-cta"
            onClick={() => setOpen(false)}
            aria-label="New Note"
          >
            <Plus size={16} strokeWidth={2.4} />
            <span>New Note</span>
          </Link>

          <button
            type="button"
            className="ns-icon-btn ns-burger"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Toggle menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <nav className={`ns-subnav ${open ? 'is-open' : ''}`} aria-label="Primary">
        {NAV_ITEMS.map((item) => {
          const badge = counts[item.to];
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `ns-link ${isActive ? 'is-active' : ''}`}
              onClick={() => setOpen(false)}
            >
              <span>{item.label}</span>
              {typeof badge === 'number' && badge > 0 && (
                <span className="ns-count">{badge}</span>
              )}
            </NavLink>
          );
        })}
      </nav>
    </header>
  );
}