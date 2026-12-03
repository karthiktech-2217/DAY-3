// 1. Import React and useState
import React, { useState } from 'react';

// 2. Three screen sizes we want to test
type ViewportMode = 'phone' | 'tablet' | 'laptop';

// 3. Sample module cards to display in the responsive grid
const ITEMS = [
  { id: 1, title: 'React Basics', tag: 'Day 2' },
  { id: 2, title: 'SPA Routing', tag: 'Day 3' },
  { id: 3, title: 'REST APIs', tag: 'Day 3' },
  { id: 4, title: 'Tailwind UI', tag: 'Day 3' },
  { id: 5, title: 'Global State', tag: 'Day 4' },
  { id: 6, title: 'Cloud Deploy', tag: 'Day 5' }
];

export const Mod08_ResponsiveGridApp: React.FC = () => {
  // 4. Remember which device preview is currently selected
  const [viewport, setViewport] = useState<ViewportMode>('laptop');

  // 5. Pick column count & frame width based on selected device
  const cols = viewport === 'phone' ? 1 : viewport === 'tablet' ? 2 : 3;
  const maxWidth = viewport === 'phone' ? '360px' : viewport === 'tablet' ? '640px' : '100%';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      {/* 6. Device Switcher Buttons (Phone / Tablet / Laptop) */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
        {(
          [
            { id: 'phone', label: '📱 Phone (360px • 1 Col)' },
            { id: 'tablet', label: '📟 Tablet md: (768px • 2 Cols)' },
            { id: 'laptop', label: '💻 Laptop lg: (1024px • 3 Cols)' }
          ] as const
        ).map((d) => (
          <button
            key={d.id}
            onClick={() => setViewport(d.id)} // Switch device preview on click
            style={{
              padding: '7px 14px',
              borderRadius: '8px',
              border: viewport === d.id ? '2px solid #2563eb' : '1px solid #cbd5e1',
              backgroundColor: viewport === d.id ? '#2563eb' : '#ffffff',
              color: viewport === d.id ? '#ffffff' : '#334155',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            {d.label}
          </button>
        ))}
      </div>

      {/* 7. Shows the equivalent Tailwind responsive className */}
      <div style={{ backgroundColor: '#0f172a', color: '#38bdf8', padding: '8px 14px', borderRadius: '8px', fontFamily: 'Consolas, monospace', fontSize: '13px' }}>
        className=&quot;<strong style={{ color: '#fde047' }}>grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3</strong>&quot; → Active: <strong>{cols} Column(s)</strong>
      </div>

      {/* 8. Simulated Device Frame that resizes smoothly */}
      <div
        style={{
          width: '100%',
          maxWidth,
          margin: '0 auto',
          border: '3px solid #334155',
          borderRadius: '14px',
          padding: '14px',
          backgroundColor: '#f8fafc',
          transition: 'max-width 0.25s ease'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <strong style={{ fontSize: '14px' }}>SJBIT Modules</strong>
          {/* 9. Hide this badge on Phone (just like Tailwind's `hidden md:inline`) */}
          {viewport !== 'phone' && (
            <span style={{ fontSize: '11.5px', fontWeight: 700, backgroundColor: '#dcfce7', color: '#15803d', padding: '3px 8px', borderRadius: '999px' }}>
              hidden md:inline (Desktop Badge)
            </span>
          )}
        </div>

        {/* 10. Responsive Grid: 1 col on Phone, 2 on Tablet, 3 on Laptop */}
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: '10px' }}>
          {ITEMS.map((item) => (
            <div key={item.id} style={{ backgroundColor: '#ffffff', border: '1px solid #cbd5e1', borderRadius: '8px', padding: '12px' }}>
              <div style={{ fontSize: '11px', fontWeight: 800, color: '#2563eb' }}>{item.tag}</div>
              <div style={{ fontWeight: 700, fontSize: '14px' }}>{item.title}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
