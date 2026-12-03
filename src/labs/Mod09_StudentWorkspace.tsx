import React, { useState, useEffect, useRef } from 'react';

// ============================================================================
// DAY 3 • MODULE 09 STUDENT TASK — 3D LIBRARY BOOK BORROW & MODAL ENGINE
// File: src/labs/Mod09_StudentWorkspace.tsx
// ============================================================================

// ----------------------------------------------------------------------------
// 1. Type Definitions & Contracts
// ----------------------------------------------------------------------------
type BadgeVariant = 'available' | 'borrowed';

interface BookRecord {
  id: string;
  isbn: string;
  title: string;
  subtitle: string;
  author: string;
  publisher: string;
  edition: string;
  pages: number;
  category: 'Algorithms' | 'Systems' | 'Web Architecture' | 'AI & Cloud';
  shelfLocation: string;
  rating: number;
  status: BadgeVariant;
  borrowerName?: string;
  borrowerUsn?: string;
  dueDate?: string;
  coverGradient: string;
  spineColor: string;
  accentHex: string;
  synopsis: string;
  topics: string[];
}

interface CirculationLog {
  id: string;
  timestamp: string;
  action: 'BORROWED' | 'RETURNED' | 'INSPECTED';
  bookTitle: string;
  actor: string;
}

// ----------------------------------------------------------------------------
// 2. Step 1: Reusable <Badge variant="available" | "borrowed" /> Component
//    Uses a clean Style Dictionary with 3D specular highlight & depth shadow
// ----------------------------------------------------------------------------
const BADGE_STYLE_DICTIONARY: Record<
  BadgeVariant,
  {
    label: string;
    icon: string;
    background: string;
    borderColor: string;
    textColor: string;
    dotColor: string;
    glowShadow: string;
  }
> = {
  available: {
    label: 'Available',
    icon: '●',
    background: 'linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%)',
    borderColor: '#4ade80',
    textColor: '#14532d',
    dotColor: '#16a34a',
    glowShadow: '0 4px 12px rgba(22, 163, 74, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.8)'
  },
  borrowed: {
    label: 'Borrowed',
    icon: '◐',
    background: 'linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)',
    borderColor: '#f87171',
    textColor: '#7f1d1d',
    dotColor: '#dc2626',
    glowShadow: '0 4px 12px rgba(220, 38, 38, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.8)'
  }
};

export const Badge: React.FC<{ variant: BadgeVariant; size?: 'sm' | 'md' }> = ({
  variant,
  size = 'md'
}) => {
  const token = BADGE_STYLE_DICTIONARY[variant];
  const isSmall = size === 'sm';

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        padding: isSmall ? '3px 9px' : '5px 12px',
        borderRadius: '999px',
        background: token.background,
        border: `1px solid ${token.borderColor}`,
        color: token.textColor,
        fontSize: isSmall ? '11px' : '12px',
        fontWeight: 800,
        letterSpacing: '0.03em',
        textTransform: 'uppercase',
        boxShadow: token.glowShadow,
        transform: 'translateZ(18px)',
        userSelect: 'none',
        whiteSpace: 'nowrap'
      }}
    >
      <span
        style={{
          width: isSmall ? '6px' : '7px',
          height: isSmall ? '6px' : '7px',
          borderRadius: '50%',
          backgroundColor: token.dotColor,
          boxShadow: `0 0 6px ${token.dotColor}`
        }}
      />
      {token.label}
    </span>
  );
};

