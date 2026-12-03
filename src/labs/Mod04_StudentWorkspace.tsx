import React, { useState, useEffect } from 'react';

// ============================================================================
// DAY 3 • MODULE 04 STUDENT TASK — COLLEGE BUS STATUS FETCHER
// File: src/labs/Mod04_StudentWorkspace.tsx
// ============================================================================

interface BusRoute {
  id: number;
  busCode: string;
  route: string;
  eta: string;
  status: 'On Time' | 'Delayed' | 'Arrived';
}

// Simulated REST API endpoint for SJBIT Campus Fleet
const fakeFetchBusesApi = (
  shouldFail: boolean
): Promise<{ ok: boolean; status: number; json: () => Promise<BusRoute[]> }> =>
  new Promise((resolve) => {
    setTimeout(() => {
      if (shouldFail) {
        resolve({ ok: false, status: 500, json: async () => [] });
      } else {
        resolve({
          ok: true,
          status: 200,
          json: async () => [
            { id: 1, busCode: 'SJBIT-01', route: 'Kengeri Metro → Campus Gate 1', eta: '4 mins', status: 'On Time' },
            { id: 2, busCode: 'SJBIT-04', route: 'Vijayanagar → Mysore Rd → Campus', eta: '12 mins', status: 'Delayed' },
            { id: 3, busCode: 'SJBIT-09', route: 'Banashankari → Rajarajeshwari Nagar', eta: 'At Bay 2', status: 'Arrived' }
          ]
        });
      }
    }, 500);
  });

