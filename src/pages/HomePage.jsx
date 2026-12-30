import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, FolderOpen, Star, BarChart3 } from 'lucide-react';
import NoteCard from '../components/NoteCard';

export default function HomePage({
  notes,
  trashCount,
  onMoveToTrash,
  onTogglePin,
  onToggleFavourite,
}) {
  const recentNotes = [...notes]
    .sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)))
    .slice(0, 6);
  const favCount = notes.filter((n) => n.favourite).length;

  return (
    <div className="na-page">
      <section className="na-hero">
        <div>
          <span className="na-eyebrow">OVERVIEW</span>
          <h1 className="na-hero-title">Structured Notes & Ideas</h1>
          <p className="na-hero-sub">
            Write rich notes, group by category, pin priorities, and track reminders.
          </p>
        </div>

        <div className="na-hero-actions">
          <Link to="/editor" className="na-primary-btn">
            <Plus size={16} />
            <span>Open Rich Editor</span>
          </Link>
          <Link to="/note-form" className="na-ghost-btn">
            <span>Quick Note Form</span>
          </Link>
        </div>
      </section>

      <section className="na-quick-grid">
        <Link to="/notes" className="na-quick-card">
          <FolderOpen size={20} />
          <div>
            <strong>{notes.length}</strong>
            <span>All Notes</span>
          </div>
        </Link>
        <Link to="/favourite" className="na-quick-card">
          <Star size={20} />
          <div>
            <strong>{favCount}</strong>
            <span>Favourites</span>
          </div>
        </Link>
        <Link to="/stats" className="na-quick-card">
          <BarChart3 size={20} />
          <div>
            <strong>{trashCount}</strong>
            <span>In Trash</span>
          </div>
        </Link>
      </section>

      <section className="na-section-block">
        <div className="na-section-head">
          <h2>Recent Notes</h2>
          <Link to="/notes" className="na-link">
            View all
          </Link>
        </div>

        {recentNotes.length === 0 ? (
          <div className="na-empty-state">
            <h3>No notes yet</h3>
            <p>Start with the rich editor or quick note form.</p>
            <Link to="/editor" className="na-primary-btn">
              <Plus size={16} />
              <span>Create First Note</span>
            </Link>
          </div>
        ) : (
          <div className="na-notes-grid">
            {recentNotes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                onDelete={onMoveToTrash}
                onTogglePin={onTogglePin}
                onToggleFavourite={onToggleFavourite}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}