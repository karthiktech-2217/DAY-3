import React, { useState } from 'react';

// ============================================================================
// DAY 3 • MODULE 03 STUDENT TASK — LIBRARY ADMIN FRAME
// File: src/labs/Mod03_StudentWorkspace.tsx
// ============================================================================

type AdminTab = 'index' | 'books' | 'members';

interface BookItem {
  id: string;
  title: string;
  author: string;
  category: 'Algorithms' | 'Systems' | 'Web Dev';
  available: boolean;
}

interface MemberItem {
  usn: string;
  name: string;
  booksBorrowed: number;
  fineDue: number;
}

// ----------------------------------------------------------------------------
// Step 1 & 2: Reusable <AdminLayout> Frame (Top Bar + Persistent Sidebar + <Outlet />)
// ----------------------------------------------------------------------------
const AdminLayout: React.FC<{
  activeTab: AdminTab;
  onSelect: (tab: AdminTab) => void;
  totalAvailableBooks: number;
  totalMembers: number;
  children: React.ReactNode; // Acts as React Router's <Outlet /> slot
}> = ({ activeTab, onSelect, totalAvailableBooks, totalMembers, children }) => {
  // Persistent state inside the outer shell to prove Sidebar never resets on route swap
  const [librarianNote, setLibrarianNote] = useState<string>('Audit Sem 3 returns before 5 PM');
  const [routeSwitches, setRouteSwitches] = useState<number>(0);

  const urlMap: Record<AdminTab, string> = {
    index: '/admin',
    books: '/admin/books',
    members: '/admin/members'
  };

  const handleTabChange = (tab: AdminTab) => {
    if (tab !== activeTab) {
      setRouteSwitches((prev) => prev + 1);
      onSelect(tab);
    }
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
      {/* Persistent Top Header & Simulated URL Address Bar */}
      <div
        style={{
          background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
          color: '#ffffff',
          padding: '12px 18px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
          borderBottom: '1px solid #334155'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span
            style={{
              backgroundColor: '#4f46e5',
              padding: '5px 9px',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: 800
            }}
          >
            📚 SJBIT Central Library
          </span>
          <span style={{ fontSize: '12px', color: '#94a3b8', fontWeight: 600 }}>
            &lt;AdminLayout /&gt; Shell
          </span>
        </div>

        {/* Live Address Bar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <div
            style={{
              fontFamily: 'Consolas, monospace',
              fontSize: '12.5px',
              color: '#38bdf8',
              backgroundColor: '#020617',
              border: '1px solid #334155',
              padding: '5px 12px',
              borderRadius: '8px'
            }}
          >
            library-erp.sjbit.edu<strong style={{ color: '#fde047' }}>{urlMap[activeTab]}</strong>
          </div>
          <span
            style={{
              fontSize: '11px',
              fontWeight: 700,
              backgroundColor: '#1e1b4b',
              color: '#a5b4fc',
              border: '1px solid #3730a3',
              padding: '4px 10px',
              borderRadius: '999px'
            }}
          >
            ⚡ Outlet Swaps: {routeSwitches}
          </span>
        </div>
      </div>

      {/* 2-Column Workspace Grid: Persistent Sidebar + Dynamic <Outlet /> */}
      <div style={{ display: 'grid', gridTemplateColumns: '235px 1fr', minHeight: '340px' }}>
        {/* Left Navigation Sidebar */}
        <div
          style={{
            backgroundColor: '#f8fafc',
            borderRight: '1px solid #e2e8f0',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '16px'
          }}
        >
          <div>
            <div
              style={{
                fontSize: '11px',
                fontWeight: 800,
                color: '#64748b',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                marginBottom: '8px'
              }}
            >
              Admin Navigation
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {(
                [
                  { id: 'index', label: '📊 Overview', badge: 'Live' },
                  { id: 'books', label: '📖 Books Catalog', badge: `${totalAvailableBooks}` },
                  { id: 'members', label: '🎓 Members', badge: `${totalMembers}` }
                ] as const
              ).map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleTabChange(item.id)}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      width: '100%',
                      padding: '9px 12px',
                      borderRadius: '9px',
                      border: isActive ? '1px solid #4338ca' : '1px solid #e2e8f0',
                      backgroundColor: isActive ? '#4f46e5' : '#ffffff',
                      color: isActive ? '#ffffff' : '#1e293b',
                      fontWeight: 700,
                      fontSize: '13px',
                      cursor: 'pointer',
                      boxShadow: isActive ? '0 4px 10px rgba(79, 70, 229, 0.25)' : 'none'
                    }}
                  >
                    <span>{item.label}</span>
                    <span
                      style={{
                        fontSize: '11px',
                        padding: '2px 7px',
                        borderRadius: '999px',
                        backgroundColor: isActive ? 'rgba(255,255,255,0.2)' : '#f1f5f9',
                        color: isActive ? '#ffffff' : '#475569'
                      }}
                    >
                      {item.badge}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Persistent Desk Memo inside Sidebar */}
          <div
            style={{
              backgroundColor: '#ffffff',
              border: '1px solid #e2e8f0',
              borderRadius: '10px',
              padding: '10px'
            }}
          >
            <div style={{ fontSize: '11px', fontWeight: 800, color: '#4f46e5', marginBottom: '4px' }}>
              📌 Persistent Desk Memo
            </div>
            <div style={{ fontSize: '11px', color: '#64748b', marginBottom: '6px' }}>
              Stays intact across child routes:
            </div>
            <textarea
              rows={2}
              value={librarianNote}
              onChange={(e) => setLibrarianNote(e.target.value)}
              style={{
                width: '100%',
                boxSizing: 'border-box',
                padding: '6px 8px',
                fontSize: '12px',
                borderRadius: '6px',
                border: '1px solid #cbd5e1',
                resize: 'none',
                fontFamily: 'inherit',
                color: '#0f172a'
              }}
            />
          </div>
        </div>

        {/* Right Panel: <Outlet /> Slot */}
        <div style={{ padding: '20px', backgroundColor: '#ffffff' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '14px',
              paddingBottom: '8px',
              borderBottom: '1px solid #f1f5f9'
            }}
          >
            <span style={{ fontSize: '11px', fontWeight: 800, color: '#059669', letterSpacing: '0.05em' }}>
              ● ACTIVE &lt;OUTLET /&gt; VIEWPORT
            </span>
            <span style={{ fontSize: '11.5px', color: '#64748b' }}>
              Sidebar state preserved without re-mounting
            </span>
          </div>

          {children}
        </div>
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------------
// Step 3 & 4: Main Student Workspace Managing Route State & Child Screens
// ----------------------------------------------------------------------------
export const Mod03_StudentWorkspace: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AdminTab>('index');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const [books, setBooks] = useState<BookItem[]>([
    { id: 'BK-101', title: 'Introduction to Algorithms (CLRS)', author: 'Thomas H. Cormen', category: 'Algorithms', available: true },
    { id: 'BK-102', title: 'Operating System Concepts', author: 'Abraham Silberschatz', category: 'Systems', available: false },
    { id: 'BK-103', title: 'Clean TypeScript & React Architecture', author: 'Dan Abramov', category: 'Web Dev', available: true },
    { id: 'BK-104', title: 'Computer Networks', author: 'Andrew S. Tanenbaum', category: 'Systems', available: true }
  ]);

  const [members, setMembers] = useState<MemberItem[]>([
    { usn: '1SJ24CS001', name: 'Aarav Sharma', booksBorrowed: 2, fineDue: 0 },
    { usn: '1SJ24IS014', name: 'Diya Nair', booksBorrowed: 3, fineDue: 45 },
    { usn: '1SJ24CS029', name: 'Rohan Kulkarni', booksBorrowed: 1, fineDue: 15 }
  ]);

  // Interactive handlers inside child views
  const toggleBookAvailability = (id: string) => {
    setBooks((prev) =>
      prev.map((book) => (book.id === id ? { ...book, available: !book.available } : book))
    );
  };

  const clearMemberFine = (usn: string) => {
    setMembers((prev) =>
      prev.map((m) => (m.usn === usn ? { ...m, fineDue: 0 } : m))
    );
  };

  const availableCount = books.filter((b) => b.available).length;
  const totalFines = members.reduce((sum, m) => sum + m.fineDue, 0);

  const filteredBooks = books.filter(
    (b) =>
      b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.author.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AdminLayout
      activeTab={activeTab}
      onSelect={setActiveTab}
      totalAvailableBooks={availableCount}
      totalMembers={members.length}
    >
      {/* Child Route 1: /admin (Overview Index) */}
      {activeTab === 'index' && (
        <div>
          <h3 style={{ margin: '0 0 6px 0', color: '#0f172a', fontSize: '18px' }}>
            📊 Library Operations Overview
          </h3>
          <p style={{ margin: '0 0 16px 0', fontSize: '13.5px', color: '#475569' }}>
            Edit the <strong>Persistent Desk Memo</strong> on the left and switch between Overview, Books, and Members—only this right-hand viewport swaps!
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '12px', marginBottom: '16px' }}>
            <div style={{ backgroundColor: '#eef2ff', border: '1px solid #c7d2fe', borderRadius: '10px', padding: '14px' }}>
              <div style={{ fontSize: '12px', fontWeight: 700, color: '#4338ca' }}>Available Books</div>
              <div style={{ fontSize: '24px', fontWeight: 800, color: '#1e1b4b', marginTop: '4px' }}>
                {availableCount} / {books.length}
              </div>
            </div>

            <div style={{ backgroundColor: '#ecfdf5', border: '1px solid #a7f3d0', borderRadius: '10px', padding: '14px' }}>
              <div style={{ fontSize: '12px', fontWeight: 700, color: '#047857' }}>Active Students</div>
              <div style={{ fontSize: '24px', fontWeight: 800, color: '#064e3b', marginTop: '4px' }}>
                {members.length}
              </div>
            </div>

            <div style={{ backgroundColor: '#fffbeb', border: '1px solid #fde68a', borderRadius: '10px', padding: '14px' }}>
              <div style={{ fontSize: '12px', fontWeight: 700, color: '#b45309' }}>Pending Fines</div>
              <div style={{ fontSize: '24px', fontWeight: 800, color: '#78350f', marginTop: '4px' }}>
                ₹{totalFines}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              onClick={() => setActiveTab('books')}
              style={{
                padding: '8px 14px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: '#4f46e5',
                color: '#ffffff',
                fontWeight: 700,
                fontSize: '13px',
                cursor: 'pointer'
              }}
            >
              Manage Books →
            </button>
            <button
              onClick={() => setActiveTab('members')}
              style={{
                padding: '8px 14px',
                borderRadius: '8px',
                border: '1px solid #cbd5e1',
                backgroundColor: '#ffffff',
                color: '#1e293b',
                fontWeight: 700,
                fontSize: '13px',
                cursor: 'pointer'
              }}
            >
              View Members →
            </button>
          </div>
        </div>
      )}

      {/* Child Route 2: /admin/books */}
      {activeTab === 'books' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '14px' }}>
            <h3 style={{ margin: 0, color: '#0f172a', fontSize: '17px' }}>📖 Books Inventory &amp; Issue Desk</h3>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search title or author..."
              style={{
                padding: '6px 12px',
                borderRadius: '8px',
                border: '1px solid #cbd5e1',
                fontSize: '13px',
                minWidth: '210px'
              }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {filteredBooks.map((book) => (
              <div
                key={book.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '10px',
                  padding: '12px 14px',
                  borderRadius: '10px',
                  border: '1px solid #e2e8f0',
                  backgroundColor: '#f8fafc'
                }}
              >
                <div>
                  <div style={{ fontSize: '11px', fontWeight: 800, color: '#4f46e5' }}>
                    {book.id} • {book.category}
                  </div>
                  <div style={{ fontSize: '14.5px', fontWeight: 800, color: '#0f172a' }}>{book.title}</div>
                  <div style={{ fontSize: '12.5px', color: '#475569' }}>by {book.author}</div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span
                    style={{
                      fontSize: '11.5px',
                      fontWeight: 800,
                      padding: '4px 10px',
                      borderRadius: '999px',
                      backgroundColor: book.available ? '#dcfce7' : '#fee2e2',
                      color: book.available ? '#166534' : '#991b1b'
                    }}
                  >
                    {book.available ? '● Available' : '● Checked Out'}
                  </span>
                  <button
                    onClick={() => toggleBookAvailability(book.id)}
                    style={{
                      padding: '6px 12px',
                      borderRadius: '7px',
                      border: 'none',
                      backgroundColor: book.available ? '#0f172a' : '#059669',
                      color: '#ffffff',
                      fontWeight: 700,
                      fontSize: '12px',
                      cursor: 'pointer'
                    }}
                  >
                    {book.available ? 'Issue Book' : 'Mark Returned'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Child Route 3: /admin/members */}
      {activeTab === 'members' && (
        <div>
          <h3 style={{ margin: '0 0 12px 0', color: '#0f172a', fontSize: '17px' }}>
            🎓 Registered Student Members
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {members.map((member) => (
              <div
                key={member.usn}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '10px',
                  padding: '12px 14px',
                  borderRadius: '10px',
                  border: '1px solid #e2e8f0',
                  backgroundColor: '#f8fafc'
                }}
              >
                <div>
                  <div style={{ fontSize: '11.5px', fontWeight: 800, color: '#2563eb' }}>{member.usn}</div>
                  <div style={{ fontSize: '14.5px', fontWeight: 800, color: '#0f172a' }}>{member.name}</div>
                  <div style={{ fontSize: '12.5px', color: '#475569' }}>
                    Books Issued: <strong>{member.booksBorrowed}</strong>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span
                    style={{
                      fontSize: '12px',
                      fontWeight: 800,
                      padding: '4px 10px',
                      borderRadius: '999px',
                      backgroundColor: member.fineDue === 0 ? '#dcfce7' : '#fef3c7',
                      color: member.fineDue === 0 ? '#166534' : '#92400e'
                    }}
                  >
                    {member.fineDue === 0 ? 'No Dues ✅' : `Fine: ₹${member.fineDue}`}
                  </span>
                  {member.fineDue > 0 && (
                    <button
                      onClick={() => clearMemberFine(member.usn)}
                      style={{
                        padding: '6px 12px',
                        borderRadius: '7px',
                        border: 'none',
                        backgroundColor: '#4f46e5',
                        color: '#ffffff',
                        fontWeight: 700,
                        fontSize: '12px',
                        cursor: 'pointer'
                      }}
                    >
                      Collect Fine
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </AdminLayout>
  );
};