import React, { useCallback, useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import NotesPage from './pages/NotesPage';
import EditorPage from './pages/EditorPage';
import NoteFormPage from './pages/NoteFormPage';
import NoteDetailsPage from './pages/NoteDetailsPage';
import CategoriesPage from './pages/CategoriesPage';
import FavouritePage from './pages/FavouritePage';
import StatsPage from './pages/StatsPage';
import TrashPage from './pages/TrashPage';
import './App.css';

const NOTES_KEY = 'notes_studio_items_v2';
const TRASH_KEY = 'notes_studio_trash_v2';
const THEME_KEY = 'notes_studio_theme_v2';

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [notes, setNotes] = useState(() => loadJson(NOTES_KEY, []));
  const [trashNotes, setTrashNotes] = useState(() => loadJson(TRASH_KEY, []));
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem(THEME_KEY) === 'dark'
  );

  useEffect(() => {
    localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    localStorage.setItem(TRASH_KEY, JSON.stringify(trashNotes));
  }, [trashNotes]);

  useEffect(() => {
    localStorage.setItem(THEME_KEY, darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const handleSaveNote = useCallback((updatedNote) => {
    setNotes((prev) => {
      const exists = prev.some((n) => String(n.id) === String(updatedNote.id));
      if (exists) {
        return prev.map((n) =>
          String(n.id) === String(updatedNote.id) ? updatedNote : n
        );
      }
      return [updatedNote, ...prev];
    });
  }, []);

  const handleMoveToTrash = useCallback((id) => {
    setNotes((prev) => {
      const target = prev.find((n) => String(n.id) === String(id));
      if (target) {
        setTrashNotes((tPrev) => [target, ...tPrev]);
      }
      return prev.filter((n) => String(n.id) !== String(id));
    });
  }, []);

  const handleRestoreNote = useCallback((id) => {
    setTrashNotes((prev) => {
      const target = prev.find((n) => String(n.id) === String(id));
      if (target) {
        setNotes((nPrev) => [target, ...nPrev]);
      }
      return prev.filter((n) => String(n.id) !== String(id));
    });
  }, []);

  const handleDeletePermanent = useCallback((id) => {
    setTrashNotes((prev) => prev.filter((n) => String(n.id) !== String(id)));
  }, []);

  const handleEmptyTrash = useCallback(() => {
    setTrashNotes([]);
  }, []);

  const handleTogglePin = useCallback((id) => {
    setNotes((prev) =>
      prev.map((n) =>
        String(n.id) === String(id) ? { ...n, pinned: !n.pinned } : n
      )
    );
  }, []);

  const handleToggleFavourite = useCallback((id) => {
    setNotes((prev) =>
      prev.map((n) =>
        String(n.id) === String(id) ? { ...n, favourite: !n.favourite } : n
      )
    );
  }, []);

  const favouriteCount = notes.filter((n) => n.favourite).length;

  return (
    <Router>
      <div className={`na-shell ${darkMode ? 'dark' : ''}`}>
        <div className="na-container">
          <Navbar
            notesCount={notes.length}
            favouriteCount={favouriteCount}
            trashCount={trashNotes.length}
            darkMode={darkMode}
            onToggleTheme={() => setDarkMode((prev) => !prev)}
          />

          <main className="na-main">
            <Routes>
              <Route
                path="/"
                element={
                  <HomePage
                    notes={notes}
                    trashCount={trashNotes.length}
                    onMoveToTrash={handleMoveToTrash}
                    onTogglePin={handleTogglePin}
                    onToggleFavourite={handleToggleFavourite}
                  />
                }
              />
              <Route
                path="/notes"
                element={
                  <NotesPage
                    notes={notes}
                    onMoveToTrash={handleMoveToTrash}
                    onTogglePin={handleTogglePin}
                    onToggleFavourite={handleToggleFavourite}
                  />
                }
              />
              <Route
                path="/editor"
                element={
                  <EditorPage
                    notes={notes}
                    onSaveNote={handleSaveNote}
                    onMoveToTrash={handleMoveToTrash}
                  />
                }
              />
              <Route
                path="/editor/:id"
                element={
                  <EditorPage
                    notes={notes}
                    onSaveNote={handleSaveNote}
                    onMoveToTrash={handleMoveToTrash}
                  />
                }
              />
              <Route
                path="/note-form"
                element={<NoteFormPage onSaveNote={handleSaveNote} />}
              />
              <Route
                path="/note/:id"
                element={
                  <NoteDetailsPage
                    notes={notes}
                    onMoveToTrash={handleMoveToTrash}
                    onToggleFavourite={handleToggleFavourite}
                  />
                }
              />
              <Route
                path="/categories"
                element={
                  <CategoriesPage
                    notes={notes}
                    onMoveToTrash={handleMoveToTrash}
                    onTogglePin={handleTogglePin}
                    onToggleFavourite={handleToggleFavourite}
                  />
                }
              />
              <Route
                path="/favourite"
                element={
                  <FavouritePage
                    notes={notes}
                    onMoveToTrash={handleMoveToTrash}
                    onTogglePin={handleTogglePin}
                    onToggleFavourite={handleToggleFavourite}
                  />
                }
              />
              <Route
                path="/stats"
                element={<StatsPage notes={notes} trashNotes={trashNotes} />}
              />
              <Route
                path="/trash"
                element={
                  <TrashPage
                    trashNotes={trashNotes}
                    onRestoreNote={handleRestoreNote}
                    onDeletePermanent={handleDeletePermanent}
                    onEmptyTrash={handleEmptyTrash}
                  />
                }
              />
            </Routes>
          </main>

          <Footer />
        </div>
      </div>
    </Router>
  );
}