// ----------------------------------------------------------------------------
// 3. Step 3: Reusable 3D Glassmorphic <Modal isOpen={...} onClose={...}>
//    - Closes when clicking the dark backdrop (with e.stopPropagation() on box)
//    - Closes when clicking the "Close" button
//    - Closes when pressing the Escape key via window.addEventListener('keydown')
// ----------------------------------------------------------------------------
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  accentColor?: string;
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  subtitle,
  accentColor = '#3b82f6',
  children
}) => {
  const [entered, setEntered] = useState<boolean>(false);

  // Trigger 3D spring entrance animation & bind Escape key listener
  useEffect(() => {
    if (!isOpen) {
      setEntered(false);
      return;
    }

    const frameId = requestAnimationFrame(() => setEntered(true));

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-heading"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        backgroundColor: entered ? 'rgba(2, 6, 23, 0.78)' : 'rgba(2, 6, 23, 0)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        perspective: '1400px',
        transition: 'background-color 0.25s ease'
      }}
    >
      {/* Inner White 3D Card — e.stopPropagation() prevents backdrop close on inside click */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '640px',
          maxHeight: '90vh',
          overflowY: 'auto',
          backgroundColor: '#ffffff',
          borderRadius: '20px',
          border: '1px solid rgba(255, 255, 255, 0.4)',
          boxShadow:
            '0 30px 60px -12px rgba(2, 6, 23, 0.65), 0 18px 36px -18px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.9)',
          transform: entered
            ? 'translateY(0px) rotateX(0deg) scale(1)'
            : 'translateY(28px) rotateX(14deg) scale(0.94)',
          opacity: entered ? 1 : 0,
          transformStyle: 'preserve-3d',
          transition: 'transform 0.32s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.25s ease'
        }}
      >
        {/* Top 3D Modal Header Banner */}
        <div
          style={{
            background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
            color: '#ffffff',
            padding: '18px 22px',
            borderBottom: `3px solid ${accentColor}`,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '14px'
          }}
        >
          <div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '11px',
                fontWeight: 800,
                color: '#38bdf8',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                marginBottom: '4px'
              }}
            >
              <span>📘 SJBIT Circulation Desk</span>
              <span>•</span>
              <span>Press ESC or Backdrop to Dismiss</span>
            </div>
            <h3
              id="modal-heading"
              style={{ margin: 0, fontSize: '19px', fontWeight: 800, lineHeight: 1.25 }}
            >
              {title}
            </h3>
            {subtitle && (
              <p style={{ margin: '4px 0 0 0', fontSize: '12.5px', color: '#94a3b8' }}>
                {subtitle}
              </p>
            )}
          </div>

          <button
            onClick={onClose}
            aria-label="Close modal"
            style={{
              padding: '7px 13px',
              borderRadius: '10px',
              border: '1px solid #334155',
              backgroundColor: '#1e293b',
              color: '#f8fafc',
              fontSize: '12.5px',
              fontWeight: 800,
              cursor: 'pointer',
              boxShadow: '0 4px 10px rgba(0, 0, 0, 0.25)',
              flexShrink: 0
            }}
          >
            ✕ Close
          </button>
        </div>

        {/* Modal Body Content */}
        <div style={{ padding: '22px' }}>{children}</div>
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------------
// 4. Interactive 3D Tilt Book Card Component with Mouse-Tracking Perspective
// ----------------------------------------------------------------------------
interface Book3DCardProps {
  book: BookRecord;
  is3DEnabled: boolean;
  onOpenDetails: (book: BookRecord) => void;
  onQuickToggleStatus: (bookId: string) => void;
}

