import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Plus } from 'lucide-react';
import NoteCard from '../components/NoteCard';

export default function NotesPage({
  notes,
  onMoveToTrash,
  onTogglePin,
  onToggleFavourite,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('All');
  const [onlyReminders, setOnlyReminders] = useState(false);

  const allTags = useMemo(() => {
    const set = new Set();
    notes.forEach((n) => (n.tags || []).forEach((t) => set.add(t)));
    return ['All', ...Array.from(set)];
  }, [notes]);

  const filteredNotes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return notes
      .filter((note) => {
        const plain = (note.content || '').replace(/<[^>]*>/g, ' ').toLowerCase();
        const title = (note.title || '').toLowerCase();
        const tags = (note.tags || []).join(' ').toLowerCase();

        const matchesQuery =
          !q || title.includes(q) || plain.includes(q) || tags.includes(q);
        const matchesTag =
          selectedTag === 'All' || (note.tags || []).includes(selectedTag);
        const matchesReminder = !onlyReminders || Boolean(note.reminder);

        return matchesQuery && matchesTag && matchesReminder;
      })
      .sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)));
  }, [notes, searchQuery, selectedTag, onlyReminders]);

  return (
    <div className="na-page">
      <div className="na-section-head">
        <div>
          <h1>All Notes</h1>
          <p className="na-muted">Search, filter by tags, and manage your library.</p>
        </div>
        <Link to="/editor" className="na-primary-btn">
          <Plus size={16} />
          <span>New Note</span>
        </Link>
      </div>

      <section className="na-controls-card">
        <div className="na-search-row">
          <div className="na-search-wrap">
            <Search size={17} className="na-search-icon" />
            <input
              type="text"
              placeholder="Search notes by title, content, or tag..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="na-search-input"
            />
          </div>

          <button
            type="button"
            className={`na-filter-btn ${onlyReminders ? 'active' : ''}`}
            onClick={() => setOnlyReminders((prev) => !prev)}
          >
            Reminders Only
          </button>
        </div>

        <div className="na-tag-bar">
          {allTags.map((tag) => (
            <button
              key={tag}
              type="button"
              className={`na-tag-filter ${selectedTag === tag ? 'active' : ''}`}
              onClick={() => setSelectedTag(tag)}
            >
              {tag === 'All' ? 'All Tags' : `#${tag}`}
            </button>
          ))}
        </div>
      </section>

      {filteredNotes.length === 0 ? (
        <div className="na-empty-state">
          <h3>No matching notes</h3>
          <p>Try another keyword or create a new note.</p>
        </div>
      ) : (
        <section className="na-notes-grid">
          {filteredNotes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              onDelete={onMoveToTrash}
              onTogglePin={onTogglePin}
              onToggleFavourite={onToggleFavourite}
            />
          ))}
        </section>
      )}
    </div>
  );
}