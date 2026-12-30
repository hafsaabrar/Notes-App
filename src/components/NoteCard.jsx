import React from 'react';
import { Link } from 'react-router-dom';
import {
  Pin,
  Bell,
  Trash2,
  Pencil,
  Star,
  RotateCcw,
  Eye,
} from 'lucide-react';

function stripHtml(html) {
  const div = document.createElement('div');
  div.innerHTML = html || '';
  return (div.textContent || div.innerText || '').trim();
}

export default function NoteCard({
  note,
  inTrash = false,
  onDelete,
  onRestore,
  onTogglePin,
  onToggleFavourite,
}) {
  const previewText = stripHtml(note.content) || 'Empty note';
  const wordCount =
    previewText === 'Empty note'
      ? 0
      : previewText.split(/\s+/).filter(Boolean).length;

  return (
    <article className={`na-note-card ${note.pinned ? 'pinned' : ''}`}>
      <div className="na-note-top">
        <div className="na-note-badges">
          {note.category && (
            <span className="na-badge category">{note.category}</span>
          )}
          {note.pinned && !inTrash && (
            <span className="na-badge pin">
              <Pin size={12} />
              <span>Pinned</span>
            </span>
          )}
          {note.reminder && !inTrash && (
            <span className="na-badge reminder">
              <Bell size={12} />
              <span>{note.reminder.replace('T', ' ')}</span>
            </span>
          )}
        </div>

        <div className="na-note-actions">
          {!inTrash ? (
            <>
              <button
                type="button"
                className={`na-icon-btn ${note.favourite ? 'active' : ''}`}
                onClick={() => onToggleFavourite(note.id)}
                aria-label="Favourite note"
                title="Favourite"
              >
                <Star size={15} />
              </button>
              <button
                type="button"
                className={`na-icon-btn ${note.pinned ? 'active' : ''}`}
                onClick={() => onTogglePin(note.id)}
                aria-label="Pin note"
                title="Pin"
              >
                <Pin size={15} />
              </button>
              <Link
                to={`/note/${note.id}`}
                className="na-icon-btn"
                aria-label="View note"
                title="View Details"
              >
                <Eye size={15} />
              </Link>
              <Link
                to={`/editor/${note.id}`}
                className="na-icon-btn"
                aria-label="Edit note"
                title="Edit"
              >
                <Pencil size={15} />
              </Link>
              <button
                type="button"
                className="na-icon-btn danger"
                onClick={() => onDelete(note.id)}
                aria-label="Move to trash"
                title="Move to Trash"
              >
                <Trash2 size={15} />
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                className="na-icon-btn active"
                onClick={() => onRestore(note.id)}
                aria-label="Restore note"
                title="Restore"
              >
                <RotateCcw size={15} />
              </button>
              <button
                type="button"
                className="na-icon-btn danger"
                onClick={() => onDelete(note.id)}
                aria-label="Delete permanently"
                title="Delete Permanently"
              >
                <Trash2 size={15} />
              </button>
            </>
          )}
        </div>
      </div>

      <Link
        to={inTrash ? '#' : `/note/${note.id}`}
        onClick={(e) => inTrash && e.preventDefault()}
        className="na-note-body-link"
      >
        <h3 className="na-note-title">{note.title || 'Untitled Note'}</h3>
        <p className="na-note-preview">{previewText}</p>
      </Link>

      {note.tags && note.tags.length > 0 && (
        <div className="na-note-tags">
          {note.tags.map((tag) => (
            <span key={tag} className="na-tag-chip">
              #{tag}
            </span>
          ))}
        </div>
      )}

      <div className="na-note-footer">
        <span>{note.updatedAt}</span>
        <span>{wordCount} words</span>
      </div>
    </article>
  );
}