import React from 'react';
import {
  Bold,
  Italic,
  Underline,
  List,
  ListOrdered,
  Link2,
  ImagePlus,
} from 'lucide-react';

export default function EditorToolbar({ onCommand, onInsertLink, onInsertImage }) {
  return (
    <div className="na-toolbar" role="toolbar" aria-label="Formatting toolbar">
      <button
        type="button"
        className="na-tool-btn"
        onClick={() => onCommand('bold')}
        title="Bold"
        aria-label="Bold"
      >
        <Bold size={16} />
      </button>
      <button
        type="button"
        className="na-tool-btn"
        onClick={() => onCommand('italic')}
        title="Italic"
        aria-label="Italic"
      >
        <Italic size={16} />
      </button>
      <button
        type="button"
        className="na-tool-btn"
        onClick={() => onCommand('underline')}
        title="Underline"
        aria-label="Underline"
      >
        <Underline size={16} />
      </button>

      <span className="na-tool-sep" />

      <button
        type="button"
        className="na-tool-btn"
        onClick={() => onCommand('insertUnorderedList')}
        title="Bullet List"
        aria-label="Bullet List"
      >
        <List size={16} />
      </button>
      <button
        type="button"
        className="na-tool-btn"
        onClick={() => onCommand('insertOrderedList')}
        title="Numbered List"
        aria-label="Numbered List"
      >
        <ListOrdered size={16} />
      </button>

      <span className="na-tool-sep" />

      <button
        type="button"
        className="na-tool-btn"
        onClick={onInsertLink}
        title="Add Link"
        aria-label="Add Link"
      >
        <Link2 size={16} />
      </button>
      <button
        type="button"
        className="na-tool-btn"
        onClick={onInsertImage}
        title="Add Image"
        aria-label="Add Image"
      >
        <ImagePlus size={16} />
      </button>
    </div>
  );
}