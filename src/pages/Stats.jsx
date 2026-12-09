import React from 'react';

export default function Stats({ notes, trash }) {
  const totalWords = notes.reduce((sum, note) => {
    const trimmed = (note.content || '').trim();
    if (!trimmed) return sum;
    return sum + trimmed.split(/\s+/).length;
  }, 0);

  const favoriteCount = notes.filter((n) => n.isFavorite).length;

  return (
    <div>
      <h2 className="page-title">Notes Overview</h2>

      <div className="stats-grid">
        <div className="stat-box">
          <span>Active Notes</span>
          <strong>{notes.length}</strong>
        </div>
        <div className="stat-box">
          <span>Favorites</span>
          <strong>{favoriteCount}</strong>
        </div>
        <div className="stat-box">
          <span>Total Words</span>
          <strong>{totalWords}</strong>
        </div>
        <div className="stat-box">
          <span>In Trash</span>
          <strong>{trash.length}</strong>
        </div>
      </div>
    </div>
  );
}