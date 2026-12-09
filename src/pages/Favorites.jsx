import React from 'react';
import { Link } from 'react-router-dom';

export default function Favorites({ notes, handleDelete, toggleFavorite }) {
  const favoriteNotes = notes.filter((n) => n.isFavorite);

  return (
    <div>
      <h2 className="page-title">Favorite Notes</h2>

      <div className="notes-grid">
        {favoriteNotes.length === 0 ? (
          <p className="empty-msg">No favorite notes yet.</p>
        ) : (
          favoriteNotes.map((note) => (
            <div key={note.id} className="note-card">
              <div>
                <div className="card-top">
                  <span className="cat-badge">{note.category || 'General'}</span>
                  <button
                    type="button"
                    className="fav-btn"
                    onClick={() => toggleFavorite(note.id)}
                    title="Remove from favorites"
                  >
                    ⭐
                  </button>
                </div>

                <h4 className="note-card-title">{note.title}</h4>
                <p className="note-card-content">
                  {note.content.length > 85
                    ? `${note.content.slice(0, 85)}...`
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