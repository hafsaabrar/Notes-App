import React from 'react';
import { Link, NavLink } from 'react-router-dom';

export default function Header({ darkMode, setDarkMode, trashCount }) {
  return (
    <header className="header">
      <div className="header-top">
        <Link to="/" className="brand-link">
          <h2>📝 Smart Notes</h2>
        </Link>

        <button
          type="button"
          className="theme-toggle-btn"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? '☀️ Light' : '🌙 Dark'}
        </button>
      </div>

      <nav className="nav-bar">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/add">+ Add Note</NavLink>
        <NavLink to="/favorites">Favorites</NavLink>
        <NavLink to="/categories">Categories</NavLink>
        <NavLink to="/trash">Trash ({trashCount})</NavLink>
        <NavLink to="/stats">Stats</NavLink>
      </nav>
    </header>
  );
}