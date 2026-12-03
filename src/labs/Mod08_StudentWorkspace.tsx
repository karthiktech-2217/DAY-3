import React, { useState } from 'react';

// ============================================================================
// DAY 3 • MODULE 08 STUDENT TASK — RESPONSIVE COURSE GALLERY
// File: src/labs/Mod08_StudentWorkspace.tsx
// ============================================================================

type DeviceViewport = 'phone' | 'tablet' | 'laptop';

interface CourseItem {
  id: string;
  code: string;
  title: string;
  instructor: string;
  credits: number;
  category: 'Core' | 'Web & Cloud' | 'AI & Systems';
  accentColor: string;
  desktopNote: string;
}

const COURSES: CourseItem[] = [
  {
    id: 'CRS-01',
    code: '25CS301',
    title: 'Modern React & TypeScript Architecture',
    instructor: 'Dr. Naveen M.',
    credits: 4,
    category: 'Web & Cloud',
    accentColor: '#2563eb',
    desktopNote: 'Includes Vite HMR + REST API Lab'
  },
  {
    id: 'CRS-02',
    code: '25CS302',
    title: 'Data Structures & Algorithm Design',
    instructor: 'Prof. Anitha K.',
    credits: 4,
    category: 'Core',
    accentColor: '#059669',
    desktopNote: 'Weekly LeetCode & Complexity Sprint'
  },
  {
    id: 'CRS-03',
    code: '25CS303',
    title: 'Operating Systems & Distributed Memory',
    instructor: 'Dr. Rajeshwari S.',
    credits: 3,
    category: 'AI & Systems',
    accentColor: '#7c3aed',
    desktopNote: 'Linux Kernel & Concurrency Simulator'
  },
  {
    id: 'CRS-04',
    code: '25CS304',
    title: 'Cloud Native Microservices & DevOps',
    instructor: 'Prof. Vikram R.',
    credits: 3,
    category: 'Web & Cloud',
    accentColor: '#d97706',
    desktopNote: 'Docker, CI/CD & GitHub Actions'
  }
];

