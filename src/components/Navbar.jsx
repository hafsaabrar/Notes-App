import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FileText, Plus } from 'lucide-react';

export default function Navbar({
  notesCount,
  favouriteCount,
  trashCount,
  darkMode,
  onToggleTheme,
}) {
  return (
    <header className="na-nav">
      <div className="na-nav-top">
        <Link to="/" className="na-brand">
          <span className="na-brand-badge" aria-hidden="true">
            <FileText size={18} strokeWidth={2.2} />
          </span>
          <div>
            <span className="na-brand-title">Notes Studio</span>
            <span className="na-brand-sub">Workspace</span>
          </div>
        </Link>

        <button
          type="button"
          className="na-theme-btn"
          onClick={onToggleTheme}
          aria-label="Toggle theme"
          title="Toggle Light/Dark Mode"
        >
          {darkMode ? '☀️' : '🌙'}
        </button>
      </div>

      <nav className="na-nav-actions">
        <NavLink
          to="/"
          end
          className={({ isActive }) => `na-nav-pill ${isActive ? 'active' : ''}`}
        >
          Home
        </NavLink>
        <NavLink
          to="/notes"
          className={({ isActive }) => `na-nav-pill ${isActive ? 'active' : ''}`}
        >
          Notes ({notesCount})
        </NavLink>
        <NavLink
          to="/categories"
          className={({ isActive }) => `na-nav-pill ${isActive ? 'active' : ''}`}
        >
          Categories
        </NavLink>
        <NavLink
          to="/favourite"
          className={({ isActive }) => `na-nav-pill ${isActive ? 'active' : ''}`}
        >
          Favourite ({favouriteCount})
        </NavLink>
        <NavLink
          to="/stats"
          className={({ isActive }) => `na-nav-pill ${isActive ? 'active' : ''}`}
        >
          Stats
        </NavLink>
        <NavLink
          to="/trash"
          className={({ isActive }) => `na-nav-pill ${isActive ? 'active' : ''}`}
        >
          Trash ({trashCount})
        </NavLink>
        <NavLink
          to="/note-form"
          className={({ isActive }) => `na-nav-pill ${isActive ? 'active' : ''}`}
        >
          Quick Form
        </NavLink>
        <NavLink
          to="/editor"
          className={({ isActive }) =>
            `na-nav-pill primary ${isActive ? 'active' : ''}`
          }
        >
          <Plus size={15} />
          <span>New Note</span>
        </NavLink>
      </nav>
    </header>
  );
}