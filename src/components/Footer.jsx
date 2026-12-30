import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="na-footer">
      <div className="na-footer-left">
        <span>Auto-save enabled</span>
        <span className="na-dot">•</span>
        <span>Local browser storage active</span>
      </div>

      <div className="na-footer-links">
        <Link to="/">Home</Link>
        <Link to="/notes">Notes</Link>
        <Link to="/categories">Categories</Link>
        <Link to="/favourite">Favourite</Link>
        <Link to="/stats">Stats</Link>
        <Link to="/trash">Trash</Link>
      </div>
    </footer>
  );
}