const Book3DCard: React.FC<Book3DCardProps> = ({
  book,
  is3DEnabled,
  onOpenDetails,
  onQuickToggleStatus
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState<{ rotateX: number; rotateY: number; glareX: number; glareY: number }>({
    rotateX: 0,
    rotateY: 0,
    glareX: 50,
    glareY: 50
  });
  const [isHovered, setIsHovered] = useState<boolean>(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!is3DEnabled || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;

    const rotateY = (relX - 0.5) * 16; // -8deg to +8deg
    const rotateX = (0.5 - relY) * 16; // -8deg to +8deg

    setTilt({
      rotateX,
      rotateY,
      glareX: Math.round(relX * 100),
      glareY: Math.round(relY * 100)
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
  };

  return (
    <div
      style={{
        perspective: '1100px',
        height: '100%'
      }}
    >
      <div
        ref={cardRef}
        onMouseEnter={() => setIsHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          position: 'relative',
          height: '100%',
          borderRadius: '16px',
          backgroundColor: '#ffffff',
          border: isHovered ? `1.5px solid ${book.accentHex}` : '1px solid #cbd5e1',
          padding: '18px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '14px',
          transformStyle: 'preserve-3d',
          transform: is3DEnabled
            ? `rotateX(${tilt.rotateX.toFixed(2)}deg) rotateY(${tilt.rotateY.toFixed(2)}deg) translateZ(${isHovered ? '10px' : '0px'})`
            : 'none',
          boxShadow: isHovered
            ? `0 22px 38px -12px rgba(15, 23, 42, 0.22), 0 8px 16px -6px ${book.accentHex}33`
            : '0 8px 20px -6px rgba(15, 23, 42, 0.08)',
          transition: isHovered
            ? 'transform 0.08s ease-out, box-shadow 0.2s ease, border-color 0.2s ease'
            : 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease',
          overflow: 'hidden'
        }}
      >
        {/* Dynamic Specular Glare Overlay */}
        {is3DEnabled && isHovered && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              pointerEvents: 'none',
              background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255, 255, 255, 0.35), transparent 65%)`,
              zIndex: 2
            }}
          />
        )}

        {/* Top Row: ID + Reusable <Badge /> */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '8px',
            transform: is3DEnabled ? 'translateZ(20px)' : 'none'
          }}
        >
          <span
            style={{
              fontSize: '11px',
              fontWeight: 800,
              fontFamily: 'Consolas, monospace',
              color: '#475569',
              backgroundColor: '#f1f5f9',
              padding: '4px 9px',
              borderRadius: '7px',
              border: '1px solid #e2e8f0'
            }}
          >
            {book.id} • {book.shelfLocation}
          </span>

          <Badge variant={book.status} />
        </div>

        {/* 3D Isometric Hardcover Book Sculpture + Metadata */}
        <div
          style={{
            display: 'flex',
            gap: '14px',
            alignItems: 'center',
            transform: is3DEnabled ? 'translateZ(26px)' : 'none'
          }}
        >
          {/* 3D Book Object */}
          <div
            style={{
              width: '68px',
              height: '92px',
              borderRadius: '4px 10px 10px 4px',
              background: book.coverGradient,
              borderLeft: `6px solid ${book.spineColor}`,
              boxShadow: isHovered
                ? '-6px 10px 18px rgba(15, 23, 42, 0.35), inset -2px 0 4px rgba(255,255,255,0.25)'
                : '-4px 6px 12px rgba(15, 23, 42, 0.22)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              padding: '8px 7px',
              color: '#ffffff',
              flexShrink: 0,
              transform: is3DEnabled
                ? isHovered
                  ? 'rotateY(-22deg) rotateX(6deg) scale(1.05)'
                  : 'rotateY(-14deg)'
                : 'none',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease'
            }}
          >
            <span style={{ fontSize: '8.5px', fontWeight: 800, opacity: 0.85, letterSpacing: '0.05em' }}>
              SJBIT PRESS
            </span>
            <span style={{ fontSize: '10px', fontWeight: 800, lineHeight: 1.15 }}>
              {book.category}
            </span>
            <span style={{ fontSize: '8px', opacity: 0.8 }}>★ {book.rating}</span>
          </div>

          {/* Book Title & Author */}
          <div style={{ flex: 1, minWidth: 0 }}>
            <div
              style={{
                fontSize: '11px',
                fontWeight: 800,
                color: book.accentHex,
                textTransform: 'uppercase',
                letterSpacing: '0.04em',
                marginBottom: '2px'
              }}
            >
              {book.category}
            </div>
            <h4
              style={{
                margin: '0 0 4px 0',
                fontSize: '15px',
                fontWeight: 800,
                color: '#0f172a',
                lineHeight: 1.3
              }}
            >
              {book.title}
            </h4>
            <div style={{ fontSize: '12.5px', color: '#475569', fontWeight: 600 }}>
              by {book.author}
            </div>
            <div style={{ fontSize: '11.5px', color: '#64748b', marginTop: '3px' }}>
              {book.edition} • {book.pages} pages
            </div>
          </div>
        </div>

        {/* Borrower Pill if currently checked out */}
        {book.status === 'borrowed' && book.borrowerName ? (
          <div
            style={{
              backgroundColor: '#fef2f2',
              border: '1px dashed #fca5a5',
              borderRadius: '9px',
              padding: '8px 10px',
              fontSize: '11.5px',
              color: '#991b1b',
              transform: is3DEnabled ? 'translateZ(14px)' : 'none'
            }}
          >
            <strong>Checked out to:</strong> {book.borrowerName} ({book.borrowerUsn}) • Due{' '}
            <strong>{book.dueDate}</strong>
          </div>
        ) : (
          <div
            style={{
              backgroundColor: '#f0fdf4',
              border: '1px dashed #86efac',
              borderRadius: '9px',
              padding: '8px 10px',
              fontSize: '11.5px',
              color: '#166534',
              transform: is3DEnabled ? 'translateZ(14px)' : 'none'
            }}
          >
            <strong>Ready for Issue:</strong> Instant 14-day student borrowing available
          </div>
        )}

        {/* Step 2: Action Buttons ("Borrow Details" opens the Modal) */}
        <div
          style={{
            display: 'flex',
            gap: '8px',
            marginTop: 'auto',
            transform: is3DEnabled ? 'translateZ(24px)' : 'none'
          }}
        >
          <button
            onClick={() => onOpenDetails(book)}
            style={{
              flex: 1,
              padding: '9px 14px',
              borderRadius: '10px',
              border: 'none',
              background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
              color: '#ffffff',
              fontWeight: 700,
              fontSize: '12.5px',
              cursor: 'pointer',
              boxShadow: '0 6px 14px rgba(15, 23, 42, 0.22)'
            }}
          >
            📖 Borrow Details
          </button>

          <button
            onClick={() => onQuickToggleStatus(book.id)}
            title="Quick toggle status"
            style={{
              padding: '9px 12px',
              borderRadius: '10px',
              border: '1px solid #cbd5e1',
              backgroundColor: '#f8fafc',
              color: '#334155',
              fontWeight: 700,
              fontSize: '12px',
              cursor: 'pointer'
            }}
          >
            {book.status === 'available' ? '⚡ Issue' : '↩ Return'}
          </button>
        </div>
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------------
// 5. Initial Book Catalog Data
// ----------------------------------------------------------------------------
const INITIAL_BOOKS: BookRecord[] = [
  {
    id: 'LIB-101',
    isbn: '978-0262046305',
    title: 'Introduction to Algorithms (CLRS)',
    subtitle: 'Comprehensive Guide to Graph Theory, Dynamic Programming & NP-Completeness',
    author: 'Thomas H. Cormen, Charles E. Leiserson',
    publisher: 'MIT Press',
    edition: '4th Edition',
    pages: 1312,
    category: 'Algorithms',
    shelfLocation: 'Rack A-04',
    rating: 4.9,
    status: 'available',
    coverGradient: 'linear-gradient(135deg, #1d4ed8 0%, #1e3a8a 100%)',
    spineColor: '#172554',
    accentHex: '#2563eb',
    synopsis:
      'The industry-standard reference covering asymptotic notation, divide-and-conquer recurrences, red-black trees, shortest paths, and multithreaded algorithms.',
    topics: ['Dynamic Programming', 'Graph Algorithms', 'Greedy Strategy', 'Amortized Analysis']
  },
  {
    id: 'LIB-102',
    isbn: '978-1449373320',
    title: 'Designing Data-Intensive Applications',
    subtitle: 'The Big Ideas Behind Reliable, Scalable, and Maintainable Systems',
    author: 'Martin Kleppmann',
    publisher: "O'Reilly Media",
    edition: '2nd Edition',
    pages: 616,
    category: 'Systems',
    shelfLocation: 'Rack B-12',
    rating: 4.9,
    status: 'borrowed',
    borrowerName: 'Karthik Acharya',
    borrowerUsn: '1SJ24IS042',
    dueDate: 'Dec 17, 2026',
    coverGradient: 'linear-gradient(135deg, #b91c1c 0%, #7f1d1d 100%)',
    spineColor: '#450a0a',
    accentHex: '#dc2626',
    synopsis:
      'Explores replication, partitioning, distributed consensus (Raft/Paxos), stream processing, and batch pipelines powering modern web-scale architectures.',
    topics: ['Distributed Consensus', 'Storage Engines', 'Event Streaming', 'Fault Tolerance']
  },
  {
    id: 'LIB-103',
    isbn: '978-1098139872',
    title: 'Fluent React & TypeScript Architecture',
    subtitle: 'Concurrent Rendering, Custom Hooks, State Machines & Performance Tuning',
    author: 'Tejas Kumar',
    publisher: "O'Reilly Media",
    edition: '1st Edition',
    pages: 384,
    category: 'Web Architecture',
    shelfLocation: 'Rack C-07',
    rating: 4.8,
    status: 'available',
    coverGradient: 'linear-gradient(135deg, #047857 0%, #064e3b 100%)',
    spineColor: '#022c22',
    accentHex: '#059669',
    synopsis:
      'Deep dive into React Fiber reconciliation, memoization boundaries, server components, accessible modal portals, and strict TypeScript component contracts.',
    topics: ['React Fiber', 'Custom Hooks', 'TypeScript Generics', 'Zero-Layout-Shift UI']
  },
  {
    id: 'LIB-104',
    isbn: '978-1492032649',
    title: 'Hands-On Machine Learning & Cloud AI',
    subtitle: 'Neural Architectures, Transformers & Production Model Deployment',
    author: 'Aurélien Géron',
    publisher: "O'Reilly Media",
    edition: '3rd Edition',
    pages: 856,
    category: 'AI & Cloud',
    shelfLocation: 'Rack D-02',
    rating: 4.9,
    status: 'available',
    coverGradient: 'linear-gradient(135deg, #6d28d9 0%, #4c1d95 100%)',
    spineColor: '#2e1065',
    accentHex: '#7c3aed',
    synopsis:
      'Practical end-to-end guide to gradient boosting, deep neural networks, attention mechanisms, and scalable GPU inference pipelines.',
    topics: ['Neural Networks', 'Transformers', 'Model Serving', 'Feature Engineering']
  }
];

// ----------------------------------------------------------------------------
// 6. Main Student Workspace Component
// ----------------------------------------------------------------------------
export const Mod09_StudentWorkspace: React.FC = () => {
  const [books, setBooks] = useState<BookRecord[]>(INITIAL_BOOKS);
  const [activeBookId, setActiveBookId] = useState<string | null>(null);

  // Interactive UI controls
  const [is3DEnabled, setIs3DEnabled] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<'all' | BadgeVariant>('all');

  // Checkout form state inside the Modal
  const [studentNameInput, setStudentNameInput] = useState<string>('Karthik Acharya');
  const [studentUsnInput, setStudentUsnInput] = useState<string>('1SJ24IS042');
  const [borrowDays, setBorrowDays] = useState<number>(14);
  const [formError, setFormError] = useState<string>('');

  // Circulation audit log
  const [logs, setLogs] = useState<CirculationLog[]>([
    {
      id: 'LOG-01',
      timestamp: '10:15 AM',
      action: 'BORROWED',
      bookTitle: 'Designing Data-Intensive Applications',
      actor: 'Karthik Acharya (1SJ24IS042)'
    }
  ]);

  const selectedBook = books.find((b) => b.id === activeBookId) ?? null;

  const appendLog = (action: CirculationLog['action'], bookTitle: string, actor: string) => {
    const newEntry: CirculationLog = {
      id: `LOG-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      action,
      bookTitle,
      actor
    };
    setLogs((prev) => [newEntry, ...prev.slice(0, 4)]);
  };

  // Step 4: Open Modal for a specific book
  const handleOpenDetails = (book: BookRecord) => {
    setFormError('');
    setActiveBookId(book.id);
    appendLog('INSPECTED', book.title, 'Librarian / Student Console');
  };

  // Close Modal handler
  const handleCloseModal = () => {
    setActiveBookId(null);
    setFormError('');
  };

  // Confirm Borrow inside Modal
  const handleConfirmBorrow = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBook) return;

    if (!studentNameInput.trim() || !studentUsnInput.trim()) {
      setFormError('Please enter both Student Full Name and valid SJBIT USN.');
      return;
    }

    const due = new Date();
    due.setDate(due.getDate() + borrowDays);
    const formattedDue = due.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });

    setBooks((prev) =>
      prev.map((item) =>
        item.id === selectedBook.id
          ? {
            ...item,
            status: 'borrowed',
            borrowerName: studentNameInput.trim(),
            borrowerUsn: studentUsnInput.trim().toUpperCase(),
            dueDate: formattedDue
          }
          : item
      )
    );

    appendLog(
      'BORROWED',
      selectedBook.title,
      `${studentNameInput.trim()} (${studentUsnInput.trim().toUpperCase()})`
    );
    handleCloseModal();
  };

  // Return Book inside Modal or Quick Toggle
  const handleReturnBook = (bookId: string) => {
    const target = books.find((b) => b.id === bookId);
    if (!target) return;

    setBooks((prev) =>
      prev.map((item) =>
        item.id === bookId
          ? {
            ...item,
            status: 'available',
            borrowerName: undefined,
            borrowerUsn: undefined,
            dueDate: undefined
          }
          : item
      )
    );

    appendLog('RETURNED', target.title, target.borrowerName || 'Student Desk');
    if (activeBookId === bookId) {
      handleCloseModal();
    }
  };

  const handleQuickToggleStatus = (bookId: string) => {
    const target = books.find((b) => b.id === bookId);
    if (!target) return;

    if (target.status === 'available') {
      handleOpenDetails(target);
    } else {
      handleReturnBook(bookId);
    }
  };

  const filteredBooks = books.filter((book) => {
    const matchesStatus = statusFilter === 'all' || book.status === statusFilter;
    const matchesQuery =
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesQuery;
  });

  const availableCount = books.filter((b) => b.status === 'available').length;
  const borrowedCount = books.filter((b) => b.status === 'borrowed').length;

  return (
    <div
      style={{
        border: '1px solid #cbd5e1',
        borderRadius: '18px',
        overflow: 'hidden',
        backgroundColor: '#f8fafc',
        boxShadow: '0 20px 40px -15px rgba(15, 23, 42, 0.14)'
      }}
    >
      {/* Top 3D Glass Header Banner */}
      <div
        style={{
          background: 'linear-gradient(135deg, #020617 0%, #0f172a 55%, #1e1b4b 100%)',
          color: '#ffffff',
          padding: '18px 22px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '14px',
          borderBottom: '1px solid #1e293b'
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <span
              style={{
                background: 'linear-gradient(135deg, #3b82f6 0%, #6366f1 100%)',
                padding: '5px 11px',
                borderRadius: '9px',
                fontSize: '12px',
                fontWeight: 800,
                boxShadow: '0 4px 12px rgba(99, 102, 241, 0.4)'
              }}
            >
              🏛️ SJBIT 3D DIGITAL LIBRARY
            </span>
            <span style={{ fontSize: '12px', color: '#94a3b8', fontWeight: 600 }}>
              Reusable &lt;Badge /&gt; + Accessible &lt;Modal /&gt; Architecture
            </span>
          </div>
          <h3 style={{ margin: '6px 0 0 0', fontSize: '18px', fontWeight: 800 }}>
            Interactive Book Circulation &amp; 3D Shelf Explorer
          </h3>
        </div>

        {/* Live Telemetry Counters + 3D Perspective Switch */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <div
            style={{
              backgroundColor: 'rgba(15, 23, 42, 0.85)',
              border: '1px solid #334155',
              borderRadius: '10px',
              padding: '6px 12px',
              fontSize: '12px',
              fontWeight: 700,
              display: 'flex',
              gap: '12px'
            }}
          >
            <span style={{ color: '#4ade80' }}>● Available: {availableCount}</span>
            <span style={{ color: '#f87171' }}>◐ Borrowed: {borrowedCount}</span>
          </div>

          <button
            onClick={() => setIs3DEnabled((prev) => !prev)}
            style={{
              padding: '7px 13px',
              borderRadius: '10px',
              border: is3DEnabled ? '1px solid #38bdf8' : '1px solid #475569',
              backgroundColor: is3DEnabled ? '#0284c7' : '#1e293b',
              color: '#ffffff',
              fontSize: '12px',
              fontWeight: 800,
              cursor: 'pointer',
              boxShadow: is3DEnabled ? '0 0 14px rgba(56, 189, 248, 0.35)' : 'none'
            }}
          >
            {is3DEnabled ? '🧊 3D Tilt Engine: ON' : 'Flat Mode: OFF'}
          </button>
        </div>
      </div>

      {/* Filter & Search Toolbar */}
      <div
        style={{
          backgroundColor: '#ffffff',
          borderBottom: '1px solid #e2e8f0',
          padding: '12px 22px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px'
        }}
      >
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {(
            [
              { id: 'all', label: `All Books (${books.length})` },
              { id: 'available', label: `Available (${availableCount})` },
              { id: 'borrowed', label: `Borrowed (${borrowedCount})` }
            ] as const
          ).map((tab) => {
            const active = statusFilter === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setStatusFilter(tab.id)}
                style={{
                  padding: '6px 13px',
                  borderRadius: '999px',
                  border: active ? '1px solid #2563eb' : '1px solid #cbd5e1',
                  backgroundColor: active ? '#2563eb' : '#f8fafc',
                  color: active ? '#ffffff' : '#334155',
                  fontSize: '12px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search title, author, or LIB ID..."
          style={{
            padding: '7px 13px',
            borderRadius: '9px',
            border: '1px solid #cbd5e1',
            fontSize: '13px',
            minWidth: '240px',
            backgroundColor: '#f8fafc'
          }}
        />
      </div>

      {/* Main 3D Book Cards Grid */}
      <div style={{ padding: '22px' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: '18px'
          }}
        >
          {filteredBooks.map((book) => (
            <Book3DCard
              key={book.id}
              book={book}
              is3DEnabled={is3DEnabled}
              onOpenDetails={handleOpenDetails}
              onQuickToggleStatus={handleQuickToggleStatus}
            />
          ))}
        </div>

        {/* Bottom Live Circulation Event Log */}
        <div
          style={{
            marginTop: '22px',
            backgroundColor: '#0f172a',
            color: '#e2e8f0',
            borderRadius: '12px',
            padding: '14px 18px',
            border: '1px solid #1e293b'
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '8px'
            }}
          >
            <span
              style={{
                fontSize: '11.5px',
                fontWeight: 800,
                color: '#38bdf8',
                letterSpacing: '0.05em',
                textTransform: 'uppercase'
              }}
            >
              📡 Live Circulation &amp; Modal Event Stream
            </span>
            <span style={{ fontSize: '11px', color: '#64748b' }}>
              Click any card&apos;s &quot;Borrow Details&quot; to launch 3D Modal
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', fontFamily: 'Consolas, monospace', fontSize: '12px' }}>
            {logs.map((entry) => (
              <div key={entry.id} style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <span style={{ color: '#64748b' }}>[{entry.timestamp}]</span>
                <span
                  style={{
                    fontWeight: 800,
                    color:
                      entry.action === 'BORROWED'
                        ? '#f87171'
                        : entry.action === 'RETURNED'
                          ? '#4ade80'
                          : '#fde047'
                  }}
                >
                  {entry.action}
                </span>
                <span style={{ color: '#f8fafc' }}>{entry.bookTitle}</span>
                <span style={{ color: '#94a3b8' }}>— {entry.actor}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Step 3 & 4: Reusable <Modal isOpen={...} onClose={...}> for Selected Book */}
      <Modal
        isOpen={selectedBook !== null}
        onClose={handleCloseModal}
        title={selectedBook ? selectedBook.title : ''}
        subtitle={
          selectedBook
            ? `${selectedBook.author} • ISBN ${selectedBook.isbn} • ${selectedBook.publisher}`
            : ''
        }
        accentColor={selectedBook?.accentHex}
      >
        {selectedBook && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Top Status & Shelf Metadata Row */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '10px',
                padding: '12px 14px',
                borderRadius: '12px',
                backgroundColor: '#f8fafc',
                border: '1px solid #e2e8f0'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Badge variant={selectedBook.status} />
                <span style={{ fontSize: '12.5px', fontWeight: 700, color: '#334155' }}>
                  Shelf: <strong>{selectedBook.shelfLocation}</strong>
                </span>
              </div>
              <span style={{ fontSize: '12px', fontWeight: 700, color: '#64748b' }}>
                {selectedBook.edition} • {selectedBook.pages} Pages • ★ {selectedBook.rating}/5.0
              </span>
            </div>

            {/* Book Synopsis & Key Topics */}
            <div>
              <div style={{ fontSize: '12px', fontWeight: 800, color: '#475569', marginBottom: '4px' }}>
                CATALOG ABSTRACT
              </div>
              <p style={{ margin: '0 0 10px 0', fontSize: '13.5px', color: '#334155', lineHeight: 1.55 }}>
                {selectedBook.synopsis}
              </p>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {selectedBook.topics.map((topic) => (
                  <span
                    key={topic}
                    style={{
                      fontSize: '11px',
                      fontWeight: 700,
                      padding: '3px 9px',
                      borderRadius: '6px',
                      backgroundColor: '#eff6ff',
                      color: '#1d4ed8',
                      border: '1px solid #bfdbfe'
                    }}
                  >
                    #{topic}
                  </span>
                ))}
              </div>
            </div>

            {/* Conditional Checkout Form OR Return Action */}
            {selectedBook.status === 'available' ? (
              <form
                onSubmit={handleConfirmBorrow}
                style={{
                  backgroundColor: '#f0fdf4',
                  border: '1px solid #bbf7d0',
                  borderRadius: '12px',
                  padding: '16px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px'
                }}
              >
                <div style={{ fontSize: '13.5px', fontWeight: 800, color: '#14532d' }}>
                  ✅ Issue Book to Student Account
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '10px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '11.5px', fontWeight: 700, color: '#166534', marginBottom: '4px' }}>
                      Student Full Name
                    </label>
                    <input
                      type="text"
                      value={studentNameInput}
                      onChange={(e) => setStudentNameInput(e.target.value)}
                      placeholder="e.g., Karthik Acharya"
                      style={{
                        width: '100%',
                        boxSizing: 'border-box',
                        padding: '8px 10px',
                        borderRadius: '8px',
                        border: '1px solid #86efac',
                        fontSize: '13px'
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '11.5px', fontWeight: 700, color: '#166534', marginBottom: '4px' }}>
                      University Seat Number (USN)
                    </label>
                    <input
                      type="text"
                      value={studentUsnInput}
                      onChange={(e) => setStudentUsnInput(e.target.value)}
                      placeholder="e.g., 1SJ24IS042"
                      style={{
                        width: '100%',
                        boxSizing: 'border-box',
                        padding: '8px 10px',
                        borderRadius: '8px',
                        border: '1px solid #86efac',
                        fontSize: '13px',
                        textTransform: 'uppercase'
                      }}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '11.5px', fontWeight: 700, color: '#166534', marginBottom: '4px' }}>
                    Loan Duration
                  </label>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    {[7, 14, 21].map((days) => (
                      <button
                        type="button"
                        key={days}
                        onClick={() => setBorrowDays(days)}
                        style={{
                          padding: '6px 12px',
                          borderRadius: '8px',
                          border: borrowDays === days ? '2px solid #16a34a' : '1px solid #86efac',
                          backgroundColor: borrowDays === days ? '#16a34a' : '#ffffff',
                          color: borrowDays === days ? '#ffffff' : '#166534',
                          fontWeight: 700,
                          fontSize: '12px',
                          cursor: 'pointer'
                        }}
                      >
                        {days} Days
                      </button>
                    ))}
                  </div>
                </div>

                {formError && (
                  <div style={{ fontSize: '12px', fontWeight: 700, color: '#dc2626' }}>
                    ⚠️ {formError}
                  </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '4px' }}>
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    style={{
                      padding: '9px 15px',
                      borderRadius: '9px',
                      border: '1px solid #cbd5e1',
                      backgroundColor: '#ffffff',
                      color: '#334155',
                      fontWeight: 700,
                      fontSize: '12.5px',
                      cursor: 'pointer'
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    style={{
                      padding: '9px 18px',
                      borderRadius: '9px',
                      border: 'none',
                      backgroundColor: '#16a34a',
                      color: '#ffffff',
                      fontWeight: 800,
                      fontSize: '12.5px',
                      cursor: 'pointer',
                      boxShadow: '0 6px 14px rgba(22, 163, 74, 0.3)'
                    }}
                  >
                    ✅ Confirm Borrow ({borrowDays} Days)
                  </button>
                </div>
              </form>
            ) : (
              <div
                style={{
                  backgroundColor: '#fef2f2',
                  border: '1px solid #fecaca',
                  borderRadius: '12px',
                  padding: '16px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px'
                }}
              >
                <div style={{ fontSize: '14px', fontWeight: 800, color: '#991b1b' }}>
                  ◐ Currently Checked Out
                </div>
                <div style={{ fontSize: '13px', color: '#7f1d1d', lineHeight: 1.5 }}>
                  Issued to <strong>{selectedBook.borrowerName}</strong> (USN:{' '}
                  <strong>{selectedBook.borrowerUsn}</strong>). Scheduled return deadline:{' '}
                  <strong>{selectedBook.dueDate}</strong>.
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '4px' }}>
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    style={{
                      padding: '9px 15px',
                      borderRadius: '9px',
                      border: '1px solid #fca5a5',
                      backgroundColor: '#ffffff',
                      color: '#991b1b',
                      fontWeight: 700,
                      fontSize: '12.5px',
                      cursor: 'pointer'
                    }}
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => handleReturnBook(selectedBook.id)}
                    style={{
                      padding: '9px 18px',
                      borderRadius: '9px',
                      border: 'none',
                      backgroundColor: '#dc2626',
                      color: '#ffffff',
                      fontWeight: 800,
                      fontSize: '12.5px',
                      cursor: 'pointer',
                      boxShadow: '0 6px 14px rgba(220, 38, 38, 0.3)'
                    }}
                  >
                    ↩ Process Book Return
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};