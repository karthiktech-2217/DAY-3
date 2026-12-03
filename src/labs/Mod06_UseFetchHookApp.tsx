// 1. Import useState (memory), useEffect (auto-run), and useCallback (memoize function)
import React, { useState, useEffect, useCallback } from 'react';

// 2. Custom Hook: starts with "use" and packages data + loading + error + refetch in ONE place
function useFetch<T>(endpoint: string) {
  // 3. Store fetched data, loading status, and error message
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  // 4. Function that fetches data for the given endpoint
  const load = useCallback(async () => {
    setLoading(true); // Start loading spinner
    setError(''); // Clear previous error
    try {
      // 5. Simulate network delay (450ms)
      await new Promise((r) => setTimeout(r, 450));
      // 6. Simulate a 404 error if endpoint is '/api/broken'
      if (endpoint === '/api/broken') {
        throw new Error('404: Endpoint not found!');
      }
      // 7. Simulated database responses
      const mockDb: Record<string, unknown> = {
        '/api/toppers': [
          { id: 1, label: 'Diya Nair (9.6 CGPA)' },
          { id: 2, label: 'Aarav Sharma (9.3 CGPA)' }
        ],
        '/api/events': [
          { id: 1, label: 'React Sprint — 2:00 PM' },
          { id: 2, label: 'Code Golf — Friday' }
        ]
      };
      // 8. Save matching data into state
      setData((mockDb[endpoint] as T) || ([] as unknown as T));
    } catch (err) {
      // 9. Save error message if anything failed
      setError(err instanceof Error ? err.message : 'Fetch error');
    } finally {
      // 10. Always stop loading at the end
      setLoading(false);
    }
  }, [endpoint]);

  // 11. Run load() automatically whenever endpoint changes
  useEffect(() => {
    load();
  }, [load]);

  // 12. Return everything a component needs in 1 clean object
  return { data, loading, error, refetch: load };
}

// 13. Shape of one list item
interface SimpleItem {
  id: number;
  label: string;
}

export const Mod06_UseFetchHookApp: React.FC = () => {
  // 14. Endpoint for Widget 1 (can switch to '/api/broken' to test errors)
  const [endpoint1, setEndpoint1] = useState<string>('/api/toppers');

  // 15. BOTH widgets reuse the exact same 1-line useFetch() hook!
  const toppers = useFetch<SimpleItem[]>(endpoint1);
  const events = useFetch<SimpleItem[]>('/api/events');

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '14px' }}>
      {/* 16. Widget 1: Toppers List */}
      <div style={{ border: '1px solid #cbd5e1', borderRadius: '12px', padding: '14px', backgroundColor: '#f8fafc' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', gap: '6px', flexWrap: 'wrap' }}>
          <strong>🏆 Widget 1: {endpoint1}</strong>
          <div style={{ display: 'flex', gap: '6px' }}>
            {/* 17. Refetch button calls toppers.refetch() from our custom hook */}
            <button
              onClick={() => (endpoint1 === '/api/toppers' ? toppers.refetch() : setEndpoint1('/api/toppers'))}
              style={{ padding: '4px 10px', borderRadius: '6px', border: 'none', backgroundColor: '#2563eb', color: '#fff', fontSize: '12px', fontWeight: 700, cursor: 'pointer' }}
            >
              🔄 Refetch
            </button>
            {/* 18. Switch endpoint to '/api/broken' to test hook error handling */}
            <button
              onClick={() => setEndpoint1('/api/broken')}
              style={{ padding: '4px 10px', borderRadius: '6px', border: '1px solid #fca5a5', backgroundColor: '#fef2f2', color: '#b91c1c', fontSize: '12px', fontWeight: 700, cursor: 'pointer' }}
            >
              Test Error
            </button>
          </div>
        </div>

        {/* 19. Render Loading, Error, or Data for Widget 1 */}
        {toppers.loading ? (
          <div style={{ color: '#2563eb', fontWeight: 700 }}>⏳ Loading via useFetch...</div>
        ) : toppers.error ? (
          <div style={{ color: '#dc2626', fontWeight: 700 }}>❌ {toppers.error}</div>
        ) : (
          <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '13.5px' }}>
            {toppers.data?.map((item) => <li key={item.id}>{item.label}</li>)}
          </ul>
        )}
      </div>

      {/* 20. Widget 2: Events List (reuses the same hook!) */}
      <div style={{ border: '1px solid #cbd5e1', borderRadius: '12px', padding: '14px', backgroundColor: '#f8fafc' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
          <strong>🎉 Widget 2: /api/events</strong>
          <button
            onClick={events.refetch}
            style={{ padding: '4px 10px', borderRadius: '6px', border: 'none', backgroundColor: '#16a34a', color: '#fff', fontSize: '12px', fontWeight: 700, cursor: 'pointer' }}
          >
            🔄 Refetch
          </button>
        </div>

        {/* 21. Render Loading or Data for Widget 2 */}
        {events.loading ? (
          <div style={{ color: '#16a34a', fontWeight: 700 }}>⏳ Loading via useFetch...</div>
        ) : (
          <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '13.5px' }}>
            {events.data?.map((item) => <li key={item.id}>{item.label}</li>)}
          </ul>
        )}
      </div>
    </div>
  );
};
