import React, { useState, useEffect, useCallback, useRef } from 'react';

// ============================================================================
// DAY 3 • MODULE 10 CAPSTONE — 3D CINEMA & GOURMET EXPLORER APP
// File: src/labs/Mod10_StudentWorkspace.tsx
// Combines: Custom useFetch Hook + Dynamic SPA Routing + Query Params +
//           Style-Dictionary <Badge /> + 3D Perspective Tilt + Sliding Transitions
// ============================================================================

// ----------------------------------------------------------------------------
// 1. TypeScript Domain Contracts & Interfaces
// ----------------------------------------------------------------------------
type ItemCategory = 'Movies' | 'Street Food' | 'Desserts' | 'Beverages';
type AvailabilityBadge = 'Trending' | 'Must Try' | 'Limited' | 'Sold Out';
type FetchStatus = 'loading' | 'error' | 'success';
type SlideDirection = 'forward' | 'backward' | 'none';

interface ExplorerItem {
  id: string;
  title: string;
  subtitle: string;
  category: ItemCategory;
  badge: AvailabilityBadge;
  priceOrTicket: string;
  numericPrice: number;
  rating: number;
  reviewsCount: number;
  prepOrDuration: string;
  locationOrScreen: string;
  accentColor: string;
  gradientBg: string;
  emoji: string;
  description: string;
  highlights: string[];
  tags: string[];
}

interface UseFetchState<T> {
  data: T | null;
  status: FetchStatus;
  error: string;
  latencyMs: number | null;
  refetch: (simulateFailure?: boolean) => void;
}

interface CartItem {
  item: ExplorerItem;
  quantity: number;
}

// ----------------------------------------------------------------------------
// 2. Mock Backend Dataset (Cinema + Gourmet Explorer Catalog)
// ----------------------------------------------------------------------------
const EXPLORER_CATALOG: ExplorerItem[] = [
  {
    id: 'MOV-101',
    title: 'Interstellar: IMAX Laser Remaster',
    subtitle: 'Sci-Fi • Christopher Nolan • 70mm Spatial Audio',
    category: 'Movies',
    badge: 'Trending',
    priceOrTicket: '₹320 / Ticket',
    numericPrice: 320,
    rating: 4.9,
    reviewsCount: 1842,
    prepOrDuration: '2h 49m • 6:30 PM',
    locationOrScreen: 'Audi 1 • IMAX Dome',
    accentColor: '#3b82f6',
    gradientBg: 'linear-gradient(135deg, #1d4ed8 0%, #0f172a 100%)',
    emoji: '🚀',
    description:
      'Experience humanity’s interstellar voyage across Gargantua with remastered 4K laser projection and thunderous Hans Zimmer pipe-organ acoustics.',
    highlights: ['4K Dual Laser', 'Dolby Atmos 64-Channel', 'Recliner Rows G-K'],
    tags: ['Sci-Fi', 'IMAX', 'Blockbuster']
  },
  {
    id: 'FD-201',
    title: 'Benne Masala Dosa & Filter Kaapi',
    subtitle: 'Crispy Davangere Butter Roast • Coconut & Spicy Red Chutney',
    category: 'Street Food',
    badge: 'Must Try',
    priceOrTicket: '₹85 / Plate',
    numericPrice: 85,
    rating: 4.9,
    reviewsCount: 964,
    prepOrDuration: '8 mins prep',
    locationOrScreen: 'Campus Food Court • Stall 02',
    accentColor: '#f59e0b',
    gradientBg: 'linear-gradient(135deg, #d97706 0%, #78350f 100%)',
    emoji: '🥞',
    description:
      'Golden-crisp fermented rice-lentil crepe generously basted with farm-fresh white butter, stuffed with spiced potato palya, and paired with brass-filter coffee.',
    highlights: ['Pure White Butter', 'Stone-Ground Chutney', 'Hot Brass Filter Kaapi'],
    tags: ['Karnataka Classic', 'Crispy', 'Best Seller']
  },
  {
    id: 'MOV-102',
    title: 'Dune: Part Two — Sandworm Edition',
    subtitle: 'Epic Sci-Fi • Denis Villeneuve • Ultra-Wide Screen',
    category: 'Movies',
    badge: 'Limited',
    priceOrTicket: '₹290 / Ticket',
    numericPrice: 290,
    rating: 4.8,
    reviewsCount: 1410,
    prepOrDuration: '2h 46m • 9:15 PM',
    locationOrScreen: 'Audi 2 • Dolby Vision',
    accentColor: '#ea580c',
    gradientBg: 'linear-gradient(135deg, #c2410c 0%, #431407 100%)',
    emoji: '🏜️',
    description:
      'Paul Atreides unites with Chani and the Fremen on Arrakis while waging a monumental war of vengeance against the conspirators who destroyed his family.',
    highlights: ['HDR10+ Contrast', 'Sub-Bass Seat Shakers', 'Collector Ticket Stub'],
    tags: ['Action', 'Sci-Fi', 'Night Show']
  },
  {
    id: 'DS-301',
    title: 'Belgian Dark Chocolate Lava Soufflé',
    subtitle: '70% Single-Origin Cocoa • Madagascar Vanilla Bean Gelato',
    category: 'Desserts',
    badge: 'Trending',
    priceOrTicket: '₹145 / Bowl',
    numericPrice: 145,
    rating: 4.9,
    reviewsCount: 730,
    prepOrDuration: '10 mins baked fresh',
    locationOrScreen: 'Artisan Bakery • Counter 05',
    accentColor: '#ec4899',
    gradientBg: 'linear-gradient(135deg, #be185d 0%, #500724 100%)',
    emoji: '🍫',
    description:
      'Warm, oven-baked Belgian chocolate cake with a molten fudge core, served alongside a cold scoop of artisan vanilla bean gelato and roasted hazelnuts.',
    highlights: ['70% Belgian Couverture', 'Hot + Cold Contrast', 'Freshly Baked'],
    tags: ['Chocolate', 'Warm Dessert', 'Gourmet']
  },
  {
    id: 'FD-202',
    title: 'Peri-Peri Paneer Tikka & Garlic Naan Wrap',
    subtitle: 'Charcoal-Grilled Cottage Cheese • Mint Yogurt Drizzle',
    category: 'Street Food',
    badge: 'Must Try',
    priceOrTicket: '₹120 / Wrap',
    numericPrice: 120,
    rating: 4.7,
    reviewsCount: 615,
    prepOrDuration: '12 mins prep',
    locationOrScreen: 'Tandoor Express • Stall 04',
    accentColor: '#10b981',
    gradientBg: 'linear-gradient(135deg, #059669 0%, #064e3b 100%)',
    emoji: '🌯',
    description:
      'Smoky tandoor-charred malai paneer cubes tossed in fiery African bird’s-eye chili glaze, wrapped inside a buttered garlic naan with pickled onions.',
    highlights: ['Charcoal Tandoor', 'High Protein', 'House Mint Aioli'],
    tags: ['Spicy', 'Grilled', 'Filling']
  },
  {
    id: 'BV-401',
    title: 'Mango Alphonso & Saffron Thick Shake',
    subtitle: 'Ratnagiri Alphonso Pulp • Kashmiri Kesar & Pistachio Crumble',
    category: 'Beverages',
    badge: 'Sold Out',
    priceOrTicket: '₹110 / Glass',
    numericPrice: 110,
    rating: 4.8,
    reviewsCount: 520,
    prepOrDuration: '5 mins chilled',
    locationOrScreen: 'Juice Lounge • Stall 01',
    accentColor: '#8b5cf6',
    gradientBg: 'linear-gradient(135deg, #6d28d9 0%, #2e1065 100%)',
    emoji: '🥭',
    description:
      'Velvety chilled smoothie blended from pure Ratnagiri Alphonso mangoes, creamy malai, and aromatic saffron strands topped with slivered pistachios.',
    highlights: ['100% Real Alphonso', 'No Artificial Syrup', 'Kashmiri Saffron'],
    tags: ['Chilled', 'Seasonal', 'Thick Shake']
  }
];

