import React, { useMemo } from 'react';

function countWords(html) {
  const div = document.createElement('div');
  div.innerHTML = html || '';
  const text = (div.textContent || div.innerText || '').trim();
  return text ? text.split(/\s+/).filter(Boolean).length : 0;
}

export default function StatsPage({ notes, trashNotes }) {
  const stats = useMemo(() => {
    const totalWords = notes.reduce((sum, n) => sum + countWords(n.content), 0);
    const pinned = notes.filter((n) => n.pinned).length;
    const favourites = notes.filter((n) => n.favourite).length;
    const reminders = notes.filter((n) => Boolean(n.reminder)).length;

    const byCategory = {};
    notes.forEach((n) => {
      const cat = n.category || 'General';
      byCategory[cat] = (byCategory[cat] || 0) + 1;
    });

    return { totalWords, pinned, favourites, reminders, byCategory };
  }, [notes]);

  return (
    <div className="na-page">
      <div className="na-section-head">
        <div>
          <h1>Statistics</h1>
          <p className="na-muted">Summary of your writing activity and categories.</p>
        </div>
      </div>

      <section className="na-stats-grid">
        <div className="na-stat-card">
          <span>Active Notes</span>
          <strong>{notes.length}</strong>
        </div>
        <div className="na-stat-card">
          <span>Total Words</span>
          <strong>{stats.totalWords}</strong>
        </div>
        <div className="na-stat-card">
          <span>Favourites</span>
          <strong>{stats.favourites}</strong>
        </div>
        <div className="na-stat-card">
          <span>Reminders</span>
          <strong>{stats.reminders}</strong>
        </div>
        <div className="na-stat-card">
          <span>Pinned</span>
          <strong>{stats.pinned}</strong>
        </div>
        <div className="na-stat-card">
          <span>Trash</span>
          <strong>{trashNotes.length}</strong>
        </div>
      </section>

      <section className="na-editor-card">
        <h3 className="mb-12">Notes by Category</h3>
        {Object.keys(stats.byCategory).length === 0 ? (
          <p className="na-muted">No category data available yet.</p>
        ) : (
          <div className="na-breakdown-list">
            {Object.entries(stats.byCategory).map(([cat, count]) => {
              const pct = notes.length ? Math.round((count / notes.length) * 100) : 0;
              return (
                <div key={cat} className="na-breakdown-row">
                  <div className="na-breakdown-top">
                    <span>{cat}</span>
                    <strong>
                      {count} ({pct}%)
                    </strong>
                  </div>
                  <div className="na-progress-track">
                    <div className="na-progress-fill" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}