import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Header from './components/Header.jsx';
import Home from './pages/Home.jsx';
import NoteForm from './pages/NoteForm.jsx';
import Favorites from './pages/Favorites.jsx';
import Categories from './pages/Categories.jsx';
import Trash from './pages/Trash.jsx';
import Stats from './pages/Stats.jsx';
import NoteDetail from './pages/NoteDetail.jsx';

import './App.css';

export default function App() {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem('smart_notes');
    return saved ? JSON.parse(saved) : [];
  });

  const [trash, setTrash] = useState(() => {
    const saved = localStorage.getItem('smart_notes_trash');
    return saved ? JSON.parse(saved) : [];
  });

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('smart_notes_theme') === 'dark';
  });

  useEffect(() => {
    localStorage.setItem('smart_notes', JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    localStorage.setItem('smart_notes_trash', JSON.stringify(trash));
  }, [trash]);

  useEffect(() => {
    localStorage.setItem('smart_notes_theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const handleDelete = (id) => {
    const target = notes.find((n) => n.id === id);
    if (!target) return;
    setTrash((prev) => [target, ...prev]);
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  const toggleFavorite = (id) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id ? { ...note, isFavorite: !note.isFavorite } : note
      )
    );
  };

  const restoreNote = (id) => {
    const target = trash.find((n) => n.id === id);
    if (!target) return;
    setNotes((prev) => [target, ...prev]);
    setTrash((prev) => prev.filter((n) => n.id !== id));
  };

  const permanentDelete = (id) => {
    setTrash((prev) => prev.filter((n) => n.id !== id));
  };

  const emptyTrash = () => {
    setTrash([]);
  };

  return (
    <Router>
      <div className={`app ${darkMode ? 'dark-mode' : ''}`}>
        <div className="main-content">
          <Header
            darkMode={darkMode}
            setDarkMode={setDarkMode}
            trashCount={trash.length}
          />

          <Routes>
            <Route
              path="/"
              element={
                <Home
                  notes={notes}
                  handleDelete={handleDelete}
                  toggleFavorite={toggleFavorite}
                />
              }
            />
            <Route
              path="/add"
              element={<NoteForm notes={notes} setNotes={setNotes} />}
            />
            <Route
              path="/edit/:id"
              element={<NoteForm notes={notes} setNotes={setNotes} />}
            />
            <Route
              path="/note/:id"
              element={<NoteDetail notes={notes} handleDelete={handleDelete} />}
            />
            <Route
              path="/favorites"
              element={
                <Favorites
                  notes={notes}
                  handleDelete={handleDelete}
                  toggleFavorite={toggleFavorite}
                />
              }
            />
            <Route
              path="/categories"
              element={
                <Categories
                  notes={notes}
                  handleDelete={handleDelete}
                  toggleFavorite={toggleFavorite}
                />
              }
            />
            <Route
              path="/trash"
              element={
                <Trash
                  trash={trash}
                  restoreNote={restoreNote}
                  permanentDelete={permanentDelete}
                  emptyTrash={emptyTrash}
                />
              }
            />
            <Route
              path="/stats"
              element={<Stats notes={notes} trash={trash} />}
            />
          </Routes>
        </div>
      </div>
    </Router>
  );
}