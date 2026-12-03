// 1. Import React and useState
import React, { useState } from 'react';

// 2. Allowed child tabs inside the Dashboard Frame
type DashboardChild = 'index' | 'attendance' | 'fees' | 'settings';

// 3. Outer Layout Frame Component (Header + Sidebar stay fixed; {children} swaps!)
const DashboardLayout: React.FC<{
  activeTab: DashboardChild; // Which sidebar tab is currently selected
  onSelect: (tab: DashboardChild) => void; // Callback to tell parent when a tab is clicked
  children: React.ReactNode; // Acts just like React Router's <Outlet /> slot!
}> = ({ activeTab, onSelect, children }) => {
  // 4. Local state inside the Sidebar (proves Sidebar never resets when inner pages change!)
  const [sidebarNote, setSidebarNote] = useState<string>('Stay focused!');

  // 5. Map each tab name to a readable URL string
  const urlMap: Record<DashboardChild, string> = {
    index: '/dashboard',
    attendance: '/dashboard/attendance',
    fees: '/dashboard/fees',
    settings: '/dashboard/settings'
  };

  return (
    <div style={{ border: '2px solid #0f172a', borderRadius: '12px', overflow: 'hidden', backgroundColor: '#ffffff' }}>
      {/* 6. Shared Top Bar (stays visible on all child pages) */}
      <div
        style={{
          backgroundColor: '#0f172a',
          color: '#ffffff',
          padding: '10px 16px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '8px'
        }}
      >
        <div style={{ fontWeight: 800, fontSize: '14px' }}>
          🖼️ Outer Frame (&lt;DashboardLayout /&gt;) — Always Visible!
        </div>
        <div style={{ fontFamily: 'Consolas, monospace', fontSize: '12.5px', color: '#38bdf8', backgroundColor: '#1e293b', padding: '4px 10px', borderRadius: '6px' }}>
          portal.app<strong style={{ color: '#fde047' }}>{urlMap[activeTab]}</strong>
        </div>
      </div>

      {/* 7. 2-Column Grid: Left Sidebar (210px) + Right <Outlet /> Slot (1fr) */}
      <div style={{ display: 'grid', gridTemplateColumns: '210px 1fr', minHeight: '220px' }}>
        {/* 8. Persistent Left Sidebar */}
        <div style={{ backgroundColor: '#f8fafc', borderRight: '1px solid #cbd5e1', padding: '14px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <div style={{ fontSize: '11px', fontWeight: 800, color: '#64748b', textTransform: 'uppercase', marginBottom: '4px' }}>
            Sidebar Menu
          </div>
          {(
            [
              { id: 'index', label: '🏠 Overview (Index)' },
              { id: 'attendance', label: '📅 Attendance' },
              { id: 'fees', label: '💳 Fee Status' },
              { id: 'settings', label: '⚙️ Settings' }
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              onClick={() => onSelect(item.id)} // Notify parent to swap inner page
              style={{
                textAlign: 'left',
                padding: '8px 10px',
                borderRadius: '8px',
                border: activeTab === item.id ? '2px solid #2563eb' : '1px solid #e2e8f0',
                backgroundColor: activeTab === item.id ? '#2563eb' : '#ffffff',
                color: activeTab === item.id ? '#ffffff' : '#334155',
                fontWeight: 700,
                fontSize: '13px',
                cursor: 'pointer'
              }}
            >
              {item.label}
            </button>
          ))}

          {/* 9. Sticky Note input inside Sidebar to prove it doesn't reset */}
          <div style={{ marginTop: '10px', paddingTop: '10px', borderTop: '1px dashed #cbd5e1' }}>
            <div style={{ fontSize: '11px', fontWeight: 700, color: '#475569', marginBottom: '4px' }}>
              Sidebar Sticky Note:
            </div>
            <input
              type="text"
              value={sidebarNote}
              onChange={(e) => setSidebarNote(e.target.value)}
              style={{ width: '100%', boxSizing: 'border-box', padding: '5px 8px', fontSize: '12px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
            />
          </div>
        </div>

        {/* 10. Right Panel: Renders whichever child component was passed inside <DashboardLayout> */}
        <div style={{ padding: '18px', backgroundColor: '#ffffff' }}>
          <div style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase', marginBottom: '8px' }}>
            📸 Inside &lt;Outlet /&gt; Slot (Only This Area Swaps!)
          </div>
          {children}
        </div>
      </div>
    </div>
  );
};

// 11. Main Component that wraps the active child page inside <DashboardLayout>
export const Mod03_NestedLayoutApp: React.FC = () => {
  // 12. Starts on 'index' (the default child page)
  const [activeTab, setActiveTab] = useState<DashboardChild>('index');

  return (
    <DashboardLayout activeTab={activeTab} onSelect={setActiveTab}>
      {/* 13. Each screen below is injected into {children} / <Outlet /> */}
      {activeTab === 'index' && (
        <div style={{ backgroundColor: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '10px', padding: '16px' }}>
          <h4 style={{ margin: '0 0 6px 0' }}>🏠 Default Index Page (/dashboard)</h4>
          <p style={{ margin: 0, fontSize: '13.5px', color: '#334155' }}>
            Try typing something in the <strong>Sidebar Sticky Note</strong> on the left, then switch tabs—the Sidebar stays untouched while only this box changes!
          </p>
        </div>
      )}

      {activeTab === 'attendance' && (
        <div style={{ backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '10px', padding: '16px' }}>
          <h4 style={{ margin: '0 0 6px 0' }}>📅 Attendance Summary (/dashboard/attendance)</h4>
          <p style={{ margin: 0, fontSize: '13.5px', color: '#14532d' }}>
            React &amp; TypeScript Lab: <strong>94% Present</strong> (32 / 34 classes).
          </p>
        </div>
      )}

      {activeTab === 'fees' && (
        <div style={{ backgroundColor: '#faf5ff', border: '1px solid #e9d5ff', borderRadius: '10px', padding: '16px' }}>
          <h4 style={{ margin: '0 0 6px 0' }}>💳 Fee Status (/dashboard/fees)</h4>
          <p style={{ margin: 0, fontSize: '13.5px', color: '#4c1d95' }}>
            Semester 3 Tuition: <strong>Paid ✅</strong>
          </p>
        </div>
      )}

      {activeTab === 'settings' && (
        <div style={{ backgroundColor: '#fff7ed', border: '1px solid #fed7aa', borderRadius: '10px', padding: '16px' }}>
          <h4 style={{ margin: '0 0 6px 0' }}>⚙️ Account Settings (/dashboard/settings)</h4>
          <p style={{ margin: 0, fontSize: '13.5px', color: '#9a3412' }}>
            Notifications: Enabled • Theme: Light Mode
          </p>
        </div>
      )}
    </DashboardLayout>
  );
};