// ----------------------------------------------------------------------------
// 3. Step 1: Reusable Custom Hook `useFetch<T>(url)` with Simulated Latency & Errors
// ----------------------------------------------------------------------------
function useFetch<T>(url: string): UseFetchState<T> {
  const [data, setData] = useState<T | null>(null);
  const [status, setStatus] = useState<FetchStatus>('loading');
  const [error, setError] = useState<string>('');
  const [latencyMs, setLatencyMs] = useState<number | null>(null);

  const runFetch = useCallback(
    (simulateFailure = false) => {
      const t0 = performance.now();
      setStatus('loading');
      setError('');

      setTimeout(() => {
        try {
          if (simulateFailure) {
            throw new Error(`HTTP 503 Service Unavailable while requesting ${url}`);
          }
          setData(EXPLORER_CATALOG as unknown as T);
          setStatus('success');
          setLatencyMs(Math.round(performance.now() - t0));
        } catch (err) {
          setStatus('error');
          setError(err instanceof Error ? err.message : 'Network connection failed');
          setLatencyMs(null);
        }
      }, 450);
    },
    [url]
  );

  useEffect(() => {
    runFetch(false);
  }, [runFetch]);

  return {
    data,
    status,
    error,
    latencyMs,
    refetch: runFetch
  };
}

// ----------------------------------------------------------------------------
// 4. Step 3: Style-Dictionary <Badge /> Component with 3D Elevation
// ----------------------------------------------------------------------------
const BADGE_TOKENS: Record<
  AvailabilityBadge,
  { bg: string; border: string; color: string; dot: string; glow: string }
> = {
  Trending: {
    bg: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)',
    border: '#60a5fa',
    color: '#1e3a8a',
    dot: '#2563eb',
    glow: '0 4px 12px rgba(37, 99, 235, 0.25)'
  },
  'Must Try': {
    bg: 'linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%)',
    border: '#4ade80',
    color: '#14532d',
    dot: '#16a34a',
    glow: '0 4px 12px rgba(22, 163, 74, 0.25)'
  },
  Limited: {
    bg: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
    border: '#fbbf24',
    color: '#78350f',
    dot: '#d97706',
    glow: '0 4px 12px rgba(217, 119, 6, 0.25)'
  },
  'Sold Out': {
    bg: 'linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)',
    border: '#f87171',
    color: '#7f1d1d',
    dot: '#dc2626',
    glow: '0 4px 12px rgba(220, 38, 38, 0.25)'
  }
};

const Badge: React.FC<{ variant: AvailabilityBadge }> = ({ variant }) => {
  const token = BADGE_TOKENS[variant];
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        padding: '4px 11px',
        borderRadius: '999px',
        background: token.bg,
        border: `1px solid ${token.border}`,
        color: token.color,
        fontSize: '11px',
        fontWeight: 800,
        letterSpacing: '0.04em',
        textTransform: 'uppercase',
        boxShadow: `${token.glow}, inset 0 1px 0 rgba(255,255,255,0.85)`,
        whiteSpace: 'nowrap'
      }}
    >
      <span
        style={{
          width: '6px',
          height: '6px',
          borderRadius: '50%',
          backgroundColor: token.dot,
          boxShadow: `0 0 6px ${token.dot}`
        }}
      />
      {variant}
    </span>
  );
};

