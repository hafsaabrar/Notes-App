import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Categories({ notes, handleDelete, toggleFavorite }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const baseCategories = ['General', 'Work', 'Personal', 'Ideas'];
  const extraCategories = notes.map((n) => n.category).filter(Boolean);
  const categories = ['All', ...new Set([...baseCategories, ...extraCategories])];

  const filteredNotes =
    selectedCategory === 'All'
      ? notes
      : notes.filter(
          (n) => (n.category || 'General') === selectedCategory
        );

  return (
    <div>
      <h2 className="page-title">Notes by Category</h2>

      <div className="category-pills">
        {categories.map((cat) => (
          <button
            type="button"
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`cat-pill-btn ${selectedCategory === cat ? 'active' : ''}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="notes-grid">
        {filteredNotes.length === 0 ? (
          <p className="empty-msg">No notes in this category.</p>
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
                  >
                    {note.isFavorite ? '⭐' : '☆'}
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