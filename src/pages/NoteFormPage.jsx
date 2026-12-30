import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Save } from 'lucide-react';

const CATEGORIES = ['General', 'Work', 'Study', 'Personal', 'Projects'];

export default function NoteFormPage({ onSaveNote }) {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('General');
  const [tagsText, setTagsText] = useState('');
  const [reminder, setReminder] = useState('');
  const [body, setBody] = useState('');
  const [pinned, setPinned] = useState(false);
  const [favourite, setFavourite] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() && !body.trim()) return;

    const tags = tagsText
      .split(',')
      .map((t) => t.trim().toLowerCase().replace(/^#/, ''))
      .filter(Boolean);

    const htmlContent = body
      .split('\n')
      .filter(Boolean)
      .map((line) => `<p>${line}</p>`)
      .join('');

    onSaveNote({
      id: Date.now(),
      title: title.trim() || 'Untitled Note',
      content: htmlContent,
      category,
      tags,
      reminder,
      pinned,
      favourite,
      updatedAt: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    });

    navigate('/notes');
  };

  return (
    <div className="na-page">
      <div className="na-section-head">
        <div>
          <h1>Quick Note Form</h1>
          <p className="na-muted">Create a structured note with category and tags.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="na-editor-card na-form-stack">
        <div className="na-meta-field">
          <label className="na-label" htmlFor="qf-title">
            Title
          </label>
          <input
            id="qf-title"
            type="text"
            placeholder="Enter note title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="na-input"
            required
          />
        </div>

        <div className="na-editor-meta-grid">
          <div className="na-meta-field">
            <label className="na-label" htmlFor="qf-category">
              Category
            </label>
            <select
              id="qf-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="na-input"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="na-meta-field">
            <label className="na-label" htmlFor="qf-reminder">
              Reminder
            </label>
            <input
              id="qf-reminder"
              type="datetime-local"
              value={reminder}
              onChange={(e) => setReminder(e.target.value)}
              className="na-input"
            />
          </div>
        </div>

        <div className="na-meta-field">
          <label className="na-label" htmlFor="qf-tags">
            Tags (comma separated)
          </label>
          <input
            id="qf-tags"
            type="text"
            placeholder="react, meeting, ideas"
            value={tagsText}
            onChange={(e) => setTagsText(e.target.value)}
            className="na-input"
          />
        </div>

        <div className="na-meta-field">
          <label className="na-label" htmlFor="qf-body">
            Content
          </label>
          <textarea
            id="qf-body"
            rows={7}
            placeholder="Write your note content..."
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className="na-textarea"
            required
          />
        </div>

        <div className="na-check-row">
          <label className="na-check">
            <input
              type="checkbox"
              checked={pinned}
              onChange={(e) => setPinned(e.target.checked)}
            />
            <span>Pin note</span>
          </label>
          <label className="na-check">
            <input
              type="checkbox"
              checked={favourite}
              onChange={(e) => setFavourite(e.target.checked)}
            />
            <span>Add to Favourites</span>
          </label>
        </div>

        <div className="na-form-actions">
          <button type="submit" className="na-primary-btn">
            <Save size={16} />
            <span>Save Note</span>
          </button>
          <button
            type="button"
            className="na-ghost-btn"
            onClick={() => navigate('/notes')}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}