// ----------------------------------------------------------------------------
// 5. 3D Mouse-Tracking Tilt Card with Specular Glare & Staggered Entrance
// ----------------------------------------------------------------------------
interface TiltExplorerCardProps {
  item: ExplorerItem;
  index: number;
  is3DActive: boolean;
  onSelect: (id: string) => void;
  onAddToOrder: (item: ExplorerItem) => void;
}

const TiltExplorerCard: React.FC<TiltExplorerCardProps> = ({
  item,
  index,
  is3DActive,
  onSelect,
  onAddToOrder
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [hovered, setHovered] = useState<boolean>(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!is3DActive || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xRatio = (e.clientX - rect.left) / rect.width;
    const yRatio = (e.clientY - rect.top) / rect.height;

    setTilt({
      ry: (xRatio - 0.5) * 18,
      rx: (0.5 - yRatio) * 18,
      gx: Math.round(xRatio * 100),
      gy: Math.round(yRatio * 100)
    });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  const isSoldOut = item.badge === 'Sold Out';

  return (
    <div
      style={{
        perspective: '1200px',
        animation: `slideUpCard 0.45s cubic-bezier(0.16, 1, 0.3, 1) ${index * 65}ms both`
      }}
    >
      <div
        ref={cardRef}
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={() => onSelect(item.id)}
        style={{
          position: 'relative',
          height: '100%',
          borderRadius: '18px',
          backgroundColor: '#ffffff',
          border: hovered ? `2px solid ${item.accentColor}` : '1px solid #cbd5e1',
          overflow: 'hidden',
          cursor: 'pointer',
          display: 'flex',
          flexDirection: 'column',
          transformStyle: 'preserve-3d',
          transform: is3DActive
            ? `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) translateZ(${hovered ? '12px' : '0px'})`
            : 'none',
          boxShadow: hovered
            ? `0 24px 42px -12px rgba(15, 23, 42, 0.25), 0 10px 20px -6px ${item.accentColor}40`
            : '0 8px 20px -6px rgba(15, 23, 42, 0.08)',
          transition: hovered
            ? 'transform 0.08s ease-out, box-shadow 0.2s ease, border-color 0.2s ease'
            : 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease'
        }}
      >
        {/* Dynamic Specular Light Glare */}
        {is3DActive && hovered && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              pointerEvents: 'none',
              background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255, 255, 255, 0.38), transparent 65%)`,
              zIndex: 3
            }}
          />
        )}

        {/* Top 3D Poster Banner */}
        <div
          style={{
            background: item.gradientBg,
            padding: '16px 18px',
            color: '#ffffff',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {/* Floating 3D Emoji Emblem */}
          <div
            style={{
              width: '52px',
              height: '52px',
              borderRadius: '14px',
              backgroundColor: 'rgba(255, 255, 255, 0.14)',
              backdropFilter: 'blur(6px)',
              border: '1px solid rgba(255, 255, 255, 0.28)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '28px',
              boxShadow: '0 10px 20px rgba(0, 0, 0, 0.3)',
              transform: is3DActive && hovered ? 'translateZ(28px) scale(1.1) rotate(-6deg)' : 'translateZ(12px)',
              transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
            }}
          >
            {item.emoji}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px' }}>
            <Badge variant={item.badge} />
            <span
              style={{
                fontSize: '11px',
                fontFamily: 'Consolas, monospace',
                color: 'rgba(255,255,255,0.85)',
                backgroundColor: 'rgba(0,0,0,0.35)',
                padding: '2px 8px',
                borderRadius: '6px'
              }}
            >
              {item.id}
            </span>
          </div>
        </div>

        {/* Card Body */}
        <div
          style={{
            padding: '16px 18px',
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '12px'
          }}
        >
          <div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '4px'
              }}
            >
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 800,
                  color: item.accentColor,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em'
                }}
              >
                {item.category}
              </span>
              <span style={{ fontSize: '12px', fontWeight: 800, color: '#f59e0b' }}>
                ★ {item.rating}{' '}
                <span style={{ color: '#94a3b8', fontWeight: 600 }}>({item.reviewsCount})</span>
              </span>
            </div>

            <h4
              style={{
                margin: '0 0 4px 0',
                fontSize: '16px',
                fontWeight: 800,
                color: '#0f172a',
                lineHeight: 1.3
              }}
            >
              {item.title}
            </h4>

            <p style={{ margin: 0, fontSize: '12.5px', color: '#475569', lineHeight: 1.4 }}>
              {item.subtitle}
            </p>
          </div>

          {/* Metadata Strip */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingTop: '10px',
              borderTop: '1px dashed #e2e8f0',
              fontSize: '12px',
              color: '#64748b'
            }}
          >
            <span>⏱ {item.prepOrDuration}</span>
            <span style={{ fontSize: '14.5px', fontWeight: 800, color: '#0f172a' }}>
              {item.priceOrTicket}
            </span>
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelect(item.id);
              }}
              style={{
                flex: 1,
                padding: '9px 12px',
                borderRadius: '10px',
                border: 'none',
                backgroundColor: '#0f172a',
                color: '#ffffff',
                fontWeight: 700,
                fontSize: '12.5px',
                cursor: 'pointer'
              }}
            >
              Inspect /items/{item.id} →
            </button>

            <button
              type="button"
              disabled={isSoldOut}
              onClick={(e) => {
                e.stopPropagation();
                if (!isSoldOut) onAddToOrder(item);
              }}
              style={{
                padding: '9px 12px',
                borderRadius: '10px',
                border: '1px solid #cbd5e1',
                backgroundColor: isSoldOut ? '#f1f5f9' : '#eff6ff',
                color: isSoldOut ? '#94a3b8' : '#1d4ed8',
                fontWeight: 800,
                fontSize: '12px',
                cursor: isSoldOut ? 'not-allowed' : 'pointer'
              }}
            >
              {isSoldOut ? 'Sold Out' : '+ Add'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------------
// 6. Main Capstone Workspace Component
// ----------------------------------------------------------------------------
export const Mod10_StudentWorkspace: React.FC = () => {
  // Step 1: Consume custom useFetch hook
  const { data: items, status, error, latencyMs, refetch } = useFetch<ExplorerItem[]>('/api/v1/explorer');

  // Step 2 & 4: Routing, Search Query, Category Filter & Sliding Direction State
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | ItemCategory>('All');
  const [slideDirection, setSlideDirection] = useState<SlideDirection>('none');
  const [transitionKey, setTransitionKey] = useState<number>(0);

  // Interactive 3D Carousel Spotlight & Bag State
  const [spotlightIndex, setSpotlightIndex] = useState<number>(0);
  const [spotlightAnim, setSpotlightAnim] = useState<'next' | 'prev'>('next');
  const [is3DActive, setIs3DActive] = useState<boolean>(true);
  const [bag, setBag] = useState<CartItem[]>([]);
  const [showBagDrawer, setShowBagDrawer] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string>('');

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 2400);
  };

  // Navigate to Detail View (`/items/:id`) with 3D forward slide animation
  const navigateToDetail = (id: string) => {
    setSlideDirection('forward');
    setTransitionKey((k) => k + 1);
    setSelectedItemId(id);
  };

  // Navigate Back to Explorer Grid (`/explore`) with 3D backward slide animation
  const navigateBackToGrid = () => {
    setSlideDirection('backward');
    setTransitionKey((k) => k + 1);
    setSelectedItemId(null);
  };

  // Spotlight 3D Slider Controls
  const catalogList = items ?? [];
  const handleNextSpotlight = () => {
    if (catalogList.length === 0) return;
    setSpotlightAnim('next');
    setSpotlightIndex((prev) => (prev + 1) % catalogList.length);
  };

  const handlePrevSpotlight = () => {
    if (catalogList.length === 0) return;
    setSpotlightAnim('prev');
    setSpotlightIndex((prev) => (prev - 1 + catalogList.length) % catalogList.length);
  };

  // Cart / Booking Bag Handlers
  const handleAddToOrder = (item: ExplorerItem) => {
    setBag((prev) => {
      const existing = prev.find((entry) => entry.item.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.item.id === item.id ? { ...entry, quantity: entry.quantity + 1 } : entry
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
    triggerToast(`Added "${item.title}" to your pass!`);
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((entry) =>
          entry.item.id === id ? { ...entry, quantity: entry.quantity + delta } : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  // Step 2: Build Simulated Live URL Bar with Query Params
  const queryParts: string[] = [];
  if (selectedCategory !== 'All') queryParts.push(`category=${encodeURIComponent(selectedCategory)}`);
  if (searchQuery.trim()) queryParts.push(`search=${encodeURIComponent(searchQuery.trim())}`);
  const queryString = queryParts.length > 0 ? `?${queryParts.join('&')}` : '';

  const simulatedUrl = selectedItemId
    ? `/items/${selectedItemId}`
    : `/explore${queryString}`;

  // Filter catalog items based on search & category
  const filteredItems = catalogList.filter((item) => {
    const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.subtitle.toLowerCase().includes(q) ||
      item.tags.some((t) => t.toLowerCase().includes(q));
    return matchesCat && matchesSearch;
  });

  const activeDetailItem = selectedItemId
    ? catalogList.find((item) => item.id === selectedItemId) ?? null
    : null;

  const spotlightItem = catalogList[spotlightIndex] ?? null;
  const totalBagCount = bag.reduce((sum, entry) => sum + entry.quantity, 0);
  const totalBagAmount = bag.reduce((sum, entry) => sum + entry.item.numericPrice * entry.quantity, 0);

  return (
    <div
      style={{
        border: '1px solid #cbd5e1',
        borderRadius: '18px',
        overflow: 'hidden',
        backgroundColor: '#f8fafc',
        boxShadow: '0 22px 45px -15px rgba(15, 23, 42, 0.16)',
        position: 'relative'
      }}
    >
      {/* Embedded 3D Keyframe Animation Engine */}
      <style>{`
        @keyframes slideInForward3D {
          0% {
            opacity: 0;
            transform: perspective(1200px) translateX(70px) rotateY(-12deg) scale(0.95);
          }
          100% {
            opacity: 1;
            transform: perspective(1200px) translateX(0px) rotateY(0deg) scale(1);
          }
        }
        @keyframes slideInBackward3D {
          0% {
            opacity: 0;
            transform: perspective(1200px) translateX(-70px) rotateY(12deg) scale(0.95);
          }
          100% {
            opacity: 1;
            transform: perspective(1200px) translateX(0px) rotateY(0deg) scale(1);
          }
        }
        @keyframes slideUpCard {
          0% {
            opacity: 0;
            transform: translateY(22px) scale(0.96);
          }
          100% {
            opacity: 1;
            transform: translateY(0px) scale(1);
          }
        }
        @keyframes spotlightFlipNext {
          0% {
            opacity: 0;
            transform: perspective(1000px) translateX(45px) rotateY(-16deg) scale(0.96);
          }
          100% {
            opacity: 1;
            transform: perspective(1000px) translateX(0px) rotateY(0deg) scale(1);
          }
        }
        @keyframes spotlightFlipPrev {
          0% {
            opacity: 0;
            transform: perspective(1000px) translateX(-45px) rotateY(16deg) scale(0.96);
          }
          100% {
            opacity: 1;
            transform: perspective(1000px) translateX(0px) rotateY(0deg) scale(1);
          }
        }
      `}</style>

      {/* Toast Notification Pill */}
      {toastMessage && (
        <div
          style={{
            position: 'fixed',
            bottom: '22px',
            right: '22px',
            zIndex: 9999,
            backgroundColor: '#0f172a',
            color: '#ffffff',
            border: '1px solid #38bdf8',
            padding: '10px 16px',
            borderRadius: '12px',
            fontSize: '13px',
            fontWeight: 700,
            boxShadow: '0 14px 30px rgba(2, 6, 23, 0.45)',
            animation: 'slideUpCard 0.25s ease-out'
          }}
        >
          ✨ {toastMessage}
        </div>
      )}

      {/* Top Simulated Browser Bar + Controls */}
      <div
        style={{
          background: 'linear-gradient(135deg, #020617 0%, #0f172a 60%, #1e1b4b 100%)',
          color: '#ffffff',
          padding: '14px 20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
          borderBottom: '1px solid #1e293b'
        }}
      >
        {/* Brand + Live URL Bar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <span
            style={{
              background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
              padding: '6px 12px',
              borderRadius: '9px',
              fontSize: '13px',
              fontWeight: 800,
              boxShadow: '0 4px 14px rgba(124, 58, 237, 0.4)'
            }}
          >
            🎬🍔 SJBIT CineBite 3D
          </span>

          <div
            style={{
              backgroundColor: '#020617',
              border: '1px solid #334155',
              borderRadius: '9px',
              padding: '6px 13px',
              fontFamily: 'Consolas, monospace',
              fontSize: '12.5px',
              color: '#38bdf8'
            }}
          >
            cinebite.sjbit.app<strong style={{ color: '#fde047' }}>{simulatedUrl}</strong>
          </div>
        </div>

        {/* Right Telemetry & Action Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          {latencyMs !== null && status === 'success' && (
            <span
              style={{
                fontSize: '11px',
                fontWeight: 700,
                backgroundColor: '#14532d',
                color: '#86efac',
                padding: '5px 10px',
                borderRadius: '999px'
              }}
            >
              ⚡ API 200 OK ({latencyMs}ms)
            </span>
          )}

          <button
            type="button"
            onClick={() => setIs3DActive((prev) => !prev)}
            style={{
              padding: '6px 12px',
              borderRadius: '9px',
              border: is3DActive ? '1px solid #38bdf8' : '1px solid #475569',
              backgroundColor: is3DActive ? '#0284c7' : '#1e293b',
              color: '#ffffff',
              fontSize: '12px',
              fontWeight: 800,
              cursor: 'pointer'
            }}
          >
            {is3DActive ? '🧊 3D Tilt: ON' : 'Flat: OFF'}
          </button>

          <button
            type="button"
            onClick={() => refetch(false)}
            style={{
              padding: '6px 11px',
              borderRadius: '9px',
              border: '1px solid #334155',
              backgroundColor: '#1e293b',
              color: '#e2e8f0',
              fontSize: '12px',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            🔄 Reload
          </button>

          <button
            type="button"
            onClick={() => refetch(true)}
            style={{
              padding: '6px 11px',
              borderRadius: '9px',
              border: '1px solid #fca5a5',
              backgroundColor: '#7f1d1d',
              color: '#fecaca',
              fontSize: '12px',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            💥 Test 503
          </button>

          <button
            type="button"
            onClick={() => setShowBagDrawer((prev) => !prev)}
            style={{
              padding: '6px 13px',
              borderRadius: '9px',
              border: 'none',
              backgroundColor: '#16a34a',
              color: '#ffffff',
              fontSize: '12px',
              fontWeight: 800,
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(22, 163, 74, 0.35)'
            }}
          >
            🎟️ My Pass ({totalBagCount})
          </button>
        </div>
      </div>

      {/* Collapsible Pass / Order Drawer */}
      {showBagDrawer && (
        <div
          style={{
            backgroundColor: '#0f172a',
            color: '#ffffff',
            padding: '16px 22px',
            borderBottom: '2px solid #2563eb',
            animation: 'slideUpCard 0.25s ease-out'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <div style={{ fontSize: '14px', fontWeight: 800 }}>
              🎟️ Active Combo &amp; Ticket Pass ({totalBagCount} items)
            </div>
            <button
              type="button"
              onClick={() => setShowBagDrawer(false)}
              style={{
                padding: '4px 10px',
                borderRadius: '6px',
                border: '1px solid #334155',
                backgroundColor: '#1e293b',
                color: '#cbd5e1',
                fontSize: '12px',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              Hide
            </button>
          </div>

          {bag.length === 0 ? (
            <div style={{ fontSize: '13px', color: '#94a3b8' }}>
              Your pass is empty. Click <strong>+ Add</strong> on any movie or food card below!
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {bag.map(({ item, quantity }) => (
                <div
                  key={item.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    backgroundColor: '#1e293b',
                    padding: '8px 12px',
                    borderRadius: '9px'
                  }}
                >
                  <div>
                    <span style={{ marginRight: '8px' }}>{item.emoji}</span>
                    <strong style={{ fontSize: '13px' }}>{item.title}</strong>
                    <span style={{ fontSize: '12px', color: '#94a3b8', marginLeft: '8px' }}>
                      (₹{item.numericPrice} × {quantity})
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <button
                      type="button"
                      onClick={() => handleUpdateQty(item.id, -1)}
                      style={{
                        width: '24px',
                        height: '24px',
                        borderRadius: '6px',
                        border: 'none',
                        backgroundColor: '#334155',
                        color: '#ffffff',
                        fontWeight: 800,
                        cursor: 'pointer'
                      }}
                    >
                      -
                    </button>
                    <span style={{ fontSize: '13px', fontWeight: 800, minWidth: '18px', textAlign: 'center' }}>
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleUpdateQty(item.id, 1)}
                      style={{
                        width: '24px',
                        height: '24px',
                        borderRadius: '6px',
                        border: 'none',
                        backgroundColor: '#2563eb',
                        color: '#ffffff',
                        fontWeight: 800,
                        cursor: 'pointer'
                      }}
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginTop: '6px',
                  paddingTop: '8px',
                  borderTop: '1px solid #334155'
                }}
              >
                <span style={{ fontSize: '14px', fontWeight: 800, color: '#4ade80' }}>
                  Total Payable: ₹{totalBagAmount}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setBag([]);
                    setShowBagDrawer(false);
                    triggerToast('🎉 Booking Confirmed! QR Pass generated.');
                  }}
                  style={{
                    padding: '7px 16px',
                    borderRadius: '8px',
                    border: 'none',
                    backgroundColor: '#16a34a',
                    color: '#ffffff',
                    fontWeight: 800,
                    fontSize: '12.5px',
                    cursor: 'pointer'
                  }}
                >
                  Confirm &amp; Checkout →
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Main Viewport Container */}
      <div style={{ padding: '20px' }}>
        {/* STATE 1: LOADING SKELETON */}
        {status === 'loading' && (
          <div>
            <div style={{ fontSize: '13px', fontWeight: 800, color: '#2563eb', marginBottom: '14px' }}>
              ⏳ useFetch(&apos;/api/v1/explorer&apos;) — Loading 3D Cinema &amp; Gourmet Catalog...
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  style={{
                    borderRadius: '16px',
                    border: '1px solid #e2e8f0',
                    backgroundColor: '#ffffff',
                    padding: '18px'
                  }}
                >
                  <div style={{ height: '72px', backgroundColor: '#e2e8f0', borderRadius: '12px', marginBottom: '12px' }} />
                  <div style={{ height: '16px', width: '70%', backgroundColor: '#cbd5e1', borderRadius: '6px', marginBottom: '8px' }} />
                  <div style={{ height: '12px', width: '90%', backgroundColor: '#e2e8f0', borderRadius: '6px' }} />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STATE 2: ERROR BOUNDARY */}
        {status === 'error' && (
          <div
            style={{
              backgroundColor: '#fef2f2',
              border: '1px solid #fecaca',
              borderRadius: '14px',
              padding: '28px',
              textAlign: 'center'
            }}
          >
            <div style={{ fontSize: '34px', marginBottom: '8px' }}>🚨</div>
            <h3 style={{ margin: '0 0 6px 0', color: '#991b1b', fontSize: '18px', fontWeight: 800 }}>
              Explorer Gateway Offline
            </h3>
            <p style={{ margin: '0 0 16px 0', fontSize: '13.5px', color: '#7f1d1d' }}>{error}</p>
            <button
              type="button"
              onClick={() => refetch(false)}
              style={{
                padding: '9px 18px',
                borderRadius: '9px',
                border: 'none',
                backgroundColor: '#dc2626',
                color: '#ffffff',
                fontWeight: 800,
                fontSize: '13px',
                cursor: 'pointer'
              }}
            >
              🔄 Retry Connection
            </button>
          </div>
        )}

        {/* STATE 3: SUCCESS — SLIDING VIEW ROUTER (GRID VIEW vs DETAIL VIEW) */}
        {status === 'success' && (
          <div
            key={transitionKey}
            style={{
              animation:
                slideDirection === 'forward'
                  ? 'slideInForward3D 0.42s cubic-bezier(0.16, 1, 0.3, 1)'
                  : slideDirection === 'backward'
                    ? 'slideInBackward3D 0.42s cubic-bezier(0.16, 1, 0.3, 1)'
                    : 'none'
            }}
          >
            {selectedItemId === null ? (
              /* ============================================================
                 VIEW A: MAIN EXPLORER GRID (`/explore?...`)
                 ============================================================ */
              <div>
                {/* 3D Interactive Spotlight Slider Banner */}
                {spotlightItem && (
                  <div
                    key={`spotlight-${spotlightItem.id}`}
                    style={{
                      background: spotlightItem.gradientBg,
                      borderRadius: '18px',
                      padding: '20px 24px',
                      color: '#ffffff',
                      marginBottom: '20px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: '16px',
                      boxShadow: '0 18px 36px -12px rgba(15, 23, 42, 0.38)',
                      animation:
                        spotlightAnim === 'next'
                          ? 'spotlightFlipNext 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
                          : 'spotlightFlipPrev 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
                    }}
                  >
                    <div style={{ flex: 1, minWidth: '240px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                        <span
                          style={{
                            fontSize: '11px',
                            fontWeight: 800,
                            backgroundColor: 'rgba(255,255,255,0.18)',
                            padding: '3px 10px',
                            borderRadius: '999px',
                            letterSpacing: '0.05em'
                          }}
                        >
                          ✨ 3D FEATURED SPOTLIGHT ({spotlightIndex + 1}/{catalogList.length})
                        </span>
                        <Badge variant={spotlightItem.badge} />
                      </div>
                      <h3 style={{ margin: '0 0 4px 0', fontSize: '21px', fontWeight: 800 }}>
                        {spotlightItem.emoji} {spotlightItem.title}
                      </h3>
                      <p style={{ margin: '0 0 12px 0', fontSize: '13px', color: 'rgba(255,255,255,0.85)' }}>
                        {spotlightItem.subtitle} • <strong>{spotlightItem.priceOrTicket}</strong>
                      </p>
                      <button
                        type="button"
                        onClick={() => navigateToDetail(spotlightItem.id)}
                        style={{
                          padding: '8px 16px',
                          borderRadius: '9px',
                          border: 'none',
                          backgroundColor: '#ffffff',
                          color: '#0f172a',
                          fontWeight: 800,
                          fontSize: '12.5px',
                          cursor: 'pointer'
                        }}
                      >
                        Open 3D Detail View →
                      </button>
                    </div>

                    {/* 3D Slider Navigation Arrows */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <button
                        type="button"
                        onClick={handlePrevSpotlight}
                        aria-label="Previous featured item"
                        style={{
                          width: '40px',
                          height: '40px',
                          borderRadius: '12px',
                          border: '1px solid rgba(255,255,255,0.3)',
                          backgroundColor: 'rgba(15, 23, 42, 0.45)',
                          color: '#ffffff',
                          fontSize: '16px',
                          fontWeight: 800,
                          cursor: 'pointer'
                        }}
                      >
                        ◀
                      </button>
                      <button
                        type="button"
                        onClick={handleNextSpotlight}
                        aria-label="Next featured item"
                        style={{
                          width: '40px',
                          height: '40px',
                          borderRadius: '12px',
                          border: '1px solid rgba(255,255,255,0.3)',
                          backgroundColor: 'rgba(15, 23, 42, 0.45)',
                          color: '#ffffff',
                          fontSize: '16px',
                          fontWeight: 800,
                          cursor: 'pointer'
                        }}
                      >
                        ▶
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 2: Search Input + Category Filter Pills */}
                <div
                  style={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '14px',
                    padding: '12px 16px',
                    marginBottom: '18px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '12px'
                  }}
                >
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search movies, dosa, lava cake, IMAX..."
                    style={{
                      flex: 1,
                      minWidth: '220px',
                      padding: '8px 13px',
                      borderRadius: '9px',
                      border: '1px solid #cbd5e1',
                      fontSize: '13.5px',
                      backgroundColor: '#f8fafc'
                    }}
                  />

                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {(['All', 'Movies', 'Street Food', 'Desserts', 'Beverages'] as const).map((cat) => {
                      const active = selectedCategory === cat;
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setSelectedCategory(cat)}
                          style={{
                            padding: '7px 13px',
                            borderRadius: '999px',
                            border: active ? '1px solid #2563eb' : '1px solid #cbd5e1',
                            backgroundColor: active ? '#2563eb' : '#ffffff',
                            color: active ? '#ffffff' : '#334155',
                            fontSize: '12px',
                            fontWeight: 700,
                            cursor: 'pointer'
                          }}
                        >
                          {cat}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 3: Responsive 3D Cards Grid */}
                {filteredItems.length === 0 ? (
                  <div
                    style={{
                      backgroundColor: '#ffffff',
                      border: '2px dashed #cbd5e1',
                      borderRadius: '14px',
                      padding: '32px',
                      textAlign: 'center',
                      color: '#64748b'
                    }}
                  >
                    <div style={{ fontSize: '28px', marginBottom: '6px' }}>🔍</div>
                    <div style={{ fontWeight: 800, color: '#0f172a', marginBottom: '4px' }}>
                      No items match &quot;{searchQuery}&quot;
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        setSelectedCategory('All');
                      }}
                      style={{
                        marginTop: '8px',
                        padding: '7px 14px',
                        borderRadius: '8px',
                        border: 'none',
                        backgroundColor: '#2563eb',
                        color: '#ffffff',
                        fontWeight: 700,
                        fontSize: '12px',
                        cursor: 'pointer'
                      }}
                    >
                      Reset Filters
                    </button>
                  </div>
                ) : (
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                      gap: '18px'
                    }}
                  >
                    {filteredItems.map((item, idx) => (
                      <TiltExplorerCard
                        key={item.id}
                        item={item}
                        index={idx}
                        is3DActive={is3DActive}
                        onSelect={navigateToDetail}
                        onAddToOrder={handleAddToOrder}
                      />
                    ))}
                  </div>
                )}
              </div>
            ) : activeDetailItem ? (
              /* ============================================================
                 VIEW B: SLIDING 3D DETAIL PAGE (`/items/:id`)
                 ============================================================ */
              <div
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #cbd5e1',
                  borderRadius: '18px',
                  overflow: 'hidden',
                  boxShadow: '0 20px 40px -12px rgba(15, 23, 42, 0.16)'
                }}
              >
                {/* Detail Top Hero Banner */}
                <div
                  style={{
                    background: activeDetailItem.gradientBg,
                    color: '#ffffff',
                    padding: '24px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    flexWrap: 'wrap',
                    gap: '16px'
                  }}
                >
                  <div style={{ display: 'flex', gap: '18px', alignItems: 'center', flexWrap: 'wrap' }}>
                    <div
                      style={{
                        width: '78px',
                        height: '78px',
                        borderRadius: '18px',
                        backgroundColor: 'rgba(255, 255, 255, 0.16)',
                        border: '1px solid rgba(255, 255, 255, 0.35)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '42px',
                        boxShadow: '0 14px 28px rgba(0,0,0,0.35)'
                      }}
                    >
                      {activeDetailItem.emoji}
                    </div>

                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                        <Badge variant={activeDetailItem.badge} />
                        <span
                          style={{
                            fontSize: '12px',
                            fontFamily: 'Consolas, monospace',
                            backgroundColor: 'rgba(0,0,0,0.35)',
                            padding: '3px 9px',
                            borderRadius: '6px'
                          }}
                        >
                          Route Param id = &quot;{activeDetailItem.id}&quot;
                        </span>
                      </div>
                      <h2 style={{ margin: '0 0 4px 0', fontSize: '23px', fontWeight: 800 }}>
                        {activeDetailItem.title}
                      </h2>
                      <div style={{ fontSize: '13.5px', color: 'rgba(255,255,255,0.88)' }}>
                        {activeDetailItem.subtitle}
                      </div>
                    </div>
                  </div>

                  {/* Step 4: "← Back" Button */}
                  <button
                    type="button"
                    onClick={navigateBackToGrid}
                    style={{
                      padding: '10px 18px',
                      borderRadius: '11px',
                      border: '1px solid rgba(255,255,255,0.35)',
                      backgroundColor: 'rgba(15, 23, 42, 0.65)',
                      color: '#ffffff',
                      fontWeight: 800,
                      fontSize: '13px',
                      cursor: 'pointer',
                      backdropFilter: 'blur(6px)'
                    }}
                  >
                    ← Back to Explorer
                  </button>
                </div>

                {/* Detail Body Content */}
                <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
                  {/* Quick Metrics Row */}
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                      gap: '12px'
                    }}
                  >
                    <div style={{ backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '12px 14px' }}>
                      <div style={{ fontSize: '11px', fontWeight: 800, color: '#64748b' }}>PRICE / TICKET</div>
                      <div style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a', marginTop: '2px' }}>
                        {activeDetailItem.priceOrTicket}
                      </div>
                    </div>

                    <div style={{ backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '12px 14px' }}>
                      <div style={{ fontSize: '11px', fontWeight: 800, color: '#64748b' }}>TIMING / PREP</div>
                      <div style={{ fontSize: '15px', fontWeight: 800, color: '#0f172a', marginTop: '4px' }}>
                        {activeDetailItem.prepOrDuration}
                      </div>
                    </div>

                    <div style={{ backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '12px 14px' }}>
                      <div style={{ fontSize: '11px', fontWeight: 800, color: '#64748b' }}>VENUE / COUNTER</div>
                      <div style={{ fontSize: '15px', fontWeight: 800, color: '#0f172a', marginTop: '4px' }}>
                        {activeDetailItem.locationOrScreen}
                      </div>
                    </div>

                    <div style={{ backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '12px 14px' }}>
                      <div style={{ fontSize: '11px', fontWeight: 800, color: '#64748b' }}>STUDENT RATING</div>
                      <div style={{ fontSize: '17px', fontWeight: 800, color: '#f59e0b', marginTop: '2px' }}>
                        ★ {activeDetailItem.rating} / 5.0
                      </div>
                    </div>
                  </div>

                  {/* Description & Highlights */}
                  <div>
                    <h4 style={{ margin: '0 0 6px 0', fontSize: '14px', fontWeight: 800, color: '#0f172a' }}>
                      Overview &amp; Experience Details
                    </h4>
                    <p style={{ margin: '0 0 12px 0', fontSize: '14px', color: '#334155', lineHeight: 1.6 }}>
                      {activeDetailItem.description}
                    </p>

                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      {activeDetailItem.highlights.map((hl) => (
                        <span
                          key={hl}
                          style={{
                            fontSize: '12px',
                            fontWeight: 700,
                            padding: '5px 12px',
                            borderRadius: '8px',
                            backgroundColor: '#eff6ff',
                            color: '#1d4ed8',
                            border: '1px solid #bfdbfe'
                          }}
                        >
                          ✓ {hl}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Bottom CTA Bar */}
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: '12px',
                      paddingTop: '14px',
                      borderTop: '1px solid #e2e8f0'
                    }}
                  >
                    <button
                      type="button"
                      onClick={navigateBackToGrid}
                      style={{
                        padding: '10px 18px',
                        borderRadius: '10px',
                        border: '1px solid #cbd5e1',
                        backgroundColor: '#f8fafc',
                        color: '#0f172a',
                        fontWeight: 800,
                        fontSize: '13px',
                        cursor: 'pointer'
                      }}
                    >
                      ← Back to All Items
                    </button>

                    <button
                      type="button"
                      disabled={activeDetailItem.badge === 'Sold Out'}
                      onClick={() => handleAddToOrder(activeDetailItem)}
                      style={{
                        padding: '11px 22px',
                        borderRadius: '10px',
                        border: 'none',
                        backgroundColor:
                          activeDetailItem.badge === 'Sold Out' ? '#94a3b8' : '#2563eb',
                        color: '#ffffff',
                        fontWeight: 800,
                        fontSize: '13.5px',
                        cursor: activeDetailItem.badge === 'Sold Out' ? 'not-allowed' : 'pointer',
                        boxShadow:
                          activeDetailItem.badge === 'Sold Out'
                            ? 'none'
                            : '0 8px 20px rgba(37, 99, 235, 0.35)'
                      }}
                    >
                      {activeDetailItem.badge === 'Sold Out'
                        ? 'Currently Sold Out'
                        : `🎟️ Add to Pass (${activeDetailItem.priceOrTicket})`}
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              /* Fallback 404 Route View if unknown :id */
              <div
                style={{
                  backgroundColor: '#fef2f2',
                  border: '1px solid #fecaca',
                  borderRadius: '14px',
                  padding: '28px',
                  textAlign: 'center'
                }}
              >
                <h3 style={{ margin: '0 0 8px 0', color: '#991b1b' }}>
                  ❌ 404 — Item &quot;{selectedItemId}&quot; Not Found
                </h3>
                <button
                  type="button"
                  onClick={navigateBackToGrid}
                  style={{
                    padding: '9px 18px',
                    borderRadius: '9px',
                    border: 'none',
                    backgroundColor: '#dc2626',
                    color: '#ffffff',
                    fontWeight: 800,
                    cursor: 'pointer'
                  }}
                >
                  ← Back to Explorer
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};