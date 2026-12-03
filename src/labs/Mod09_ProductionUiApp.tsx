// 1. Import useState (modal open/closed) and useEffect (Escape key listener)
import React, { useState, useEffect } from 'react';

// 2. Allowed color variants for our reusable <Badge />
type BadgeVariant = 'success' | 'warning' | 'danger';

// 3. Dictionary mapping each variant to its background & text colors (no messy if/else!)
const BADGE_STYLES: Record<BadgeVariant, { bg: string; text: string }> = {
  success: { bg: '#dcfce7', text: '#15803d' },
  warning: { bg: '#fef3c7', text: '#92400e' },
  danger: { bg: '#fee2e2', text: '#b91c1c' }
};

// 4. Reusable <Badge /> component
const Badge: React.FC<{ variant: BadgeVariant; children: React.ReactNode }> = ({ variant, children }) => {
  const s = BADGE_STYLES[variant]; // Look up colors from dictionary
  return (
    <span style={{ backgroundColor: s.bg, color: s.text, padding: '3px 10px', borderRadius: '999px', fontSize: '11.5px', fontWeight: 800 }}>
      {children}
    </span>
  );
};

// 5. Reusable <Modal /> component (closes on Close button, Backdrop click, or Escape key)
const Modal: React.FC<{ isOpen: boolean; title: string; onClose: () => void; children: React.ReactNode }> = ({
  isOpen,
  title,
  onClose,
  children
}) => {
  // 6. Listen for the Escape key ONLY while the modal is open
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose(); // Close modal on Escape
    };
    window.addEventListener('keydown', onKey);
    // 7. Cleanup listener when modal closes so no memory leak happens!
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  // 8. If modal is closed, render nothing
  if (!isOpen) return null;

  return (
    // 9. Dark backdrop overlay: clicking outside closes the modal
    <div
      onClick={onClose}
      style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(15, 23, 42, 0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 999 }}
    >
      {/* 10. Inner white box: e.stopPropagation() prevents clicks INSIDE from closing the modal! */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{ backgroundColor: '#ffffff', borderRadius: '14px', padding: '22px', width: '90%', maxWidth: '420px', boxShadow: '0 20px 50px rgba(0,0,0,0.3)' }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <h4 style={{ margin: 0, fontSize: '17px', fontWeight: 800 }}>{title}</h4>
          <button onClick={onClose} style={{ border: 'none', backgroundColor: '#f1f5f9', borderRadius: '6px', padding: '4px 10px', fontWeight: 800, cursor: 'pointer' }}>
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};

// 11. Shape of one Campus Issue
interface Issue {
  id: number;
  title: string;
  variant: BadgeVariant;
  statusLabel: string;
  desc: string;
}

// 12. Sample issues list
const ISSUES: Issue[] = [
  { id: 1, title: 'Projector Bulb Fixed in Lab 2', variant: 'success', statusLabel: 'SOLVED', desc: 'Replaced bulb and tested HDMI cable.' },
  { id: 2, title: 'Wi-Fi Slow in Library', variant: 'warning', statusLabel: 'IN PROGRESS', desc: 'Network team is upgrading router.' },
  { id: 3, title: 'AC Leaking in Seminar Hall', variant: 'danger', statusLabel: 'URGENT', desc: 'Needs immediate maintenance before 2 PM.' }
];

export const Mod09_ProductionUiApp: React.FC = () => {
  // 13. null = modal closed; Issue object = modal open showing that issue
  const [selected, setSelected] = useState<Issue | null>(null);

  return (
    <div>
      {/* 14. Responsive grid of Issue Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
        {ISSUES.map((issue) => (
          <div key={issue.id} style={{ border: '1px solid #cbd5e1', borderRadius: '12px', padding: '16px', backgroundColor: '#f8fafc', display: 'flex', flexDirection: 'column', gap: '10px', justifyContent: 'space-between' }}>
            <div>
              {/* 15. Reusable <Badge /> */}
              <Badge variant={issue.variant}>{issue.statusLabel}</Badge>
              <h4 style={{ margin: '8px 0 4px 0', fontSize: '15px' }}>{issue.title}</h4>
              <p style={{ margin: 0, fontSize: '13px', color: '#475569' }}>{issue.desc}</p>
            </div>
            <button
              onClick={() => setSelected(issue)} // Open modal with this issue
              style={{ padding: '7px 12px', borderRadius: '8px', border: 'none', backgroundColor: '#2563eb', color: '#ffffff', fontWeight: 700, cursor: 'pointer' }}
            >
              Open Modal Details →
            </button>
          </div>
        ))}
      </div>

      {/* 16. Reusable <Modal /> */}
      <Modal isOpen={selected !== null} title={selected?.title || ''} onClose={() => setSelected(null)}>
        {selected && (
          <div>
            <Badge variant={selected.variant}>{selected.statusLabel}</Badge>
            <p style={{ margin: '12px 0 16px 0', fontSize: '14px', color: '#334155' }}>{selected.desc}</p>
            <div style={{ fontSize: '12px', color: '#64748b', marginBottom: '12px' }}>
              Tip: Try closing by pressing <strong>Escape</strong>, clicking outside the box, or clicking Close!
            </div>
            <button
              onClick={() => setSelected(null)}
              style={{ width: '100%', padding: '9px', borderRadius: '8px', border: 'none', backgroundColor: '#0f172a', color: '#fff', fontWeight: 700, cursor: 'pointer' }}
            >
              Close Modal
            </button>
          </div>
        )}
      </Modal>
    </div>
  );
};
