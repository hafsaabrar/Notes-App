import React from 'react';
import NoteCard from '../components/NoteCard';

export default function FavouritePage({
  notes,
  onMoveToTrash,
  onTogglePin,
  onToggleFavourite,
}) {
  const favourites = notes.filter((n) => n.favourite);

  return (
    <div className="na-page">
      <div className="na-section-head">
        <div>
          <h1>Favourite Notes</h1>
          <p className="na-muted">Starred notes for quick access.</p>
        </div>
      </div>

      {favourites.length === 0 ? (
        <div className="na-empty-state">
          <h3>No favourite notes yet</h3>
          <p>Click the star icon on any note card to save it here.</p>
        </div>
      ) : (
        <div className="na-notes-grid">
          {favourites.map((note) => (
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