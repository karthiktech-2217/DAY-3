import React, { useState } from 'react';

// ============================================================================
// DAY 3 • MODULE 05 STUDENT TASK — SCHOLARSHIP NOTICE VIEWER
// File: src/labs/Mod05_StudentWorkspace.tsx
// ============================================================================

type ViewStatus = 'loading' | 'empty' | 'error' | 'success';

interface Scholarship {
  id: string;
  title: string;
  provider: string;
  amount: string;
  deadline: string;
  category: 'Merit' | 'Need-Based' | 'Research';
  eligibility: string;
}

const SCHOLARSHIPS: Scholarship[] = [
  {
    id: 'SCH-01',
    title: 'Karnataka State Post-Matric Merit Scholarship (SSP)',
    provider: 'Dept. of Technical Education, Govt. of Karnataka',
    amount: '₹25,000 / Year',
    deadline: 'Dec 20, 2026',
    category: 'Merit',
    eligibility: 'Minimum 8.0 CGPA in previous semester'
  },
  {
    id: 'SCH-02',
    title: 'AICTE Pragati & Saksham Engineering Grant',
    provider: 'All India Council for Technical Education',
    amount: '₹50,000 / Year',
    deadline: 'Dec 28, 2026',
    category: 'Need-Based',
    eligibility: 'Full-time B.E. students with verified income certificate'
  },
  {
    id: 'SCH-03',
    title: 'SJBIT Innovation & Open-Source Fellowship',
    provider: 'SJBIT R&D Cell • Bengaluru',
    amount: '₹15,000 Stipend',
    deadline: 'Jan 10, 2027',
    category: 'Research',
    eligibility: 'Active GitHub portfolio & faculty project endorsement'
  }
];

