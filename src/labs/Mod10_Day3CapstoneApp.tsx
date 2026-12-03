// 1. Import React hooks (useState, useEffect, useCallback)
import React, { useState, useEffect, useCallback } from 'react';

// 2. Shape of one Campus Place
interface Place {
  id: string;
  name: string;
  type: 'Lab' | 'Club' | 'Facility';
  block: string;
  desc: string;
}

// 3. Sample directory data
const PLACES: Place[] = [
  { id: '1', name: 'React & Web Innovation Lab', type: 'Lab', block: 'CSE Block • 2nd Floor', desc: 'Equipped with 60 systems for full-stack React & TypeScript sprints.' },
  { id: '2', name: 'SJBIT Coding & Open Source Club', type: 'Club', block: 'Auditorium Annex', desc: 'Weekly DSA, hackathons, and open-source mentorship.' },
  { id: '3', name: 'Central Digital Library', type: 'Facility', block: 'Main Block • Ground', desc: 'Quiet study hall, technical journals, and high-speed Wi-Fi.' },
  { id: '4', name: 'AI & Robotics Maker Space', type: 'Lab', block: 'ISE Block • 3rd Floor', desc: 'Hardware kits, GPU workstations, and project demo zone.' }
];

// 4. Custom useFetch Hook (Mod 6) with 3-state status (Mod 5)
function useDirectoryFetch(simulateError: boolean) {
  const [data, setData] = useState<Place[]>([]);
  const [status, setStatus] = useState<'loading' | 'error' | 'success'>('loading');

  const load = useCallback(async () => {
    setStatus('loading'); // Show loading skeleton
    await new Promise((r) => setTimeout(r, 450)); // Wait 450ms
    if (simulateError) {
      setStatus('error'); // Show error + retry screen
      return;
    }
    setData(PLACES); // Save data
    setStatus('success'); // Show cards
  }, [simulateError]);

  useEffect(() => {
    load();
  }, [load]);

  return { data, status, refetch: load };
}

