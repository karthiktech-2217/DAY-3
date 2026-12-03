// 1. Import React and useState
import React, { useState } from 'react';

// 2. Define the 4 possible UI states (only ONE can be active at a time!)
type UiStatus = 'loading' | 'empty' | 'error' | 'success';

// 3. Sample internship cards for the 'success' state
const INTERNSHIPS = [
  { id: 1, company: 'Infosys Springboard', role: 'Frontend Intern', stipend: '₹15,000/mo' },
  { id: 2, company: 'TCS Ignite', role: 'React UI Trainee', stipend: '₹18,000/mo' },
  { id: 3, company: 'Zoho Corp', role: 'Web App Developer', stipend: '₹22,000/mo' }
];

export const Mod05_TriStateApp: React.FC = () => {
  // 4. Single status state prevents overlapping spinners and error boxes
  const [status, setStatus] = useState<UiStatus>('success');

  // 5. Helper that shows 'loading' for 800ms and then switches to 'success'
  const triggerLoadingThenSuccess = () => {
    setStatus('loading');
    setTimeout(() => setStatus('success'), 800);
  };

  return (
    <div style={{ border: '1px solid #cbd5e1', borderRadius: '12px', padding: '16px', backgroundColor: '#ffffff' }}>
      {/* 6. Buttons to test each of the 4 UI states */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
        <button
          onClick={() => setStatus('loading')}
          style={{ padding: '7px 14px', borderRadius: '8px', border: '1px solid #cbd5e1', backgroundColor: status === 'loading' ? '#2563eb' : '#f8fafc', color: status === 'loading' ? '#fff' : '#334155', fontWeight: 700, cursor: 'pointer' }}
        >
          ⏳ 1. Loading Skeleton
        </button>
        <button
          onClick={() => setStatus('empty')}
          style={{ padding: '7px 14px', borderRadius: '8px', border: '1px solid #cbd5e1', backgroundColor: status === 'empty' ? '#7c3aed' : '#f8fafc', color: status === 'empty' ? '#fff' : '#334155', fontWeight: 700, cursor: 'pointer' }}
        >
          📭 2. Empty List
        </button>
        <button
          onClick={() => setStatus('error')}
          style={{ padding: '7px 14px', borderRadius: '8px', border: '1px solid #fca5a5', backgroundColor: status === 'error' ? '#dc2626' : '#fef2f2', color: status === 'error' ? '#fff' : '#b91c1c', fontWeight: 700, cursor: 'pointer' }}
        >
          ❌ 3. Error + Retry
        </button>
        <button
          onClick={triggerLoadingThenSuccess}
          style={{ padding: '7px 14px', borderRadius: '8px', border: '1px solid #86efac', backgroundColor: status === 'success' ? '#16a34a' : '#f0fdf4', color: status === 'success' ? '#fff' : '#15803d', fontWeight: 700, cursor: 'pointer' }}
        >
          ✅ 4. Load Success Data
        </button>
      </div>

      {/* 7. STATE 1: LOADING SKELETON (grey placeholder boxes while waiting) */}
      {status === 'loading' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
          {[1, 2, 3].map((box) => (
            <div key={box} style={{ border: '1px solid #e2e8f0', borderRadius: '10px', padding: '14px', backgroundColor: '#f8fafc' }}>
              <div style={{ height: '14px', width: '60%', backgroundColor: '#cbd5e1', borderRadius: '4px', marginBottom: '10px' }} />
              <div style={{ height: '12px', width: '85%', backgroundColor: '#e2e8f0', borderRadius: '4px', marginBottom: '8px' }} />
              <div style={{ height: '12px', width: '40%', backgroundColor: '#e2e8f0', borderRadius: '4px' }} />
            </div>
          ))}
        </div>
      )}

      {/* 8. STATE 2: EMPTY STATE (friendly message when 0 items exist) */}
      {status === 'empty' && (
        <div style={{ textAlign: 'center', padding: '26px', backgroundColor: '#f8fafc', border: '1px dashed #cbd5e1', borderRadius: '10px' }}>
          <div style={{ fontSize: '28px', marginBottom: '6px' }}>📭</div>
          <h4 style={{ margin: '0 0 6px 0' }}>No Internships Posted Today</h4>
          <p style={{ margin: '0 0 12px 0', fontSize: '13.5px', color: '#475569' }}>
            Check back later or reload the list.
          </p>
          <button
            onClick={triggerLoadingThenSuccess}
            style={{ padding: '7px 14px', borderRadius: '8px', border: 'none', backgroundColor: '#2563eb', color: '#fff', fontWeight: 700, cursor: 'pointer' }}
          >
            🔄 Check Again
          </button>
        </div>
      )}

      {/* 9. STATE 3: ERROR + RETRY (gives user a button to recover!) */}
      {status === 'error' && (
        <div style={{ textAlign: 'center', padding: '26px', backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: '10px' }}>
          <div style={{ fontSize: '28px', marginBottom: '6px' }}>⚠️</div>
          <h4 style={{ margin: '0 0 6px 0', color: '#991b1b' }}>Could Not Reach Server</h4>
          <p style={{ margin: '0 0 12px 0', fontSize: '13.5px', color: '#7f1d1d' }}>
            Please check your internet connection and click Retry.
          </p>
          <button
            onClick={triggerLoadingThenSuccess}
            style={{ padding: '8px 16px', borderRadius: '8px', border: 'none', backgroundColor: '#dc2626', color: '#fff', fontWeight: 700, cursor: 'pointer' }}
          >
            🔄 Retry Now
          </button>
        </div>
      )}

      {/* 10. STATE 4: SUCCESS (shows the real internship cards) */}
      {status === 'success' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
          {INTERNSHIPS.map((job) => (
            <div key={job.id} style={{ border: '1px solid #bbf7d0', borderRadius: '10px', padding: '14px', backgroundColor: '#f0fdf4' }}>
              <div style={{ fontSize: '11px', fontWeight: 800, color: '#15803d' }}>OPEN</div>
              <div style={{ fontSize: '15px', fontWeight: 800, margin: '4px 0' }}>{job.company}</div>
              <div style={{ fontSize: '13px', color: '#334155' }}>{job.role}</div>
              <div style={{ fontSize: '13px', fontWeight: 700, color: '#16a34a', marginTop: '6px' }}>{job.stipend}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
