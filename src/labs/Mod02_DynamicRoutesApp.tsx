// 1. Import React and useState to remember selected product ID & filters
import React, { useState } from 'react';

// 2. Define the shape (TypeScript interface) of one Product
interface Product {
  id: string;
  name: string;
  category: 'Audio' | 'Laptop' | 'Phone';
  price: number;
  details: string;
}

// 3. Sample list of products (like data from a store database)
const PRODUCTS: Product[] = [
  { id: '101', name: 'Boat Headphones', category: 'Audio', price: 1499, details: 'Wireless Bluetooth 5.3, 40 hours battery life.' },
  { id: '102', name: 'Lenovo IdeaPad', category: 'Laptop', price: 45999, details: '16GB RAM, 512GB SSD, 15.6 inch Full HD display.' },
  { id: '103', name: 'Redmi Note 13', category: 'Phone', price: 16999, details: '108MP Camera, 120Hz AMOLED screen, 5G ready.' },
  { id: '104', name: 'JBL Mini Speaker', category: 'Audio', price: 2499, details: 'Waterproof pocket speaker with deep bass.' }
];

export const Mod02_DynamicRoutesApp: React.FC = () => {
  // 4. null = show All Products list; string (e.g. '101') = show Detail Page for that :id
  const [selectedId, setSelectedId] = useState<string | null>(null);
  // 5. Remember selected category filter (?category=...)
  const [category, setCategory] = useState<'All' | 'Audio' | 'Laptop' | 'Phone'>('All');
  // 6. Remember search text (?search=...)
  const [search, setSearch] = useState<string>('');

  // 7. Build the URL query string from category + search
  const queryParts: string[] = [];
  if (category !== 'All') queryParts.push(`category=${category}`);
  if (search.trim()) queryParts.push(`search=${encodeURIComponent(search.trim())}`);
  const queryString = queryParts.length > 0 ? `?${queryParts.join('&')}` : '';

  // 8. Final URL shown in the top bar (detail URL or filtered list URL)
  const currentUrl = selectedId ? `/products/${selectedId}` : `/products${queryString}`;

  // 9. Filter the PRODUCTS array based on category & search text (never mutates PRODUCTS!)
  const filtered = PRODUCTS.filter((p) => {
    const matchesCat = category === 'All' || p.category === category;
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase().trim());
    return matchesCat && matchesSearch;
  });

  // 10. Find the matching product when selectedId is set (just like useParams()!)
  const matchedProduct = selectedId ? PRODUCTS.find((p) => p.id === selectedId) : null;

  return (
    <div style={{ border: '1px solid #cbd5e1', borderRadius: '12px', overflow: 'hidden', backgroundColor: '#ffffff' }}>
      {/* 11. Simulated Browser URL Bar */}
      <div
        style={{
          backgroundColor: '#0f172a',
          color: '#ffffff',
          padding: '10px 14px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '10px'
        }}
      >
        <div
          style={{
            backgroundColor: '#1e293b',
            border: '1px solid #334155',
            borderRadius: '8px',
            padding: '6px 12px',
            fontFamily: 'Consolas, monospace',
            fontSize: '13px',
            color: '#38bdf8'
          }}
        >
          gadget-store.app<strong style={{ color: '#fde047' }}>{currentUrl}</strong>
        </div>

        {/* 12. Button to test what happens when an ID does not exist ('999') */}
        <button
          onClick={() => setSelectedId('999')}
          style={{
            padding: '5px 12px',
            borderRadius: '8px',
            border: '1px solid #fca5a5',
            backgroundColor: '#7f1d1d',
            color: '#fecaca',
            fontSize: '12px',
            fontWeight: 700,
            cursor: 'pointer'
          }}
        >
          ❌ Test Wrong ID (/products/999)
        </button>
      </div>

      {/* 13. Screen Content: List Page vs Detail Page vs Not Found */}
      <div style={{ padding: '18px' }}>
        {selectedId === null ? (
          <>
            {/* 14. Search Box + Category Filter Buttons */}
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '16px', alignItems: 'center' }}>
              <input
                type="text"
                value={search} // Controlled input bound to search state
                onChange={(e) => setSearch(e.target.value)} // Update search on every keystroke
                placeholder="Search gadget (updates ?search=...)..."
                style={{
                  flex: 1,
                  minWidth: '200px',
                  padding: '8px 12px',
                  borderRadius: '8px',
                  border: '1px solid #cbd5e1',
                  fontSize: '13.5px'
                }}
              />
              {(['All', 'Audio', 'Laptop', 'Phone'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)} // Update category filter
                  style={{
                    padding: '7px 14px',
                    borderRadius: '8px',
                    border: category === cat ? '2px solid #2563eb' : '1px solid #cbd5e1',
                    backgroundColor: category === cat ? '#2563eb' : '#ffffff',
                    color: category === cat ? '#ffffff' : '#334155',
                    fontWeight: 700,
                    fontSize: '13px',
                    cursor: 'pointer'
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* 15. Show Empty message if 0 products match, otherwise show grid of cards */}
            {filtered.length === 0 ? (
              <div style={{ padding: '18px', textAlign: 'center', color: '#64748b', backgroundColor: '#f8fafc', borderRadius: '10px' }}>
                No products match your search.
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '12px' }}>
                {filtered.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setSelectedId(item.id)} // Open detail page for this item's ID!
                    style={{
                      border: '1px solid #cbd5e1',
                      borderRadius: '10px',
                      padding: '14px',
                      cursor: 'pointer',
                      backgroundColor: '#f8fafc'
                    }}
                  >
                    <div style={{ fontSize: '11px', fontWeight: 800, color: '#2563eb' }}>ID: {item.id} • {item.category}</div>
                    <div style={{ fontSize: '15px', fontWeight: 800, margin: '4px 0' }}>{item.name}</div>
                    <div style={{ fontSize: '13.5px', fontWeight: 700, color: '#16a34a' }}>₹{item.price}</div>
                    <div style={{ fontSize: '12px', color: '#475569', marginTop: '6px' }}>Click to open /products/{item.id} →</div>
                  </div>
                ))}
              </div>
            )}
          </>
        ) : matchedProduct ? (
          /* 16. ONE shared Detail Page template that displays whichever product matched selectedId */
          <div style={{ backgroundColor: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '10px', padding: '18px' }}>
            <div style={{ fontSize: '12px', fontWeight: 800, color: '#2563eb', marginBottom: '4px' }}>
              ONE Template Page Reading Param id = &quot;{selectedId}&quot;
            </div>
            <h3 style={{ margin: '0 0 6px 0' }}>{matchedProduct.name}</h3>
            <p style={{ margin: '0 0 8px 0', fontSize: '14px', color: '#334155' }}>{matchedProduct.details}</p>
            <div style={{ fontSize: '16px', fontWeight: 800, color: '#16a34a', marginBottom: '14px' }}>
              Price: ₹{matchedProduct.price}
            </div>
            {/* 17. Setting selectedId back to null returns to the list page */}
            <button
              onClick={() => setSelectedId(null)}
              style={{
                padding: '8px 16px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: '#0f172a',
                color: '#ffffff',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              ← Back to All Products
            </button>
          </div>
        ) : (
          /* 18. Safe fallback when selectedId is not found (e.g. '999') */
          <div style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: '10px', padding: '18px' }}>
            <h3 style={{ margin: '0 0 6px 0', color: '#991b1b' }}>Product Not Found (ID: {selectedId})</h3>
            <p style={{ margin: '0 0 12px 0', fontSize: '13.5px', color: '#7f1d1d' }}>
              Always handle unknown IDs safely instead of crashing!
            </p>
            <button
              onClick={() => setSelectedId(null)}
              style={{
                padding: '8px 16px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: '#dc2626',
                color: '#ffffff',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              ← Back to Products
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