export const Mod04_StudentWorkspace: React.FC = () => {
  // Step 1: Core states for buses, loading, and error
  const [buses, setBuses] = useState<BusRoute[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  // Enhanced telemetry & interactive states
  const [logs, setLogs] = useState<string[]>([]);
  const [lastSynced, setLastSynced] = useState<string>('Never');
  const [statusFilter, setStatusFilter] = useState<'All' | 'On Time' | 'Delayed' | 'Arrived'>('All');
  const [newRouteName, setNewRouteName] = useState<string>('');

  // Step 2: Async fetchBuses function with try / catch / finally
  const fetchBuses = async (shouldFail = false) => {
    setLoading(true);
    setError('');
    setLogs([
      `[GET] /api/v1/transport/buses (simulateError=${shouldFail})`,
      `⏳ Awaiting 500ms telemetry response from transport server...`
    ]);

    try {
      const response = await fakeFetchBusesApi(shouldFail);
      setLogs((prev) => [
        ...prev,
        `📡 Server responded: HTTP ${response.status} (ok=${response.ok})`
      ]);

      if (!response.ok) {
        throw new Error('Server offline! HTTP 500 Transport Gateway Timeout');
      }

      const data = await response.json();
      setBuses(data);
      setLastSynced(new Date().toLocaleTimeString());
      setLogs((prev) => [
        ...prev,
        `✅ Parsed ${data.length} active bus routes into React state.`
      ]);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown network failure';
      setError(message);
      setLogs((prev) => [...prev, `❌ Caught in catch(): ${message}`]);
    } finally {
      setLoading(false);
      setLogs((prev) => [...prev, `🏁 finally() executed -> setLoading(false)`]);
    }
  };

  // Step 3: Fetch bus routes once on initial component mount
  useEffect(() => {
    fetchBuses(false);
  }, []);

  // Bonus: Simulated POST request to dispatch an extra shuttle
  const handleAddShuttle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRouteName.trim()) return;

    setLoading(true);
    setLogs([`[POST] /api/v1/transport/buses -> Dispatching "${newRouteName.trim()}"...`]);
    await new Promise((resolve) => setTimeout(resolve, 400));

    const newBus: BusRoute = {
      id: Date.now(),
      busCode: `SJBIT-${Math.floor(10 + Math.random() * 89)}`,
      route: newRouteName.trim(),
      eta: 'Departing Soon',
      status: 'On Time'
    };

    setBuses((prev) => [newBus, ...prev]);
    setNewRouteName('');
    setLastSynced(new Date().toLocaleTimeString());
    setLoading(false);
    setLogs((prev) => [...prev, `✅ HTTP 201 Created — Shuttle ${newBus.busCode} added to live tracker.`]);
  };

  const filteredBuses = buses.filter(
    (bus) => statusFilter === 'All' || bus.status === statusFilter
  );

  const getBadgeStyle = (status: BusRoute['status']) => {
    if (status === 'On Time') return { bg: '#dcfce7', color: '#166534' };
    if (status === 'Delayed') return { bg: '#fef3c7', color: '#92400e' };
    return { bg: '#dbeafe', color: '#1e40af' };
  };

  return (
    <div
      style={{
        border: '1px solid #cbd5e1',
        borderRadius: '14px',
        overflow: 'hidden',
        backgroundColor: '#ffffff',
        boxShadow: '0 10px 25px -5px rgba(15, 23, 42, 0.08)'
      }}
    >
      {/* Top Fleet Header Bar */}
      <div
        style={{
          background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
          color: '#ffffff',
          padding: '12px 18px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '10px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span
            style={{
              backgroundColor: '#2563eb',
              padding: '5px 10px',
              borderRadius: '8px',
              fontSize: '13.5px',
              fontWeight: 800
            }}
          >
            🚌 SJBIT Live Fleet Telemetry
          </span>
          <span style={{ fontSize: '12px', color: '#94a3b8' }}>
            Last Synced: <strong style={{ color: '#e2e8f0' }}>{lastSynced}</strong>
          </span>
        </div>

        {/* Step 4: Refresh & Simulate 500 Error Buttons */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button
            onClick={() => fetchBuses(false)}
            disabled={loading}
            style={{
              padding: '7px 14px',
              borderRadius: '8px',
              border: 'none',
              backgroundColor: loading ? '#475569' : '#2563eb',
              color: '#ffffff',
              fontWeight: 700,
              fontSize: '12.5px',
              cursor: loading ? 'not-allowed' : 'pointer'
            }}
          >
            🔄 Refresh Buses
          </button>

          <button
            onClick={() => fetchBuses(true)}
            disabled={loading}
            style={{
              padding: '7px 14px',
              borderRadius: '8px',
              border: '1px solid #fca5a5',
              backgroundColor: '#7f1d1d',
              color: '#fecaca',
              fontWeight: 700,
              fontSize: '12.5px',
              cursor: loading ? 'not-allowed' : 'pointer'
            }}
          >
            💥 Test Error (500)
          </button>
        </div>
      </div>

      {/* Controls & POST Dispatch Bar */}
      <div
        style={{
          backgroundColor: '#f8fafc',
          borderBottom: '1px solid #e2e8f0',
          padding: '12px 18px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px'
        }}
      >
        {/* Status Filter Pills */}
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {(['All', 'On Time', 'Delayed', 'Arrived'] as const).map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              style={{
                padding: '5px 11px',
                borderRadius: '999px',
                border: statusFilter === status ? '1px solid #2563eb' : '1px solid #cbd5e1',
                backgroundColor: statusFilter === status ? '#2563eb' : '#ffffff',
                color: statusFilter === status ? '#ffffff' : '#334155',
                fontSize: '12px',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              {status}
            </button>
          ))}
        </div>

        {/* POST New Shuttle Route Form */}
        <form onSubmit={handleAddShuttle} style={{ display: 'flex', gap: '8px', flex: 1, minWidth: '240px', maxWidth: '400px' }}>
          <input
            type="text"
            value={newRouteName}
            onChange={(e) => setNewRouteName(e.target.value)}
            placeholder="Dispatch extra route (e.g., Electronic City)..."
            style={{
              flex: 1,
              padding: '6px 10px',
              borderRadius: '8px',
              border: '1px solid #cbd5e1',
              fontSize: '12.5px'
            }}
          />
          <button
            type="submit"
            disabled={loading}
            style={{
              padding: '6px 12px',
              borderRadius: '8px',
              border: 'none',
              backgroundColor: '#16a34a',
              color: '#ffffff',
              fontWeight: 700,
              fontSize: '12px',
              cursor: loading ? 'not-allowed' : 'pointer'
            }}
          >
            ➕ Dispatch
          </button>
        </form>
      </div>

      {/* Main Split View: Live Bus Feed (Left) + Async Lifecycle Console (Right) */}
      <div style={{ padding: '18px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
        {/* Left Panel: Live Route Status Board */}
        <div style={{ backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '14px' }}>
          <div style={{ fontSize: '11.5px', fontWeight: 800, color: '#475569', letterSpacing: '0.05em', marginBottom: '10px' }}>
            ACTIVE CAMPUS BUS ROUTES ({filteredBuses.length})
          </div>

          {loading ? (
            <div
              style={{
                padding: '24px',
                textAlign: 'center',
                backgroundColor: '#eff6ff',
                border: '1px solid #bfdbfe',
                borderRadius: '8px',
                color: '#1d4ed8',
                fontWeight: 700,
                fontSize: '13.5px'
              }}
            >
              ⏳ Fetching live GPS bus telemetry...
            </div>
          ) : error ? (
            <div
              style={{
                padding: '16px',
                backgroundColor: '#fef2f2',
                border: '1px solid #fecaca',
                borderRadius: '8px',
                color: '#991b1b'
              }}
            >
              <div style={{ fontWeight: 800, fontSize: '14px', marginBottom: '4px' }}>❌ API Connection Failed</div>
              <div style={{ fontSize: '13px', marginBottom: '10px' }}>{error}</div>
              <button
                onClick={() => fetchBuses(false)}
                style={{
                  padding: '6px 12px',
                  borderRadius: '6px',
                  border: 'none',
                  backgroundColor: '#dc2626',
                  color: '#ffffff',
                  fontWeight: 700,
                  fontSize: '12px',
                  cursor: 'pointer'
                }}
              >
                Retry Connection
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {filteredBuses.map((bus) => {
                const badge = getBadgeStyle(bus.status);
                return (
                  <div
                    key={bus.id}
                    style={{
                      backgroundColor: '#ffffff',
                      border: '1px solid #cbd5e1',
                      borderRadius: '9px',
                      padding: '10px 12px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '10px'
                    }}
                  >
                    <div>
                      <div style={{ fontSize: '11px', fontWeight: 800, color: '#2563eb' }}>
                        {bus.busCode} • ETA: {bus.eta}
                      </div>
                      <div style={{ fontSize: '13.5px', fontWeight: 700, color: '#0f172a', marginTop: '2px' }}>
                        {bus.route}
                      </div>
                    </div>

                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: 800,
                        padding: '4px 10px',
                        borderRadius: '999px',
                        backgroundColor: badge.bg,
                        color: badge.color,
                        whiteSpace: 'nowrap'
                      }}
                    >
                      {bus.status}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Panel: try / catch / finally Execution Trace */}
        <div
          style={{
            backgroundColor: '#0f172a',
            color: '#e2e8f0',
            borderRadius: '10px',
            padding: '14px',
            fontFamily: 'Consolas, monospace',
            fontSize: '12px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}
        >
          <div>
            <div style={{ color: '#38bdf8', fontWeight: 800, marginBottom: '8px', letterSpacing: '0.04em' }}>
              ASYNC TRY / CATCH / FINALLY TRACE
            </div>
            {logs.map((entry, index) => (
              <div
                key={index}
                style={{
                  marginBottom: '6px',
                  paddingBottom: '6px',
                  borderBottom: '1px dashed #1e293b',
                  lineHeight: 1.4
                }}
              >
                {entry}
              </div>
            ))}
          </div>

          <div style={{ fontSize: '11px', color: '#64748b', marginTop: '8px' }}>
            State: loading={String(loading)} | error={error ? `"${error}"` : '""'}
          </div>
        </div>
      </div>
    </div>
  );
};