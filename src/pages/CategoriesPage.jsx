import React, { useMemo, useState } from 'react';
import NoteCard from '../components/NoteCard';

const CATEGORIES = ['All', 'General', 'Work', 'Study', 'Personal', 'Projects'];

export default function CategoriesPage({
  notes,
  onMoveToTrash,
  onTogglePin,
  onToggleFavourite,
}) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredNotes = useMemo(() => {
    if (activeCategory === 'All') return notes;
    return notes.filter((n) => (n.category || 'General') === activeCategory);
  }, [notes, activeCategory]);

  return (
    <div className="na-page">
      <div className="na-section-head">
        <div>
          <h1>Categories</h1>
          <p className="na-muted">Browse notes grouped by topic.</p>
        </div>
      </div>

      <div className="na-tag-bar">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`na-tag-filter ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {filteredNotes.length === 0 ? (
        <div className="na-empty-state">
          <h3>No notes in {activeCategory}</h3>
          <p>Assign this category when creating or editing a note.</p>
        </div>
      ) : (
        <div className="na-notes-grid">
          {filteredNotes.map((note) => (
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
    </div>
  );
}