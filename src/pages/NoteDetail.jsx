import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';

export default function NoteDetail({ notes, handleDelete }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const note = notes.find((n) => String(n.id) === String(id));

  if (!note) {
    return (
      <div className="detail-empty">
        <h3>Note not found</h3>
        <Link to="/" className="save-btn">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="note-detail-card">
      <span className="cat-badge">{note.category || 'General'}</span>
      <h3 className="detail-title">{note.title}</h3>
      <p className="detail-content">{note.content}</p>
      <small className="note-date">Saved on: {note.date}</small>

      <div className="detail-actions">
        <Link to={`/edit/${note.id}`} className="edit-btn">
          Edit
        </Link>
        <button
          type="button"
          className="delete-btn"
          onClick={() => {
            handleDelete(note.id);
            navigate('/');
          }}
        >
          Delete
        </button>
        <button
          type="button"
          className="cancel-btn"
          onClick={() => navigate('/')}
        >
          Back
        </button>
      </div>
    </div>
  );
}