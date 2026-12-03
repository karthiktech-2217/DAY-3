// 1. Import React and useState to remember which Tailwind classes are selected
import React, { useState } from 'react';

// 2. Four style slots so changing one category never clashes with another
type SlotKey = 'spacing' | 'layout' | 'color' | 'border';

// 3. Shape of one clickable Cheat-Sheet button
interface CheatItem {
  slot: SlotKey;
  cls: string;
  meaning: string;
}

// 4. All 4 Tailwind CSS Cheat-Sheet groups
const CHEAT_SHEET: Array<{ group: string; color: string; items: CheatItem[] }> = [
  {
    group: '1. Spacing (1 unit = 4px)',
    color: '#2563eb',
    items: [
      { slot: 'spacing', cls: 'p-4 gap-2', meaning: 'Padding 16px (4×4px), Gap 8px' },
      { slot: 'spacing', cls: 'px-6 py-2 gap-4', meaning: 'Left/Right 24px, Top/Bottom 8px' },
      { slot: 'spacing', cls: 'p-8 gap-6', meaning: 'Big Padding 32px, Big Gap 24px' }
    ]
  },
  {
    group: '2. Flexbox & Grid',
    color: '#16a34a',
    items: [
      { slot: 'layout', cls: 'flex items-center justify-between', meaning: 'Side-by-side, pushed apart' },
      { slot: 'layout', cls: 'flex flex-col items-center text-center', meaning: 'Stacked vertically & centered' },
      { slot: 'layout', cls: 'grid grid-cols-3', meaning: '3 equal columns side-by-side' }
    ]
  },
  {
    group: '3. Colors & Typography',
    color: '#7c3aed',
    items: [
      { slot: 'color', cls: 'bg-white text-slate-900 text-base', meaning: 'White card + Dark text' },
      { slot: 'color', cls: 'bg-blue-600 text-white text-lg font-bold', meaning: 'Blue card + Bold White text' },
      { slot: 'color', cls: 'bg-slate-900 text-white text-xl font-extrabold', meaning: 'Dark Navy + Extra-Bold text' }
    ]
  },
  {
    group: '4. Corners, Shadows & Hover',
    color: '#ea580c',
    items: [
      { slot: 'border', cls: 'rounded-md border border-slate-300 shadow', meaning: 'Small corners + light shadow' },
      { slot: 'border', cls: 'rounded-2xl border-2 border-blue-500 shadow-xl', meaning: 'Big round corners + blue border + deep shadow' },
      { slot: 'border', cls: 'rounded-full border border-slate-300 shadow-lg', meaning: 'Pill shape + soft shadow' }
    ]
  }
];

export const Mod07_TailwindBasicsApp: React.FC = () => {
  // 5. Store the active Tailwind classes for each of the 4 slots
  const [slots, setSlots] = useState<Record<SlotKey, string>>({
    spacing: 'p-6 gap-4',
    layout: 'flex items-center justify-between',
    color: 'bg-white text-slate-900',
    border: 'rounded-2xl border border-slate-300 shadow-lg'
  });
  // 6. Track Follow button state
  const [following, setFollowing] = useState<boolean>(false);
  // 7. Show a live message explaining what just changed on click
  const [lastAction, setLastAction] = useState<string>('Click ANY button in the 4 boxes below to see the live card change immediately!');

  // 8. Combine all 4 slots into one real Tailwind className string
  const combinedClasses = `${slots.layout} ${slots.spacing} ${slots.color} ${slots.border} transition`;
  // 9. Check if Grid mode is active so we can show 3 cards side-by-side
  const isGridMode = slots.layout.includes('grid');

  // 10. Update only the clicked slot (keeps other slots intact!)
  const applyItem = (item: CheatItem) => {
    setSlots((prev) => ({ ...prev, [item.slot]: item.cls }));
    setLastAction(`✅ Applied "${item.cls}" → ${item.meaning}`);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* 11. Green Feedback Banner */}
      <div className="p-3 rounded-lg bg-emerald-50 border border-slate-300 text-emerald-700 text-sm font-bold">
        {lastAction}
      </div>

      {/* 12. Clickable 4-Category Tailwind Cheat-Sheet */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '12px' }}>
        {CHEAT_SHEET.map((sec) => (
          <div key={sec.group} style={{ border: '1px solid #cbd5e1', borderTop: `4px solid ${sec.color}`, borderRadius: '10px', padding: '12px', backgroundColor: '#f8fafc' }}>
            <div style={{ fontSize: '12.5px', fontWeight: 800, color: sec.color, marginBottom: '8px' }}>{sec.group}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '12px' }}>
              {sec.items.map((it) => {
                // 13. Highlight whichever button is currently active
                const isActive = slots[it.slot] === it.cls;
                return (
                  <button
                    key={it.cls}
                    type="button"
                    onClick={() => applyItem(it)} // Apply this Tailwind class on click
                    style={{
                      textAlign: 'left',
                      backgroundColor: isActive ? '#eff6ff' : '#ffffff',
                      border: isActive ? `2px solid ${sec.color}` : '1px solid #e2e8f0',
                      borderRadius: '8px',
                      padding: '7px 9px',
                      cursor: 'pointer'
                    }}
                  >
                    <code style={{ backgroundColor: '#e2e8f0', padding: '2px 6px', borderRadius: '4px', fontWeight: 700, color: '#0f172a' }}>{it.cls}</code>
                    <div style={{ color: '#475569', marginTop: '3px' }}>{it.meaning}</div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* 14. Live Generated className Code Bar */}
      <div className="p-3 rounded-lg bg-slate-900 text-white text-xs" style={{ fontFamily: 'Consolas, monospace' }}>
        <span style={{ color: '#38bdf8' }}>&lt;div className=&quot;</span>
        <strong style={{ color: '#fde047' }}>{combinedClasses}</strong>
        <span style={{ color: '#38bdf8' }}>&quot;&gt;</span>
      </div>

      {/* 15. Live Preview Box using real Tailwind classes from src/index.css */}
      {isGridMode ? (
        <div className={combinedClasses}>
          {['Card 1: React', 'Card 2: APIs', 'Card 3: Tailwind'].map((title) => (
            <div key={title} className="p-4 rounded-xl bg-blue-50 text-slate-900 border border-slate-300 font-bold text-sm text-center">
              {title}
            </div>
          ))}
        </div>
      ) : (
        <div className={combinedClasses}>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center font-extrabold">
              DN
            </div>
            <div>
              <div className="text-lg font-extrabold">Diya Nair</div>
              <div className="text-sm font-medium" style={{ opacity: 0.82 }}>
                3rd Sem CSE • {following ? 'Following (121 Followers)' : '120 Followers'}
              </div>
            </div>
          </div>

          {/* 16. Interactive Follow button with hover:bg-* Tailwind classes */}
          <button
            onClick={() => {
              const next = !following;
              setFollowing(next);
              setLastAction(next ? '🔔 Clicked Follow + → Now following Diya Nair!' : 'Unfollowed Diya Nair');
            }}
            className={`px-4 py-2 rounded-lg text-white font-bold text-sm transition cursor-pointer ${
              following ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-blue-600 hover:bg-blue-700'
            }`}
            style={{ border: 'none' }}
          >
            {following ? '✓ Following' : 'Follow +'}
          </button>
        </div>
      )}
    </div>
  );
};