export const Mod08_StudentWorkspace: React.FC = () => {
  // Step 1: Viewport device state ('phone' | 'tablet' | 'laptop')
  const [device, setDevice] = useState<DeviceViewport>('phone');
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Core' | 'Web & Cloud' | 'AI & Systems'>('All');
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(['CRS-01']);

  // Step 3: Responsive layout configuration per device
  const viewportConfig: Record<
    DeviceViewport,
    { label: string; icon: string; cols: string; maxWidth: string; resolution: string; breakpointTag: string }
  > = {
    phone: {
      label: 'Phone',
      icon: '📱',
      cols: '1fr',
      maxWidth: '340px',
      resolution: '340px • 1 Col',
      breakpointTag: 'base (< 640px)'
    },
    tablet: {
      label: 'Tablet',
      icon: '📲',
      cols: 'repeat(2, minmax(0, 1fr))',
      maxWidth: '620px',
      resolution: '620px • 2 Cols',
      breakpointTag: 'md: (≥ 768px)'
    },
    laptop: {
      label: 'Laptop',
      icon: '💻',
      cols: 'repeat(3, minmax(0, 1fr))',
      maxWidth: '100%',
      resolution: '100% • 3 Cols',
      breakpointTag: 'lg: (≥ 1024px)'
    }
  };

  const currentConfig = viewportConfig[device];

  const toggleBookmark = (id: string) => {
    setBookmarkedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredCourses = COURSES.filter(
    (c) => selectedCategory === 'All' || c.category === selectedCategory
  );

  return (
    <div
      style={{
        border: '1px solid #cbd5e1',
        borderRadius: '14px',
        overflow: 'hidden',
        backgroundColor: '#f8fafc',
        boxShadow: '0 10px 25px -5px rgba(15, 23, 42, 0.08)'
      }}
    >
      {/* Top Control Header */}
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
            📐 Responsive Breakpoint Preview Studio
          </div>
          <div style={{ fontSize: '12px', color: '#94a3b8', marginTop: '2px' }}>
            Active Breakpoint: <code style={{ color: '#fde047' }}>{currentConfig.breakpointTag}</code> ({currentConfig.resolution})
          </div>
        </div>

        {/* Step 2: 3 Device Viewport Switcher Buttons */}
        <div
          style={{
            display: 'flex',
            gap: '6px',
            backgroundColor: '#020617',
            padding: '5px',
            borderRadius: '10px',
            border: '1px solid #334155'
          }}
        >
          {(['phone', 'tablet', 'laptop'] as const).map((mode) => {
            const isActive = device === mode;
            const cfg = viewportConfig[mode];
            return (
              <button
                key={mode}
                onClick={() => setDevice(mode)}
                style={{
                  padding: '7px 14px',
                  borderRadius: '7px',
                  border: 'none',
                  backgroundColor: isActive ? '#2563eb' : 'transparent',
                  color: isActive ? '#ffffff' : '#94a3b8',
                  fontWeight: 700,
                  fontSize: '12.5px',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease'
                }}
              >
                {cfg.icon} {cfg.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Category Filter & Breakpoint Status Sub-bar */}
      <div
        style={{
          backgroundColor: '#ffffff',
          borderBottom: '1px solid #e2e8f0',
          padding: '10px 18px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '10px'
        }}
      >
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {(['All', 'Core', 'Web & Cloud', 'AI & Systems'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                padding: '4px 11px',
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

        <div style={{ fontSize: '12px', fontWeight: 700, color: '#475569' }}>
          Desktop Badges:{' '}
          <span style={{ color: device !== 'phone' ? '#16a34a' : '#dc2626' }}>
            {device !== 'phone' ? 'VISIBLE (md:inline)' : 'HIDDEN ON PHONE (hidden)'}
          </span>
        </div>
      </div>

      {/* Simulated Device Frame Wrapper */}
      <div style={{ padding: '20px', display: 'flex', justifyContent: 'center' }}>
        <div
          style={{
            width: '100%',
            maxWidth: currentConfig.maxWidth,
            backgroundColor: '#ffffff',
            border: device === 'laptop' ? '1px solid #cbd5e1' : '3px solid #1e293b',
            borderRadius: device === 'laptop' ? '12px' : '22px',
            padding: '16px',
            boxShadow: '0 12px 30px -8px rgba(15, 23, 42, 0.14)',
            transition: 'max-width 0.25s ease'
          }}
        >
          {/* Simulated Device Bezel Header */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '14px',
              paddingBottom: '10px',
              borderBottom: '1px solid #f1f5f9'
            }}
          >
            <span style={{ fontSize: '13px', fontWeight: 800, color: '#0f172a' }}>
              {currentConfig.icon} SJBIT Course Catalog ({currentConfig.label})
            </span>

            {/* Step 4: Extra "Desktop Info" badge shown ONLY when device !== 'phone' */}
            {device !== 'phone' && (
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 800,
                  backgroundColor: '#dbeafe',
                  color: '#1d4ed8',
                  border: '1px solid #93c5fd',
                  padding: '3px 10px',
                  borderRadius: '999px'
                }}
              >
                🖥️ Desktop Info: Full Syllabus &amp; Lab Schedule Unlocked
              </span>
            )}
          </div>

          {/* Step 3: Responsive 4-Card CSS Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: currentConfig.cols,
              gap: '12px'
            }}
          >
            {filteredCourses.map((course) => {
              const isSaved = bookmarkedIds.includes(course.id);
              return (
                <div
                  key={course.id}
                  style={{
                    border: '1px solid #e2e8f0',
                    borderTop: `4px solid ${course.accentColor}`,
                    borderRadius: '10px',
                    padding: '14px',
                    backgroundColor: '#f8fafc',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '10px'
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '6px',
                        marginBottom: '6px'
                      }}
                    >
                      <span
                        style={{
                          fontSize: '11px',
                          fontWeight: 800,
                          color: course.accentColor
                        }}
                      >
                        {course.code} • {course.credits} Credits
                      </span>

                      {/* Step 4: Per-card Desktop Info badge when device !== 'phone' */}
                      {device !== 'phone' && (
                        <span
                          style={{
                            fontSize: '10.5px',
                            fontWeight: 700,
                            backgroundColor: '#e0e7ff',
                            color: '#3730a3',
                            padding: '2px 7px',
                            borderRadius: '6px'
                          }}
                        >
                          Desktop Info
                        </span>
                      )}
                    </div>

                    <div style={{ fontSize: '14.5px', fontWeight: 800, color: '#0f172a', lineHeight: 1.3 }}>
                      {course.title}
                    </div>

                    <div style={{ fontSize: '12px', color: '#475569', marginTop: '4px' }}>
                      Faculty: <strong>{course.instructor}</strong>
                    </div>

                    {device !== 'phone' && (
                      <div
                        style={{
                          marginTop: '8px',
                          padding: '6px 8px',
                          borderRadius: '6px',
                          backgroundColor: '#ffffff',
                          border: '1px dashed #cbd5e1',
                          fontSize: '11.5px',
                          color: '#334155'
                        }}
                      >
                        ℹ️ {course.desktopNote}
                      </div>
                    )}
                  </div>

                  <button
                    onClick={() => toggleBookmark(course.id)}
                    style={{
                      width: '100%',
                      padding: '7px 10px',
                      borderRadius: '7px',
                      border: 'none',
                      backgroundColor: isSaved ? '#16a34a' : '#0f172a',
                      color: '#ffffff',
                      fontWeight: 700,
                      fontSize: '12px',
                      cursor: 'pointer'
                    }}
                  >
                    {isSaved ? '✅ Enrolled in Track' : '+ Add to Semester'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};