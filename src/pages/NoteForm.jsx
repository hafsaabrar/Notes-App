import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

export default function NoteForm({ notes, setNotes }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const isEdit = Boolean(id);
  const existingNote = isEdit
    ? notes.find((n) => String(n.id) === String(id))
    : null;

  const [title, setTitle] = useState(existingNote ? existingNote.title : '');
  const [content, setContent] = useState(
    existingNote ? existingNote.content : ''
  );
  const [category, setCategory] = useState(
    existingNote ? existingNote.category || 'General' : 'General'
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    const today = new Date().toLocaleDateString();

    if (isEdit && existingNote) {
      setNotes((prev) =>
        prev.map((note) =>
          note.id === existingNote.id
            ? {
                ...note,
                title: title.trim(),
                content: content.trim(),
                category,
                date: today,
              }
            : note
        )
      );
    } else {
      const newNote = {
        id: Date.now(),
        title: title.trim(),
        content: content.trim(),
        category,
        isFavorite: false,
        date: today,
      };
      setNotes((prev) => [newNote, ...prev]);
    }

    navigate('/');
  };

  return (
    <form onSubmit={handleSubmit} className="note-form">
      <h3 className="form-heading">{isEdit ? 'Edit Note' : 'New Note'}</h3>

      <input
        type="text"
        className="form-input"
        placeholder="Note title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="form-select"
      >
        <option value="General">General</option>
        <option value="Work">Work</option>
        <option value="Personal">Personal</option>
        <option value="Ideas">Ideas</option>
      </select>

      <textarea
        className="form-textarea"
        placeholder="Write your note here..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows="6"
        required
      />

      <div className="form-actions">
        <button type="submit" className="save-btn">
          {isEdit ? 'Update Note' : 'Save Note'}
        </button>
        <button
          type="button"
          className="cancel-btn"
          onClick={() => navigate('/')}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}