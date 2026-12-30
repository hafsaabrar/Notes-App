import React from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Pencil, Star, Trash2 } from 'lucide-react';

export default function NoteDetailsPage({
  notes,
  onMoveToTrash,
  onToggleFavourite,
}) {
  const { id } = useParams();
  const navigate = useNavigate();
  const note = notes.find((n) => String(n.id) === String(id));

  if (!note) {
    return (
      <div className="na-empty-state">
        <h3>Note not found</h3>
        <Link to="/notes" className="na-primary-btn">
          Back to Notes
        </Link>
      </div>
    );
  }

  return (
    <div className="na-page">
      <div className="na-editor-topbar">
        <button
          type="button"
          className="na-ghost-btn"
          onClick={() => navigate('/notes')}
        >
          <ArrowLeft size={16} />
          <span>Back</span>
        </button>

        <div className="na-editor-status">
          <button
            type="button"
            className={`na-ghost-btn ${note.favourite ? 'active' : ''}`}
            onClick={() => onToggleFavourite(note.id)}
          >
            <Star size={15} />
            <span>{note.favourite ? 'Favourited' : 'Favourite'}</span>
          </button>
          <Link to={`/editor/${note.id}`} className="na-primary-btn">
            <Pencil size={15} />
            <span>Edit</span>
          </Link>
          <button
            type="button"
            className="na-danger-btn"
            onClick={() => {
              onMoveToTrash(note.id);
              navigate('/notes');
            }}
          >
            <Trash2 size={15} />
            <span>Trash</span>
          </button>
        </div>
      </div>

      <article className="na-editor-card">
        <div className="na-details-meta">
          <span className="na-badge category">{note.category || 'General'}</span>
          <span>Updated {note.updatedAt}</span>
          {note.reminder && <span>Reminder: {note.reminder.replace('T', ' ')}</span>}
        </div>

        <h1 className="na-details-title">{note.title || 'Untitled Note'}</h1>

        <div
          className="na-details-content"
          dangerouslySetInnerHTML={{ __html: note.content || '<p>Empty note</p>' }}
        />

        {note.tags && note.tags.length > 0 && (
          <div className="na-note-tags mt-16">
            {note.tags.map((tag) => (
              <span key={tag} className="na-tag-chip">
                #{tag}
              </span>
            ))}
          </div>
        )}
      </article>
    </div>
  );
}