import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Home({ notes, handleDelete, toggleFavorite }) {
  const [search, setSearch] = useState('');

  const query = search.trim().toLowerCase();
  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(query) ||
      note.content.toLowerCase().includes(query)
  );

  return (
    <div>
      <input
        type="text"
        className="search-input"
        placeholder="Search notes by title or content..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="notes-grid">
        {filteredNotes.length === 0 ? (
          <p className="empty-msg">No notes found.</p>
        ) : (
          filteredNotes.map((note) => (
            <div key={note.id} className="note-card">
              <div>
                <div className="card-top">
                  <span className="cat-badge">{note.category || 'General'}</span>
                  <button
                    type="button"
                    className="fav-btn"
                    onClick={() => toggleFavorite(note.id)}
                    title="Toggle Favorite"
                  >
                    {note.isFavorite ? '⭐' : '☆'}
                  </button>
                </div>

                <h4 className="note-card-title">{note.title}</h4>
                <p className="note-card-content">
                  {note.content.length > 95
                    ? `${note.content.slice(0, 95)}...`
                    : note.content}
                </p>
              </div>

              <div className="note-card-footer-block">
                <span className="note-date">{note.date}</span>

                <div className="card-actions">
                  <Link to={`/note/${note.id}`} className="view-btn">
                    View
                  </Link>
                  <Link to={`/edit/${note.id}`} className="edit-btn">
                    Edit
                  </Link>
                  <button
                    type="button"
                    className="delete-btn"
                    onClick={() => handleDelete(note.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}