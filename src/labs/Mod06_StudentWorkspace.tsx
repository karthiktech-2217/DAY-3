import React, { useState, useEffect, useCallback } from 'react';

// ============================================================================
// DAY 3 • MODULE 06 STUDENT TASK — REUSABLE useFetch<T>(url) CUSTOM HOOK
// File: src/labs/Mod06_StudentWorkspace.tsx
// ============================================================================

interface BookRecord {
  id: string;
  title: string;
  author: string;
  shelf: string;
  available: boolean;
}

interface ClubRecord {
  id: string;
  name: string;
  lead: string;
  members: number;
  category: 'Tech' | 'Cultural' | 'Robotics';
}

interface UseFetchResult<T> {
  data: T | null;
  loading: boolean;
  error: string;
  latencyMs: number | null;
  refetch: (simulateError?: boolean) => void;
}

// ----------------------------------------------------------------------------
// Step 1: Reusable Generic Custom Hook `useFetch<T>(url)`
// ----------------------------------------------------------------------------
function useFetch<T>(url: string): UseFetchResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const [latencyMs, setLatencyMs] = useState<number | null>(null);

  const executeFetch = useCallback(
    (simulateError = false) => {
      const startTime = performance.now();
      setLoading(true);
      setError('');

      setTimeout(() => {
        try {
          if (simulateError) {
            throw new Error(`HTTP 500: Failed to reach ${url}`);
          }

          // Simulated REST API Router based on URL
          let responsePayload: unknown;

          if (url === '/api/books') {
            responsePayload = [
              { id: 'BK-01', title: 'Designing Data-Intensive Applications', author: 'Martin Kleppmann', shelf: 'CS-A4', available: true },
              { id: 'BK-02', title: 'Clean Code & TypeScript Patterns', author: 'Robert C. Martin', shelf: 'CS-B2', available: true },
              { id: 'BK-03', title: 'Operating System Concepts', author: 'Abraham Silberschatz', shelf: 'SYS-01', available: false }
            ] satisfies BookRecord[];
          } else if (url === '/api/clubs') {
            responsePayload = [
              { id: 'CLB-01', name: 'SJBIT Coding & Open-Source Club', lead: 'Karthik A.', members: 142, category: 'Tech' },
              { id: 'CLB-02', name: 'Aero & Autonomous Robotics Society', lead: 'Ananya R.', members: 86, category: 'Robotics' },
              { id: 'CLB-03', name: 'Sanskriti Cultural & Music Forum', lead: 'Pranav K.', members: 195, category: 'Cultural' }
            ] satisfies ClubRecord[];
          } else {
            throw new Error(`HTTP 404: Unknown endpoint "${url}"`);
          }

          setData(responsePayload as T);
          setLatencyMs(Math.round(performance.now() - startTime));
        } catch (err) {
          setError(err instanceof Error ? err.message : 'Unexpected network failure');
          setLatencyMs(null);
        } finally {
          setLoading(false);
        }
      }, 400);
    },
    [url]
  );

  useEffect(() => {
    executeFetch(false);
  }, [executeFetch]);

  return {
    data,
    loading,
    error,
    latencyMs,
    refetch: executeFetch
  };
}

