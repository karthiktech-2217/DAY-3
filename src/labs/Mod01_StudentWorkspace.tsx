import React, { useState } from 'react';

// ============================================================================
// DAY 3 • MODULE 01 STUDENT TASK (Build From Scratch — No Answer Given!)
// File: src/labs/Mod01_StudentWorkspace.tsx
// ============================================================================

type CinemaRoute = '/' | '/movies' | '/snacks' | '*';

export const Mod01_StudentWorkspace: React.FC = () => {
  // Step 1: State for the current page address
  const [page, setPage] = useState<CinemaRoute>('/');

  const navButtons: { path: CinemaRoute; label: string }[] = [
    { path: '/', label: '🏠 Home' },
    { path: '/movies', label: '🎬 Movies' },
    { path: '/snacks', label: '🍿 Snacks' },
    { path: '*', label: '❌ Wrong Page' }
  ];

  return (
    <div style={{ border: '1px solid #cbd5e1', borderRadius: '12px', overflow: 'hidden', backgroundColor: '#ffffff' }}>
      {/* Step 2: Top Address Bar showing cinema.app + current page */}
      <div
        style={{
          backgroundColor: '#0f172a',
          color: '#ffffff',
          padding: '10px 14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        <div
          style={{
            backgroundColor: '#1e293b',
            border: '1px solid #334155',
            borderRadius: '8px',
            padding: '6px 12px',
            fontFamily: 'Consolas, monospace',
            fontSize: '13px',
            color: '#38bdf8'
          }}
        >
          cinema.app<strong style={{ color: '#fde047' }}>{page}</strong>
        </div>
        <span style={{ fontSize: '12px', color: '#94a3b8', fontWeight: 600 }}>
          ⚡ Instant SPA Routing Active
        </span>
      </div>

      {/* Step 3: 4 Menu Buttons with active blue highlight */}
      <div
        style={{
          backgroundColor: '#f8fafc',
          borderBottom: '1px solid #e2e8f0',
          padding: '10px 16px',
          display: 'flex',
          gap: '8px',
          flexWrap: 'wrap'
        }}
      >
        {navButtons.map((btn) => {
          const isActive = page === btn.path;
          return (
            <button
              key={btn.path}
              onClick={() => setPage(btn.path)}
              style={{
                padding: '7px 14px',
                borderRadius: '8px',
                border: isActive ? '2px solid #2563eb' : '1px solid #cbd5e1',
                backgroundColor: isActive ? '#2563eb' : '#ffffff',
                color: isActive ? '#ffffff' : '#334155',
                fontWeight: 700,
                fontSize: '13px',
                cursor: 'pointer'
              }}
            >
              {btn.label}
            </button>
          );
        })}
      </div>

      {/* Step 4: Screen Switcher showing ONLY the matching view */}
      <div style={{ padding: '20px' }}>
        {page === '/' && (
          <div style={{ backgroundColor: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '10px', padding: '18px' }}>
            <h3 style={{ margin: '0 0 6px 0' }}>🏠 Welcome to SJBIT Campus Cinema!</h3>
            <p style={{ margin: '0 0 12px 0', fontSize: '14px', color: '#334155' }}>
              Book your favorite blockbusters and snacks instantly with zero page reloads.
            </p>
            <button
              onClick={() => setPage('/movies')}
              style={{
                padding: '8px 16px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: '#2563eb',
                color: '#ffffff',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              Go to Movies →
            </button>
          </div>
        )}

        {page === '/movies' && (
          <div style={{ backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '10px', padding: '18px' }}>
            <h3 style={{ margin: '0 0 8px 0' }}>🎬 Now Showing</h3>
            <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '14px', color: '#14532d' }}>
              <li>Interstellar (IMAX Re-Release) — 6:30 PM</li>
              <li>Kantara: Chapter 1 — 9:15 PM</li>
              <li>Dune: Part Two — 4:00 PM</li>
            </ul>
          </div>
        )}

        {page === '/snacks' && (
          <div style={{ backgroundColor: '#faf5ff', border: '1px solid #e9d5ff', borderRadius: '10px', padding: '18px' }}>
            <h3 style={{ margin: '0 0 8px 0' }}>🍿 Interval Snacks & Drinks</h3>
            <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '14px', color: '#4c1d95' }}>
              <li>Caramel Popcorn (Large) — ₹120</li>
              <li>Salted Cheese Popcorn — ₹90</li>
              <li>Chilled Cold Drink — ₹50</li>
            </ul>
          </div>
        )}

        {page === '*' && (
          <div style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: '10px', padding: '18px' }}>
            <h3 style={{ margin: '0 0 6px 0', color: '#991b1b' }}>❌ 404 — Page Not Found</h3>
            <p style={{ margin: '0 0 12px 0', fontSize: '14px', color: '#7f1d1d' }}>
              The cinema screen or route you entered does not exist.
            </p>
            <button
              onClick={() => setPage('/')}
              style={{
                padding: '7px 14px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: '#dc2626',
                color: '#ffffff',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              ← Go Back Home
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
