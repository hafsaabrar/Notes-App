import React from 'react';

export default function Trash({ trash, restoreNote, permanentDelete, emptyTrash }) {
  return (
    <div>
      <div className="trash-header">
        <h2 className="page-title">Trash</h2>
        {trash.length > 0 && (
          <button
            type="button"
            className="delete-btn"
            onClick={emptyTrash}
          >
            Empty Trash
          </button>
        )}
      </div>

      {trash.length === 0 ? (
        <p className="empty-msg">Trash is empty.</p>
      ) : (
        <div className="trash-list">
          {trash.map((note) => (
            <div key={note.id} className="trash-item">
              <h4>{note.title}</h4>
              <p className="note-card-content">{note.content}</p>
              <div className="card-actions">
                <button
                  type="button"
                  className="save-btn"
                  onClick={() => restoreNote(note.id)}
                >
                  Restore
                </button>
                <button
                  type="button"
                  className="delete-btn"
                  onClick={() => permanentDelete(note.id)}
                >
                  Delete Forever
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}