export const Mod05_StudentWorkspace: React.FC = () => {
  // Step 1: Single mutually exclusive UI status state
  const [status, setStatus] = useState<ViewStatus>('success');
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Merit' | 'Need-Based' | 'Research'>('All');
  const [appliedIds, setAppliedIds] = useState<string[]>([]);

  // Retry handler: transitions 'error' -> 'loading' -> 'success'
  const handleRetry = () => {
    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
    }, 650);
  };

  const toggleApply = (id: string) => {
    setAppliedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredScholarships = SCHOLARSHIPS.filter(
    (s) => selectedCategory === 'All' || s.category === selectedCategory
  );

  const stateButtons: { key: ViewStatus; label: string; activeBg: string }[] = [
    { key: 'loading', label: '⏳ Loading', activeBg: '#2563eb' },
    { key: 'empty', label: '📭 Empty', activeBg: '#475569' },
    { key: 'error', label: '💥 Error', activeBg: '#dc2626' },
    { key: 'success', label: '✅ Success', activeBg: '#16a34a' }
  ];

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
      {/* Top Header & State Machine Switcher */}
      <div
        style={{
          background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
          color: '#ffffff',
          padding: '14px 18px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px'
        }}
      >
        <div>
          <div style={{ fontSize: '15px', fontWeight: 800 }}>
            🎓 SJBIT Scholarship &amp; Grant Portal
          </div>
          <div style={{ fontSize: '12px', color: '#94a3b8', marginTop: '2px' }}>
            Exclusive State Machine: <code style={{ color: '#fde047' }}>status = &quot;{status}&quot;</code>
          </div>
        </div>

        {/* Step 2: 4 State Simulator Buttons */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {stateButtons.map((btn) => {
            const isActive = status === btn.key;
            return (
              <button
                key={btn.key}
                onClick={() => setStatus(btn.key)}
                style={{
                  padding: '7px 13px',
                  borderRadius: '8px',
                  border: isActive ? '2px solid #ffffff' : '1px solid #334155',
                  backgroundColor: isActive ? btn.activeBg : '#1e293b',
                  color: '#ffffff',
                  fontWeight: 700,
                  fontSize: '12.5px',
                  cursor: 'pointer'
                }}
              >
                {btn.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 3 & 4: Mutually Exclusive UI Viewport (Only ONE state renders at a time) */}
      <div style={{ padding: '20px' }}>
        {/* STATE 1: LOADING (Skeleton Placeholders) */}
        {status === 'loading' && (
          <div>
            <div style={{ fontSize: '12.5px', fontWeight: 700, color: '#2563eb', marginBottom: '12px' }}>
              ⏳ Fetching latest scholarship circulars from university portal...
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[1, 2, 3].map((skeleton) => (
                <div
                  key={skeleton}
                  style={{
                    backgroundColor: '#f1f5f9',
                    border: '1px solid #e2e8f0',
                    borderRadius: '10px',
                    padding: '16px'
                  }}
                >
                  <div style={{ width: '30%', height: '12px', backgroundColor: '#cbd5e1', borderRadius: '6px', marginBottom: '10px' }} />
                  <div style={{ width: '70%', height: '16px', backgroundColor: '#cbd5e1', borderRadius: '6px', marginBottom: '8px' }} />
                  <div style={{ width: '50%', height: '12px', backgroundColor: '#e2e8f0', borderRadius: '6px' }} />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STATE 2: EMPTY */}
        {status === 'empty' && (
          <div
            style={{
              backgroundColor: '#f8fafc',
              border: '2px dashed #cbd5e1',
              borderRadius: '12px',
              padding: '32px 20px',
              textAlign: 'center'
            }}
          >
            <div style={{ fontSize: '34px', marginBottom: '8px' }}>📭</div>
            <h3 style={{ margin: '0 0 6px 0', color: '#0f172a', fontSize: '17px', fontWeight: 800 }}>
              No Scholarships Available Right Now
            </h3>
            <p style={{ margin: '0 0 14px 0', fontSize: '13.5px', color: '#64748b' }}>
              All current semester grant windows have closed. Check back soon or reload active circulars.
            </p>
            <button
              onClick={handleRetry}
              style={{
                padding: '8px 16px',
                borderRadius: '8px',
                border: '1px solid #cbd5e1',
                backgroundColor: '#ffffff',
                color: '#0f172a',
                fontWeight: 700,
                fontSize: '13px',
                cursor: 'pointer'
              }}
            >
              🔄 Check Again
            </button>
          </div>
        )}

        {/* STATE 3: ERROR (With Retry -> Loading -> Success Transition) */}
        {status === 'error' && (
          <div
            style={{
              backgroundColor: '#fef2f2',
              border: '1px solid #fecaca',
              borderRadius: '12px',
              padding: '24px',
              textAlign: 'center'
            }}
          >
            <div style={{ fontSize: '32px', marginBottom: '6px' }}>🚨</div>
            <h3 style={{ margin: '0 0 6px 0', color: '#991b1b', fontSize: '17px', fontWeight: 800 }}>
              Failed to Load Scholarship Notices (HTTP 503)
            </h3>
            <p style={{ margin: '0 0 16px 0', fontSize: '13.5px', color: '#7f1d1d' }}>
              The financial aid server timed out while verifying student eligibility records.
            </p>
            <button
              onClick={handleRetry}
              style={{
                padding: '9px 18px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: '#dc2626',
                color: '#ffffff',
                fontWeight: 700,
                fontSize: '13.5px',
                cursor: 'pointer',
                boxShadow: '0 4px 10px rgba(220, 38, 38, 0.25)'
              }}
            >
              🔄 Retry Connection
            </button>
          </div>
        )}

        {/* STATE 4: SUCCESS (Scholarship Cards + Category Filter + Apply Tracker) */}
        {status === 'success' && (
          <div>
            {/* Filter & Application Counter Bar */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '10px',
                marginBottom: '14px'
              }}
            >
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {(['All', 'Merit', 'Need-Based', 'Research'] as const).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    style={{
                      padding: '5px 12px',
                      borderRadius: '999px',
                      border: selectedCategory === cat ? '1px solid #2563eb' : '1px solid #cbd5e1',
                      backgroundColor: selectedCategory === cat ? '#2563eb' : '#f8fafc',
                      color: selectedCategory === cat ? '#ffffff' : '#334155',
                      fontSize: '12px',
                      fontWeight: 700,
                      cursor: 'pointer'
                    }}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <span
                style={{
                  fontSize: '12px',
                  fontWeight: 800,
                  color: '#166534',
                  backgroundColor: '#dcfce7',
                  padding: '4px 10px',
                  borderRadius: '999px'
                }}
              >
                Applied: {appliedIds.length} / {SCHOLARSHIPS.length}
              </span>
            </div>

            {/* Scholarship Cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {filteredScholarships.map((item) => {
                const isApplied = appliedIds.includes(item.id);
                return (
                  <div
                    key={item.id}
                    style={{
                      border: isApplied ? '1.5px solid #16a34a' : '1px solid #cbd5e1',
                      borderRadius: '11px',
                      padding: '15px 16px',
                      backgroundColor: isApplied ? '#f0fdf4' : '#f8fafc',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: '12px'
                    }}
                  >
                    <div style={{ flex: 1, minWidth: '220px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                        <span
                          style={{
                            fontSize: '11px',
                            fontWeight: 800,
                            padding: '2px 8px',
                            borderRadius: '6px',
                            backgroundColor: '#dbeafe',
                            color: '#1e40af'
                          }}
                        >
                          {item.category}
                        </span>
                        <span style={{ fontSize: '11.5px', fontWeight: 700, color: '#64748b' }}>
                          Deadline: {item.deadline}
                        </span>
                      </div>
                      <div style={{ fontSize: '15px', fontWeight: 800, color: '#0f172a' }}>{item.title}</div>
                      <div style={{ fontSize: '12.5px', color: '#475569', marginTop: '2px' }}>
                        {item.provider} • <em>{item.eligibility}</em>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '11px', color: '#64748b', fontWeight: 700 }}>Grant Value</div>
                        <div style={{ fontSize: '15px', fontWeight: 800, color: '#16a34a' }}>{item.amount}</div>
                      </div>

                      <button
                        onClick={() => toggleApply(item.id)}
                        style={{
                          padding: '8px 14px',
                          borderRadius: '8px',
                          border: 'none',
                          backgroundColor: isApplied ? '#16a34a' : '#0f172a',
                          color: '#ffffff',
                          fontWeight: 700,
                          fontSize: '12.5px',
                          cursor: 'pointer'
                        }}
                      >
                        {isApplied ? '✅ Applied' : 'Apply Now →'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};