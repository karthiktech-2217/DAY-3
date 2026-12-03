// 1. Import useState (memory) and useEffect (runs code when component loads)
import React, { useState, useEffect } from 'react';

// 2. Shape of one Notice item
interface Notice {
  id: number;
  title: string;
  tag: string;
}

// 3. Simulated backend API (acts like a real server without needing Wi-Fi!)
const fakeFetchNotices = (shouldFail: boolean): Promise<{ ok: boolean; status: number; json: () => Promise<Notice[]> }> =>
  new Promise((resolve) => {
    // 4. Wait 650ms to simulate real internet delay
    setTimeout(() => {
      if (shouldFail) {
        // 5. Return a 500 server error response
        resolve({ ok: false, status: 500, json: async () => [] });
      } else {
        // 6. Return a 200 OK response with JSON data
        resolve({
          ok: true,
          status: 200,
          json: async () => [
            { id: 1, title: 'Day 3 React API Workshop at 9:00 AM', tag: 'Workshop' },
            { id: 2, title: 'Library Open Till 8:00 PM Today', tag: 'Campus' },
            { id: 3, title: '40-Team Sprint Starts at 2:00 PM', tag: 'Hackathon' }
          ]
        });
      }
    }, 650);
  });

export const Mod04_RestApiApp: React.FC = () => {
  // 7. State for notices list, loading spinner, error message, and waiter logs
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [logs, setLogs] = useState<string[]>([]);
  const [newTitle, setNewTitle] = useState<string>('');

  // 8. Async function that fetches notices using try / catch / finally
  const loadNotices = async (simulateError = false) => {
    setLoading(true); // Turn spinner ON
    setError(''); // Clear any old error
    setLogs([`1. Waiter sent GET /api/notices (simulateError=${simulateError})...`]);

    try {
      // 9. Wait for the waiter (API) to return a response
      const res = await fakeFetchNotices(simulateError);
      setLogs((prev) => [...prev, `2. Kitchen replied with HTTP ${res.status} (ok=${res.ok})`]);

      // 10. IMPORTANT: fetch() does NOT throw automatically on 404/500! Always check !res.ok
      if (!res.ok) {
        throw new Error(`Server returned HTTP ${res.status} Error!`);
      }

      // 11. Convert response body to JavaScript array
      const data = await res.json();
      setNotices(data); // Save data into state
      setLogs((prev) => [...prev, `3. Unpacked ${data.length} notices from JSON!`]);
    } catch (err) {
      // 12. Runs ONLY if something failed above
      const msg = err instanceof Error ? err.message : 'Network error';
      setError(msg);
      setLogs((prev) => [...prev, `❌ Caught in catch(): ${msg}`]);
    } finally {
      // 13. ALWAYS runs at the end (success or error) to turn spinner OFF
      setLoading(false);
      setLogs((prev) => [...prev, '4. finally() turned loading = false']);
    }
  };

  // 14. Load notices automatically once when the page opens
  useEffect(() => {
    loadNotices(false);
  }, []);

  // 15. Simulates sending a POST request to add a new notice
  const handlePostNotice = async (e: React.FormEvent) => {
    e.preventDefault(); // Stop browser form reload
    if (!newTitle.trim()) return; // Ignore blank input
    setLoading(true);
    setLogs(['1. Waiter sending POST /api/notices...']);
    await new Promise((r) => setTimeout(r, 400));
    // 16. Add the new notice to the top of the list immutably
    setNotices((prev) => [{ id: Date.now(), title: newTitle.trim(), tag: 'POST Added' }, ...prev]);
    setNewTitle(''); // Clear input box
    setLoading(false);
    setLogs((prev) => [...prev, '2. POST 201 Created — Notice added to list!']);
  };

  return (
    <div style={{ border: '1px solid #cbd5e1', borderRadius: '12px', padding: '16px', backgroundColor: '#ffffff' }}>
      {/* 17. GET & Error Test Buttons */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '14px' }}>
        <button
          onClick={() => loadNotices(false)}
          disabled={loading}
          style={{ padding: '8px 14px', borderRadius: '8px', border: 'none', backgroundColor: '#2563eb', color: '#fff', fontWeight: 700, cursor: 'pointer' }}
        >
          🔄 Fetch Notices (200 OK)
        </button>
        <button
          onClick={() => loadNotices(true)}
          disabled={loading}
          style={{ padding: '8px 14px', borderRadius: '8px', border: '1px solid #fca5a5', backgroundColor: '#fef2f2', color: '#b91c1c', fontWeight: 700, cursor: 'pointer' }}
        >
          💥 Test Kitchen Error (500)
        </button>
      </div>

      {/* 18. POST Form */}
      <form onSubmit={handlePostNotice} style={{ display: 'flex', gap: '8px', marginBottom: '14px', flexWrap: 'wrap' }}>
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="Type a new notice to POST..."
          style={{ flex: 1, minWidth: '200px', padding: '8px 12px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
        />
        <button
          type="submit"
          disabled={loading}
          style={{ padding: '8px 14px', borderRadius: '8px', border: 'none', backgroundColor: '#16a34a', color: '#fff', fontWeight: 700, cursor: 'pointer' }}
        >
          ➕ POST Notice
        </button>
      </form>

      {/* 19. Left = Notice Board | Right = Waiter Lifecycle Log */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '14px' }}>
        <div style={{ backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '14px' }}>
          <div style={{ fontSize: '12px', fontWeight: 800, color: '#475569', marginBottom: '8px' }}>NOTICE BOARD</div>
          {loading ? (
            <div style={{ color: '#2563eb', fontWeight: 700 }}>⏳ Waiter is fetching data from kitchen...</div>
          ) : error ? (
            <div style={{ color: '#dc2626', fontWeight: 700 }}>❌ {error}</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {notices.map((n) => (
                <div key={n.id} style={{ backgroundColor: '#fff', border: '1px solid #cbd5e1', borderRadius: '8px', padding: '8px 12px', fontSize: '13.5px' }}>
                  <span style={{ fontSize: '11px', fontWeight: 800, color: '#2563eb', marginRight: '6px' }}>[{n.tag}]</span>
                  {n.title}
                </div>
              ))}
            </div>
          )}
        </div>

        <div style={{ backgroundColor: '#0f172a', color: '#e2e8f0', borderRadius: '10px', padding: '14px', fontFamily: 'Consolas, monospace', fontSize: '12.5px' }}>
          <div style={{ color: '#38bdf8', fontWeight: 800, marginBottom: '6px' }}>WAITER LIFECYCLE LOG</div>
          {logs.map((line, i) => (
            <div key={i} style={{ marginBottom: '4px' }}>{line}</div>
          ))}
        </div>
      </div>
    </div>
  );
};
