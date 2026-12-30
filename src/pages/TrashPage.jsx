import React from 'react';
import NoteCard from '../components/NoteCard';

export default function TrashPage({
  trashNotes,
  onRestoreNote,
  onDeletePermanent,
  onEmptyTrash,
}) {
  return (
    <div className="na-page">
      <div className="na-section-head">
        <div>
          <h1>Trash</h1>
          <p className="na-muted">Restore deleted notes or remove them permanently.</p>
        </div>

        {trashNotes.length > 0 && (
          <button
            type="button"
            className="na-danger-btn"
            onClick={onEmptyTrash}
          >
            Empty Trash
          </button>
        )}
      </div>

      {trashNotes.length === 0 ? (
        <div className="na-empty-state">
          <h3>Trash is empty</h3>
          <p>Deleted notes appear here before permanent removal.</p>
        </div>
      ) : (
        <div className="na-notes-grid">
          {trashNotes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              inTrash
              onRestore={onRestoreNote}
              onDelete={onDeletePermanent}
            />
          ))}
        </div>
      )}
    </div>
  );
}