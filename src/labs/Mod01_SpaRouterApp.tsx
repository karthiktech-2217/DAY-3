// 1. Import React and useState (useState lets this component remember which page is open)
import React, { useState } from 'react';

// 2. List all allowed page addresses (routes) in our app
type PageAddress = '/' | '/menu' | '/offers' | '/wrong-page';

// 3. Export the main College Canteen app component
export const Mod01_SpaRouterApp: React.FC = () => {
  // 4. Remember the current page address (starts at '/' Home)
  const [currentPage, setCurrentPage] = useState<PageAddress>('/');
  // 5. Count how many times we switched pages instantly (without browser reload)
  const [instantSwitches, setInstantSwitches] = useState<number>(0);
  // 6. Count how many times an old-style browser reload happened
  const [fullReloads, setFullReloads] = useState<number>(0);

  // 7. Function to switch pages instantly (just like React Router <Link> or navigate())
  const openPage = (page: PageAddress) => {
    // 8. If the user is already on this page, do nothing
    if (page === currentPage) return;
    // 9. Update the page address in memory (no page reload!)
    setCurrentPage(page);
    // 10. Increase the instant switch counter by 1
    setInstantSwitches((count) => count + 1);
  };

  // 11. Function that simulates an old <a href="..."> reload (wipes memory!)
  const testOldSlowReload = () => {
    // 12. Increase the slow reload counter
    setFullReloads((count) => count + 1);
    // 13. Browser reload sends us back to '/' Home
    setCurrentPage('/');
    // 14. Memory gets wiped back to 0!
    setInstantSwitches(0);
  };

  // 15. Return the JSX (HTML-like UI) to show on screen
  return (
    <div style={{ border: '1px solid #cbd5e1', borderRadius: '12px', overflow: 'hidden', backgroundColor: '#ffffff' }}>
      {/* 16. Top Dark Address Bar (shows current URL & switch counters) */}
      <div
        style={{
          backgroundColor: '#0f172a',
          color: '#ffffff',
          padding: '10px 14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '10px'
        }}
      >
        {/* 17. Displays the current simulated URL */}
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
          my-canteen-app.com<strong style={{ color: '#fde047' }}>{currentPage}</strong>
        </div>

        {/* 18. Badges showing Instant Switches vs Slow Reloads */}
        <div style={{ display: 'flex', gap: '8px', fontSize: '12px', fontWeight: 700 }}>
          <span style={{ backgroundColor: '#14532d', color: '#86efac', padding: '4px 10px', borderRadius: '999px' }}>
            ⚡ Instant Switches: {instantSwitches}
          </span>
          <span style={{ backgroundColor: '#7f1d1d', color: '#fca5a5', padding: '4px 10px', borderRadius: '999px' }}>
            🐌 Slow Reloads: {fullReloads}
          </span>
        </div>
      </div>

      {/* 19. Navigation Menu Bar */}
      <div
        style={{
          backgroundColor: '#f8fafc',
          borderBottom: '1px solid #e2e8f0',
          padding: '10px 16px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '8px'
        }}
      >
        {/* 20. Loop through all 4 menu buttons using .map() */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {[
            { path: '/' as PageAddress, label: '🏠 Home' },
            { path: '/menu' as PageAddress, label: '🍕 Canteen Menu' },
            { path: '/offers' as PageAddress, label: '🎁 Today Offers' },
            { path: '/wrong-page' as PageAddress, label: '❌ Wrong Address (404)' }
          ].map((btn) => {
            // 21. Check if this button matches the currently open page
            const isActive = currentPage === btn.path;
            return (
              <button
                key={btn.path} // 22. Unique key for React list
                onClick={() => openPage(btn.path)} // 23. Switch page on click
                style={{
                  padding: '7px 14px',
                  borderRadius: '8px',
                  border: isActive ? '2px solid #2563eb' : '1px solid #cbd5e1',
                  backgroundColor: isActive ? '#2563eb' : '#ffffff', // 24. Blue if active, white if not
                  color: isActive ? '#ffffff' : '#334155',
                  fontWeight: 700,
                  fontSize: '13px',
                  cursor: 'pointer'
                }}
              >
                {btn.label}
              </button>
            );
          })}
        </div>

        {/* 25. Button to test what an old full-page reload does */}
        <button
          onClick={testOldSlowReload}
          style={{
            padding: '6px 12px',
            borderRadius: '8px',
            border: '1px solid #fca5a5',
            backgroundColor: '#fef2f2',
            color: '#b91c1c',
            fontSize: '12px',
            fontWeight: 700,
            cursor: 'pointer'
          }}
        >
          ⚠️ Test Old Slow Reload
        </button>
      </div>

      {/* 26. Page Switcher Area: Shows ONLY the screen matching currentPage */}
      <div style={{ padding: '20px' }}>
        {/* 27. Show Home screen when currentPage is '/' */}
        {currentPage === '/' && (
          <div style={{ backgroundColor: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '10px', padding: '18px' }}>
            <h3 style={{ margin: '0 0 6px 0' }}>🏠 Welcome to College Canteen!</h3>
            <p style={{ margin: '0 0 12px 0', fontSize: '14px', color: '#334155' }}>
              Notice how fast the page changes when you click the buttons above! Your &quot;Instant Switches&quot; counter goes up without resetting to 0.
            </p>
            {/* 28. Button inside the page that jumps directly to '/menu' */}
            <button
              onClick={() => openPage('/menu')}
              style={{
                padding: '8px 16px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: '#2563eb',
                color: '#ffffff',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              See Food Menu →
            </button>
          </div>
        )}

        {/* 29. Show Menu screen when currentPage is '/menu' */}
        {currentPage === '/menu' && (
          <div style={{ backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '10px', padding: '18px' }}>
            <h3 style={{ margin: '0 0 8px 0' }}>🍕 Today&apos;s Canteen Menu</h3>
            <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '14px', color: '#14532d' }}>
              <li>Masala Dosa — ₹40</li>
              <li>Veg Puff — ₹20</li>
              <li>Cold Coffee — ₹35</li>
            </ul>
          </div>
        )}

        {/* 30. Show Offers screen when currentPage is '/offers' */}
        {currentPage === '/offers' && (
          <div style={{ backgroundColor: '#faf5ff', border: '1px solid #e9d5ff', borderRadius: '10px', padding: '18px' }}>
            <h3 style={{ margin: '0 0 6px 0' }}>🎁 Student Combo Offer</h3>
            <p style={{ margin: 0, fontSize: '14px', color: '#4c1d95' }}>
              Buy 1 Dosa + 1 Cold Coffee for ₹65 only!
            </p>
          </div>
        )}

        {/* 31. Show 404 screen when user visits a wrong address */}
        {currentPage === '/wrong-page' && (
          <div style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: '10px', padding: '18px' }}>
            <h3 style={{ margin: '0 0 6px 0', color: '#991b1b' }}>❌ 404 — Oops! Page Not Found</h3>
            <p style={{ margin: '0 0 12px 0', fontSize: '14px', color: '#7f1d1d' }}>
              Nobody built a page for this wrong address. A good app always shows a friendly &quot;Go Back Home&quot; button!
            </p>
            {/* 32. Safety button to return Home */}
            <button
              onClick={() => openPage('/')}
              style={{
                padding: '7px 14px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: '#dc2626',
                color: '#ffffff',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              ← Go Back Home
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