export const Mod10_Day3CapstoneApp: React.FC = () => {
  // 5. Routing states (Mod 1-2): null = list view, string = :id detail view
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [typeFilter, setTypeFilter] = useState<'All' | 'Lab' | 'Club' | 'Facility'>('All');
  const [search, setSearch] = useState<string>('');
  const [failMode, setFailMode] = useState<boolean>(false);

  // 6. Call our custom hook in 1 line
  const { data, status, refetch } = useDirectoryFetch(failMode);

  // 7. Build simulated URL bar string
  const url = selectedId
    ? `/directory/${selectedId}`
    : `/directory${typeFilter !== 'All' ? `?type=${typeFilter}` : ''}`;

  // 8. Filter cards by type and search query
  const visible = data.filter((p) => {
    const matchType = typeFilter === 'All' || p.type === typeFilter;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase().trim());
    return matchType && matchSearch;
  });

  // 9. Find clicked place for /:id detail page
  const activePlace = selectedId ? data.find((p) => p.id === selectedId) : null;

  // 10. Variant color dictionary for Badges (Mod 9)
  const badgeColor: Record<Place['type'], { bg: string; text: string }> = {
    Lab: { bg: '#dbeafe', text: '#1d4ed8' },
    Club: { bg: '#ede9fe', text: '#6d28d9' },
    Facility: { bg: '#dcfce7', text: '#15803d' }
  };

  return (
    <div style={{ border: '1px solid #cbd5e1', borderRadius: '12px', overflow: 'hidden', backgroundColor: '#ffffff' }}>
      {/* 11. Shared Layout Header (Mod 3) */}
      <div style={{ backgroundColor: '#0f172a', color: '#fff', padding: '10px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
        <div style={{ fontFamily: 'Consolas, monospace', fontSize: '13px', color: '#38bdf8' }}>
          sjbit-directory.app<strong style={{ color: '#fde047' }}>{url}</strong>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={() => { setFailMode(false); refetch(); }}
            style={{ padding: '5px 10px', borderRadius: '6px', border: 'none', backgroundColor: '#2563eb', color: '#fff', fontSize: '12px', fontWeight: 700, cursor: 'pointer' }}
          >
            🔄 Reload API
          </button>
          <button
            onClick={() => setFailMode(!failMode)}
            style={{ padding: '5px 10px', borderRadius: '6px', border: '1px solid #fca5a5', backgroundColor: failMode ? '#dc2626' : '#7f1d1d', color: '#fff', fontSize: '12px', fontWeight: 700, cursor: 'pointer' }}
          >
            {failMode ? '💥 Error Mode: ON' : '💥 Simulate API Error'}
          </button>
        </div>
      </div>

      {/* 12. Body: Loading / Error / List / Detail */}
      <div style={{ padding: '18px' }}>
        {status === 'loading' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '12px' }}>
            {[1, 2, 3].map((n) => <div key={n} style={{ height: '90px', backgroundColor: '#e2e8f0', borderRadius: '10px' }} />)}
          </div>
        )}

        {status === 'error' && (
          <div style={{ textAlign: 'center', padding: '22px', backgroundColor: '#fef2f2', borderRadius: '10px', border: '1px solid #fecaca' }}>
            <h4 style={{ margin: '0 0 8px 0', color: '#991b1b' }}>⚠️ Directory API Offline</h4>
            <button onClick={() => setFailMode(false)} style={{ padding: '7px 14px', borderRadius: '8px', border: 'none', backgroundColor: '#dc2626', color: '#fff', fontWeight: 700, cursor: 'pointer' }}>
              🔄 Turn Off Error &amp; Retry
            </button>
          </div>
        )}

        {/* 13. List View */}
        {status === 'success' && selectedId === null && (
          <>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '14px' }}>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search campus places..."
                style={{ flex: 1, minWidth: '180px', padding: '7px 12px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
              />
              {(['All', 'Lab', 'Club', 'Facility'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setTypeFilter(t)}
                  style={{ padding: '7px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', backgroundColor: typeFilter === t ? '#2563eb' : '#f8fafc', color: typeFilter === t ? '#fff' : '#334155', fontWeight: 700, cursor: 'pointer' }}
                >
                  {t}
                </button>
              ))}
            </div>

            {visible.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '20px', color: '#64748b' }}>📭 No matching places found.</div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
                {visible.map((p) => (
                  <div key={p.id} onClick={() => setSelectedId(p.id)} style={{ border: '1px solid #cbd5e1', borderRadius: '10px', padding: '14px', cursor: 'pointer', backgroundColor: '#f8fafc' }}>
                    <span style={{ backgroundColor: badgeColor[p.type].bg, color: badgeColor[p.type].text, padding: '2px 8px', borderRadius: '999px', fontSize: '11px', fontWeight: 800 }}>
                      {p.type}
                    </span>
                    <h4 style={{ margin: '8px 0 4px 0', fontSize: '15px' }}>{p.name}</h4>
                    <div style={{ fontSize: '12.5px', color: '#475569' }}>{p.block}</div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* 14. Detail View (when a card is clicked) */}
        {status === 'success' && selectedId !== null && activePlace && (
          <div style={{ backgroundColor: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '10px', padding: '18px' }}>
            <span style={{ backgroundColor: badgeColor[activePlace.type].bg, color: badgeColor[activePlace.type].text, padding: '3px 10px', borderRadius: '999px', fontSize: '11px', fontWeight: 800 }}>
              {activePlace.type}
            </span>
            <h3 style={{ margin: '8px 0 4px 0' }}>{activePlace.name}</h3>
            <div style={{ fontSize: '13px', fontWeight: 700, color: '#2563eb', marginBottom: '8px' }}>{activePlace.block}</div>
            <p style={{ margin: '0 0 14px 0', fontSize: '14px', color: '#334155' }}>{activePlace.desc}</p>
            <button onClick={() => setSelectedId(null)} style={{ padding: '8px 16px', borderRadius: '8px', border: 'none', backgroundColor: '#0f172a', color: '#fff', fontWeight: 700, cursor: 'pointer' }}>
              ← Back to Directory
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