// ----------------------------------------------------------------------------
// Step 2, 3 & 4: Widget 1 consuming `useFetch<BookRecord[]>('/api/books')`
// ----------------------------------------------------------------------------
const BooksWidget: React.FC = () => {
  const { data: books, loading, error, latencyMs, refetch } = useFetch<BookRecord[]>('/api/books');
  const [filterAvailableOnly, setFilterAvailableOnly] = useState<boolean>(false);

  const displayedBooks = (books ?? []).filter((b) => !filterAvailableOnly || b.available);

  return (
    <div
      style={{
        border: '1px solid #cbd5e1',
        borderRadius: '12px',
        overflow: 'hidden',
        backgroundColor: '#ffffff',
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      {/* Widget Header */}
      <div
        style={{
          backgroundColor: '#1e293b',
          color: '#ffffff',
          padding: '12px 14px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '8px'
        }}
      >
        <div>
          <div style={{ fontSize: '14px', fontWeight: 800 }}>📚 Widget 1: Library Catalog</div>
          <div style={{ fontSize: '11.5px', fontFamily: 'Consolas, monospace', color: '#38bdf8' }}>
            useFetch(&apos;/api/books&apos;) {latencyMs !== null && !loading ? `• ${latencyMs}ms` : ''}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '6px' }}>
          <button
            onClick={() => refetch(false)}
            disabled={loading}
            style={{
              padding: '6px 11px',
              borderRadius: '7px',
              border: 'none',
              backgroundColor: loading ? '#475569' : '#2563eb',
              color: '#ffffff',
              fontWeight: 700,
              fontSize: '12px',
              cursor: loading ? 'not-allowed' : 'pointer'
            }}
          >
            🔄 Refetch
          </button>
          <button
            onClick={() => refetch(true)}
            disabled={loading}
            style={{
              padding: '6px 10px',
              borderRadius: '7px',
              border: '1px solid #fca5a5',
              backgroundColor: '#7f1d1d',
              color: '#fecaca',
              fontWeight: 700,
              fontSize: '12px',
              cursor: loading ? 'not-allowed' : 'pointer'
            }}
          >
            💥 500
          </button>
        </div>
      </div>

      {/* Widget Body */}
      <div style={{ padding: '14px', flex: 1 }}>
        {loading ? (
          <div style={{ padding: '20px', textAlign: 'center', color: '#2563eb', fontWeight: 700, fontSize: '13.5px' }}>
            ⏳ Loading /api/books...
          </div>
        ) : error ? (
          <div style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: '8px', padding: '12px', color: '#991b1b' }}>
            <div style={{ fontWeight: 800, fontSize: '13.5px', marginBottom: '4px' }}>❌ Error</div>
            <div style={{ fontSize: '12.5px', marginBottom: '10px' }}>{error}</div>
            <button
              onClick={() => refetch(false)}
              style={{
                padding: '5px 12px',
                borderRadius: '6px',
                border: 'none',
                backgroundColor: '#dc2626',
                color: '#ffffff',
                fontWeight: 700,
                fontSize: '12px',
                cursor: 'pointer'
              }}
            >
              Retry Fetch
            </button>
          </div>
        ) : (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <span style={{ fontSize: '12px', fontWeight: 700, color: '#475569' }}>
                Showing {displayedBooks.length} books
              </span>
              <label style={{ fontSize: '12px', fontWeight: 700, color: '#334155', display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={filterAvailableOnly}
                  onChange={(e) => setFilterAvailableOnly(e.target.checked)}
                />
                Available only
              </label>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {displayedBooks.map((book) => (
                <div
                  key={book.id}
                  style={{
                    padding: '10px 12px',
                    borderRadius: '8px',
                    border: '1px solid #e2e8f0',
                    backgroundColor: '#f8fafc',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                >
                  <div>
                    <div style={{ fontSize: '13.5px', fontWeight: 800, color: '#0f172a' }}>{book.title}</div>
                    <div style={{ fontSize: '12px', color: '#64748b' }}>
                      {book.author} • Shelf <strong>{book.shelf}</strong>
                    </div>
                  </div>
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 800,
                      padding: '3px 8px',
                      borderRadius: '999px',
                      backgroundColor: book.available ? '#dcfce7' : '#fee2e2',
                      color: book.available ? '#166534' : '#991b1b',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    {book.available ? 'In Stock' : 'Issued'}
                  </span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------------
// Step 2, 3 & 4: Widget 2 consuming `useFetch<ClubRecord[]>('/api/clubs')`
// ----------------------------------------------------------------------------
const ClubsWidget: React.FC = () => {
  const { data: clubs, loading, error, latencyMs, refetch } = useFetch<ClubRecord[]>('/api/clubs');
  const [joinedIds, setJoinedIds] = useState<string[]>([]);

  const toggleJoin = (id: string) => {
    setJoinedIds((prev) => (prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]));
  };

  return (
    <div
      style={{
        border: '1px solid #cbd5e1',
        borderRadius: '12px',
        overflow: 'hidden',
        backgroundColor: '#ffffff',
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      {/* Widget Header */}
      <div
        style={{
          backgroundColor: '#1e1b4b',
          color: '#ffffff',
          padding: '12px 14px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '8px'
        }}
      >
        <div>
          <div style={{ fontSize: '14px', fontWeight: 800 }}>🏛️ Widget 2: Student Clubs</div>
          <div style={{ fontSize: '11.5px', fontFamily: 'Consolas, monospace', color: '#a5b4fc' }}>
            useFetch(&apos;/api/clubs&apos;) {latencyMs !== null && !loading ? `• ${latencyMs}ms` : ''}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '6px' }}>
          <button
            onClick={() => refetch(false)}
            disabled={loading}
            style={{
              padding: '6px 11px',
              borderRadius: '7px',
              border: 'none',
              backgroundColor: loading ? '#475569' : '#4f46e5',
              color: '#ffffff',
              fontWeight: 700,
              fontSize: '12px',
              cursor: loading ? 'not-allowed' : 'pointer'
            }}
          >
            🔄 Refetch
          </button>
          <button
            onClick={() => refetch(true)}
            disabled={loading}
            style={{
              padding: '6px 10px',
              borderRadius: '7px',
              border: '1px solid #fca5a5',
              backgroundColor: '#7f1d1d',
              color: '#fecaca',
              fontWeight: 700,
              fontSize: '12px',
              cursor: loading ? 'not-allowed' : 'pointer'
            }}
          >
            💥 500
          </button>
        </div>
      </div>

      {/* Widget Body */}
      <div style={{ padding: '14px', flex: 1 }}>
        {loading ? (
          <div style={{ padding: '20px', textAlign: 'center', color: '#4f46e5', fontWeight: 700, fontSize: '13.5px' }}>
            ⏳ Loading /api/clubs...
          </div>
        ) : error ? (
          <div style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: '8px', padding: '12px', color: '#991b1b' }}>
            <div style={{ fontWeight: 800, fontSize: '13.5px', marginBottom: '4px' }}>❌ Error</div>
            <div style={{ fontSize: '12.5px', marginBottom: '10px' }}>{error}</div>
            <button
              onClick={() => refetch(false)}
              style={{
                padding: '5px 12px',
                borderRadius: '6px',
                border: 'none',
                backgroundColor: '#dc2626',
                color: '#ffffff',
                fontWeight: 700,
                fontSize: '12px',
                cursor: 'pointer'
              }}
            >
              Retry Fetch
            </button>
          </div>
        ) : (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <span style={{ fontSize: '12px', fontWeight: 700, color: '#475569' }}>
                Active Campus Chapters ({(clubs ?? []).length})
              </span>
              <span style={{ fontSize: '11.5px', fontWeight: 800, color: '#4f46e5' }}>
                Joined: {joinedIds.length}
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {(clubs ?? []).map((club) => {
                const isJoined = joinedIds.includes(club.id);
                return (
                  <div
                    key={club.id}
                    style={{
                      padding: '10px 12px',
                      borderRadius: '8px',
                      border: isJoined ? '1px solid #818cf8' : '1px solid #e2e8f0',
                      backgroundColor: isJoined ? '#eef2ff' : '#f8fafc',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '8px'
                    }}
                  >
                    <div>
                      <div style={{ fontSize: '13.5px', fontWeight: 800, color: '#0f172a' }}>{club.name}</div>
                      <div style={{ fontSize: '12px', color: '#64748b' }}>
                        Lead: {club.lead} • {club.members + (isJoined ? 1 : 0)} members ({club.category})
                      </div>
                    </div>

                    <button
                      onClick={() => toggleJoin(club.id)}
                      style={{
                        padding: '5px 11px',
                        borderRadius: '7px',
                        border: 'none',
                        backgroundColor: isJoined ? '#16a34a' : '#0f172a',
                        color: '#ffffff',
                        fontWeight: 700,
                        fontSize: '11.5px',
                        cursor: 'pointer',
                        whiteSpace: 'nowrap'
                      }}
                    >
                      {isJoined ? '✅ Joined' : '+ Join'}
                    </button>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------------
// Main Workspace Wrapper
// ----------------------------------------------------------------------------
export const Mod06_StudentWorkspace: React.FC = () => {
  return (
    <div
      style={{
        border: '1px solid #cbd5e1',
        borderRadius: '14px',
        padding: '18px',
        backgroundColor: '#f8fafc',
        boxShadow: '0 10px 25px -5px rgba(15, 23, 42, 0.06)'
      }}
    >
      {/* Top Banner */}
      <div
        style={{
          backgroundColor: '#0f172a',
          color: '#ffffff',
          padding: '12px 16px',
          borderRadius: '10px',
          marginBottom: '16px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '8px'
        }}
      >
        <div>
          <div style={{ fontSize: '15px', fontWeight: 800 }}>
            🪝 Custom Hook Architecture: <code style={{ color: '#fde047' }}>useFetch&lt;T&gt;(url)</code>
          </div>
          <div style={{ fontSize: '12px', color: '#94a3b8', marginTop: '2px' }}>
            One shared hook powering two isolated widgets with independent loading, error, and refetch lifecycles.
          </div>
        </div>
        <span
          style={{
            fontSize: '11px',
            fontWeight: 800,
            backgroundColor: '#1e293b',
            color: '#38bdf8',
            border: '1px solid #334155',
            padding: '4px 10px',
            borderRadius: '999px'
          }}
        >
          2 Independent Hook Instances
        </span>
      </div>

      {/* Side-by-Side Widgets Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
        <BooksWidget />
        <ClubsWidget />
      </div>
    </div>
  );
};