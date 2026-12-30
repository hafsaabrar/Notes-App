import React, { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Pin, Save, Star, Trash2, X } from 'lucide-react';
import EditorToolbar from '../components/EditorToolbar';

const CATEGORIES = ['General', 'Work', 'Study', 'Personal', 'Projects'];

function formatNow() {
  return new Date().toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function getPlainText(html) {
  const div = document.createElement('div');
  div.innerHTML = html || '';
  return (div.textContent || div.innerText || '').trim();
}

export default function EditorPage({ notes, onSaveNote, onMoveToTrash }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const editorRef = useRef(null);

  const existingNote = id ? notes.find((n) => String(n.id) === String(id)) : null;

  const [noteId] = useState(() => existingNote?.id || Date.now());
  const [title, setTitle] = useState(() => existingNote?.title || '');
  const [content, setContent] = useState(() => existingNote?.content || '');
  const [category, setCategory] = useState(() => existingNote?.category || 'General');
  const [tags, setTags] = useState(() => existingNote?.tags || []);
  const [tagInput, setTagInput] = useState('');
  const [reminder, setReminder] = useState(() => existingNote?.reminder || '');
  const [pinned, setPinned] = useState(() => Boolean(existingNote?.pinned));
  const [favourite, setFavourite] = useState(() => Boolean(existingNote?.favourite));
  const [saveState, setSaveState] = useState('Ready');

  useEffect(() => {
    if (editorRef.current && editorRef.current.innerHTML !== content) {
      editorRef.current.innerHTML = content;
    }
  }, [noteId]);

  useEffect(() => {
    const hasData = title.trim() || getPlainText(content);
    if (!hasData) return;

    setSaveState('Saving...');
    const timer = setTimeout(() => {
      onSaveNote({
        id: noteId,
        title: title.trim() || 'Untitled Note',
        content,
        category,
        tags,
        reminder,
        pinned,
        favourite,
        updatedAt: formatNow(),
      });
      setSaveState('Auto-saved');
    }, 500);

    return () => clearTimeout(timer);
  }, [title, content, category, tags, reminder, pinned, favourite, noteId, onSaveNote]);

  const handleCommand = (cmd) => {
    editorRef.current?.focus();
    document.execCommand(cmd, false, null);
    setContent(editorRef.current?.innerHTML || '');
  };

  const handleInsertLink = () => {
    const url = window.prompt('Enter URL (https://...)');
    if (!url) return;
    const cleanUrl = /^https?:\/\//i.test(url.trim())
      ? url.trim()
      : `https://${url.trim()}`;
    editorRef.current?.focus();
    document.execCommand('createLink', false, cleanUrl);
    setContent(editorRef.current?.innerHTML || '');
  };

  const handleInsertImage = () => {
    const url = window.prompt('Enter image URL');
    if (!url) return;
    editorRef.current?.focus();
    document.execCommand('insertImage', false, url.trim());
    setContent(editorRef.current?.innerHTML || '');
  };

  const handleAddTag = (e) => {
    if (e.key !== 'Enter' && e.type !== 'click') return;
    e.preventDefault();
    const clean = tagInput.trim().toLowerCase().replace(/^#/, '');
    if (!clean || tags.includes(clean)) return;
    setTags((prev) => [...prev, clean]);
    setTagInput('');
  };

  const handleRemoveTag = (target) => {
    setTags((prev) => prev.filter((t) => t !== target));
  };

  const handleManualSave = () => {
    onSaveNote({
      id: noteId,
      title: title.trim() || 'Untitled Note',
      content,
      category,
      tags,
      reminder,
      pinned,
      favourite,
      updatedAt: formatNow(),
    });
    navigate('/notes');
  };

  const handleDelete = () => {
    if (existingNote) {
      onMoveToTrash(existingNote.id);
    }
    navigate('/notes');
  };

  const plainText = getPlainText(content);
  const wordCount = plainText ? plainText.split(/\s+/).filter(Boolean).length : 0;
  const charCount = plainText.length;

  return (
    <div className="na-editor-page">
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
          <span className="na-save-indicator">{saveState}</span>
          <button
            type="button"
            className={`na-ghost-btn ${favourite ? 'active' : ''}`}
            onClick={() => setFavourite((prev) => !prev)}
          >
            <Star size={15} />
            <span>Favourite</span>
          </button>
          <button
            type="button"
            className={`na-ghost-btn ${pinned ? 'active' : ''}`}
            onClick={() => setPinned((prev) => !prev)}
          >
            <Pin size={15} />
            <span>{pinned ? 'Pinned' : 'Pin'}</span>
          </button>
          {existingNote && (
            <button
              type="button"
              className="na-danger-btn"
              onClick={handleDelete}
            >
              <Trash2 size={15} />
              <span>Trash</span>
            </button>
          )}
          <button
            type="button"
            className="na-primary-btn"
            onClick={handleManualSave}
          >
            <Save size={15} />
            <span>Save Note</span>
          </button>
        </div>
      </div>

      <div className="na-editor-card">
        <input
          type="text"
          placeholder="Note title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="na-title-input"
        />

        <EditorToolbar
          onCommand={handleCommand}
          onInsertLink={handleInsertLink}
          onInsertImage={handleInsertImage}
        />

        <div
          ref={editorRef}
          className="na-rich-editor"
          contentEditable
          suppressContentEditableWarning
          data-placeholder="Start writing your note..."
          onInput={(e) => setContent(e.currentTarget.innerHTML)}
        />

        <div className="na-editor-meta-grid">
          <div className="na-meta-field">
            <label className="na-label" htmlFor="editor-category">
              Category
            </label>
            <select
              id="editor-category"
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
            <label className="na-label" htmlFor="note-reminder">
              Reminder
            </label>
            <input
              id="note-reminder"
              type="datetime-local"
              value={reminder}
              onChange={(e) => setReminder(e.target.value)}
              className="na-input"
            />
          </div>

          <div className="na-meta-field full">
            <label className="na-label">Tags</label>
            <div className="na-tag-input-row">
              <input
                type="text"
                placeholder="Add tag and press Enter"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={handleAddTag}
                className="na-input"
              />
              <button
                type="button"
                className="na-ghost-btn"
                onClick={handleAddTag}
              >
                Add
              </button>
            </div>

            {tags.length > 0 && (
              <div className="na-note-tags">
                {tags.map((tag) => (
                  <span key={tag} className="na-tag-chip removable">
                    #{tag}
                    <button
                      type="button"
                      onClick={() => handleRemoveTag(tag)}
                      aria-label={`Remove ${tag}`}
                    >
                      <X size={12} />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="na-counter-bar">
          <span>{wordCount} words</span>
          <span>{charCount} characters</span>
        </div>
      </div>
    </div>
  );
}