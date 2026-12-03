import React, { useState, useEffect } from 'react';
import sjbitLogo from '../assets/sjbit-logo.png';
import parvamLogo from '../assets/parvam-logo.png';
import { Mod01_SpaRouterApp } from './Mod01_SpaRouterApp';
import { Mod01_StudentWorkspace } from './Mod01_StudentWorkspace';
import { Mod02_DynamicRoutesApp } from './Mod02_DynamicRoutesApp';
import { Mod02_StudentWorkspace } from './Mod02_StudentWorkspace';
import { Mod03_NestedLayoutApp } from './Mod03_NestedLayoutApp';
import { Mod03_StudentWorkspace } from './Mod03_StudentWorkspace';
import { Mod04_RestApiApp } from './Mod04_RestApiApp';
import { Mod04_StudentWorkspace } from './Mod04_StudentWorkspace';
import { Mod05_TriStateApp } from './Mod05_TriStateApp';
import { Mod05_StudentWorkspace } from './Mod05_StudentWorkspace';
import { Mod06_UseFetchHookApp } from './Mod06_UseFetchHookApp';
import { Mod06_StudentWorkspace } from './Mod06_StudentWorkspace';
import { Mod07_TailwindBasicsApp } from './Mod07_TailwindBasicsApp';
import { Mod07_StudentWorkspace } from './Mod07_StudentWorkspace';
import { Mod08_ResponsiveGridApp } from './Mod08_ResponsiveGridApp';
import { Mod08_StudentWorkspace } from './Mod08_StudentWorkspace';
import { Mod09_ProductionUiApp } from './Mod09_ProductionUiApp';
import { Mod09_StudentWorkspace } from './Mod09_StudentWorkspace';
import { Mod10_Day3CapstoneApp } from './Mod10_Day3CapstoneApp';
import { Mod10_StudentWorkspace } from './Mod10_StudentWorkspace';

// ============================================================================
// DAY 3 • CLIENT ROUTING, REST API INTEGRATION & RESPONSIVE UI LABS
// Dynamic Per-Student & Per-Module Trainer Unlock (Code x 2 + Module#)
// ============================================================================

const STORAGE_KEY = 'sjbit_day3_unlocked_module';

const generateChallenge = (): number => Math.floor(Math.random() * 38) + 12; // 12..49

interface LabConfig {
  id: number;
  title: string;
  storyTitle: string;
  story: string;
  deepDive: string;
  refFile: string;
  whatToDo: string;
  whatHappens: string;
  taskFile: string;
  taskHint: string;
  checklist?: string[];
  pillars: Array<{ label: string; color: string; desc: string }>;
}

const LAB_CONFIGS: Record<number, LabConfig> = {
  1: {
    id: 1,
    title: 'Instant Page Switching (Routing Without Reloading)',
    storyTitle: 'Changing TV Channels With a Remote (Never Rebuild the TV!)',
    story:
      'In an old website, clicking a menu link is like throwing away your whole TV and buying a new one just to change the channel—the screen flashes white, takes time to load, and forgets everything! In React (using React Router), the TV stays ON and only the picture inside changes in 0 seconds.',
    deepDive:
      'Think of 4 simple parts: (1) Address Bar = tells the app which page to show (like "/" or "/menu"); (2) Menu Buttons (<Link>) = change the address bar WITHOUT reloading; (3) Page Switcher (<Routes>) = checks the address and shows the matching page; (4) Wrong Address Safety ("*") = shows a friendly "404 Not Found" page if someone types a wrong link.',
    refFile: 'src/labs/Mod01_SpaRouterApp.tsx',
    whatToDo:
      'Click "🏠 Home", "🍕 Canteen Menu", "🎁 Today Offers", and "❌ Wrong Address (404)". Watch "⚡ Instant Switches" go up. Then click "⚠️ Test Old Slow Reload" to see what happens when a browser reloads!',
    whatHappens:
      'Instant Switches change ONLY the box below without wiping your app memory. Clicking "Old Slow Reload" resets your memory back to 0!',
    taskFile: 'src/labs/Mod01_StudentWorkspace.tsx',
    taskHint:
      'Open src/labs/Mod01_StudentWorkspace.tsx in VS Code and build your own 3-page Cinema Ticket App + 404 screen (do NOT copy-paste—write it step by step!).',
    checklist: [
      '1. Create state for the current page: useState<"/" | "/movies" | "/snacks" | "*">("/")',
      '2. Display an address bar at the top showing cinema.app + current page',
      '3. Add 4 buttons (Home, Movies, Snacks, Test 404) and highlight the active button in blue',
      '4. Show a different screen for each page, plus a "Go Back Home" button on the 404 screen'
    ],
    pillars: [
      {
        label: '1. INSTANT SWITCHING (<Link>)',
        color: '#2563eb',
        desc: 'Old <a href> reloads the whole page and wipes memory. React <Link> switches pages in 0 seconds!'
      },
      {
        label: '2. PAGE MATCHER (<Routes>)',
        color: '#16a34a',
        desc: 'Checks the address bar ("/" or "/menu") and shows ONLY the matching page on screen.'
      },
      {
        label: '3. BUTTON JUMP (navigate)',
        color: '#7c3aed',
        desc: 'Lets any button inside a page jump you to another page (like "See Food Menu →").'
      },
      {
        label: '4. WRONG ADDRESS SAFETY (404)',
        color: '#ea580c',
        desc: 'If someone opens a wrong link ("*"), show a friendly "Go Back Home" button instead of an error.'
      }
    ]
  },
  2: {
    id: 2,
    title: 'Dynamic URLs (:id) & Search Filters (?category=...)',
    storyTitle: 'Hotel Room Keycards (:id) & Filter Sticky Notes (?branch=CSE)',
    story:
      'Imagine Amazon has 10,000 products. Developers do NOT create 10,000 separate files! They build ONE Product Detail page (/products/:id) that reads the ID number from the URL—just like one hotel room layout works for Room 101, Room 102, and Room 103! And ?category=Audio&search=jbl is like a sticky note on the URL that remembers your filters.',
    deepDive:
      'Two simple tools do all the work: (1) Dynamic Param (:id via useParams()) reads the item ID from /products/102 to show that exact item; (2) Search Query (?category=Audio via useSearchParams()) saves your search box & category filter right inside the URL!',
    refFile: 'src/labs/Mod02_DynamicRoutesApp.tsx',
    whatToDo:
      'Type "jbl" or click Audio/Laptop/Phone and watch the yellow URL bar update (?category=...&search=...). Then click any product card to open /products/:id, and test "❌ Test Wrong ID (/products/999)"!',
    whatHappens:
      'All 4 products share ONE detail screen that reads the clicked ID. Searching updates the URL query without losing your list, and wrong IDs show a safe "Not Found" screen!',
    taskFile: 'src/labs/Mod02_StudentWorkspace.tsx',
    taskHint:
      'Open src/labs/Mod02_StudentWorkspace.tsx in VS Code and build a Student Directory with ?branch= filter and /students/:rollNo detail page!',
    checklist: [
      '1. Create an array of 3–4 students with rollNo, name, branch, and cgpa',
      '2. Show an address bar displaying /students?branch=... or /students/:rollNo',
      '3. Add All / CSE / ISE filter buttons that filter the student cards',
      '4. Click any student card to open ONE shared Detail Page, plus a "Test Wrong Roll No (999)" Not Found check'
    ],
    pillars: [
      { label: '1. ONE PAGE FOR ALL (:id)', color: '#2563eb', desc: 'Build 1 Detail template (/products/:id) instead of 1,000 separate pages.' },
      { label: '2. READ THE ID (useParams)', color: '#16a34a', desc: 'Read the :id from the URL and find the matching item in your array.' },
      { label: '3. URL FILTERS (?key=value)', color: '#7c3aed', desc: 'Keep search & category filters in the URL so links can be shared.' },
      { label: '4. WRONG ID SAFETY', color: '#ea580c', desc: 'If someone types /products/999, show "Not Found" + Back button instead of crashing.' }
    ]
  },
  3: {
    id: 3,
    title: 'Nested Pages, Shared Sidebar & <Outlet /> Slot',
    storyTitle: 'A Picture Frame (<Layout />) With Swappable Photos (<Outlet />)',
    story:
      'Open YouTube or any Student Dashboard: the Top Navbar and Left Sidebar stay fixed on screen while ONLY the middle box changes when you click Home, Attendance, or Settings! Instead of copy-pasting the Sidebar into 10 files, you build ONE Picture Frame (<DashboardLayout />) with an empty slot (<Outlet />) inside where child pages appear.',
    deepDive:
      'Think of 3 simple parts: (1) Outer Frame (<DashboardLayout>) = Top Bar + Left Sidebar that NEVER reload; (2) <Outlet /> Slot = the middle window where the active child page renders; (3) Index Page = the default child page shown when you first open /dashboard.',
    refFile: 'src/labs/Mod03_NestedLayoutApp.tsx',
    whatToDo:
      'Type something into "Sidebar Sticky Note" on the left, then click Attendance, Fee Status, and Settings in the Sidebar!',
    whatHappens:
      'Your Sticky Note inside the Sidebar NEVER disappears or resets—proving that the Outer Frame stays alive while ONLY the <Outlet /> slot swaps!',
    taskFile: 'src/labs/Mod03_StudentWorkspace.tsx',
    taskHint:
      'Open src/labs/Mod03_StudentWorkspace.tsx in VS Code and build a Library Admin Frame with a fixed Sidebar and swappable <Outlet /> area!',
    checklist: [
      '1. Create an <AdminLayout> component with a Top Bar, Left Sidebar, and {children} slot',
      '2. Add 3 Sidebar buttons: Overview (Index), Books, and Members',
      '3. Show the current URL (/admin, /admin/books, /admin/members) in the Top Bar',
      '4. Wrap your 3 child screens inside <AdminLayout> so only the inner box swaps on click'
    ],
    pillars: [
      { label: '1. ONE SHARED FRAME', color: '#2563eb', desc: 'Write your Header & Sidebar ONCE instead of repeating them on every page.' },
      { label: '2. <Outlet /> SLOT', color: '#16a34a', desc: 'The empty window inside the frame where child pages swap in.' },
      { label: '3. INDEX DEFAULT PAGE', color: '#7c3aed', desc: 'The first screen shown automatically when you visit /dashboard.' },
      { label: '4. SIDEBAR STAYS ALIVE', color: '#ea580c', desc: 'Inputs/state in the Sidebar never reset when switching child pages!' }
    ]
  },
  4: {
    id: 4,
    title: 'Talking to APIs (fetch, async/await & Error Handling)',
    storyTitle: 'Waiter Between Customer (React UI) and Kitchen (Backend Server)',
    story:
      'Your React screen is a customer sitting at a table; the database is the kitchen. An API (fetch / axios) is the WAITER: React places an order (GET to read, POST to add), the waiter walks to the kitchen (async/await), and brings back JSON food (res.json())—or tells you if the kitchen had an error (!res.ok / 500)!',
    deepDive:
      'Always wrap API calls in try { ... } catch (err) { ... } finally { setLoading(false); }. Why? Because fetch() does NOT throw automatically on 404/500 errors—you must check if (!res.ok) throw new Error(...), and finally() guarantees your spinner stops even when the server fails!',
    refFile: 'src/labs/Mod04_RestApiApp.tsx',
    whatToDo:
      'Click "🔄 Fetch Notices (200 OK)", then click "💥 Test Kitchen Error (500)", and watch the black Waiter Lifecycle Log on the right! Also try adding a notice with "➕ POST Notice".',
    whatHappens:
      'Step 1 sends the order, Step 2 checks res.ok, Step 3 unpacks JSON (or jumps to catch() on 500), and Step 4 finally() always turns loading off!',
    taskFile: 'src/labs/Mod04_StudentWorkspace.tsx',
    taskHint:
      'Open src/labs/Mod04_StudentWorkspace.tsx in VS Code and build a College Bus Status Fetcher using async/await and try/catch/finally!',
    checklist: [
      '1. Create 3 states: buses (array), loading (boolean), and error (string)',
      '2. Write an async fetchBuses(shouldFail) function using try / catch / finally',
      '3. Call fetchBuses(false) once on load inside useEffect(() => { ... }, [])',
      '4. Add "Refresh Buses" and "Test Error (500)" buttons and show loading / error / list cleanly'
    ],
    pillars: [
      { label: '1. ASYNC / AWAIT', color: '#2563eb', desc: 'Wait for the server reply without freezing the browser screen.' },
      { label: '2. CHECK !res.ok', color: '#16a34a', desc: 'Always check if (!res.ok) throw new Error(...) so 404/500 errors are caught.' },
      { label: '3. TRY / CATCH / FINALLY', color: '#7c3aed', desc: 'catch() handles errors; finally() ALWAYS stops the loading spinner.' },
      { label: '4. GET vs POST', color: '#ea580c', desc: 'GET reads data from the server; POST sends new data to save.' }
    ]
  },
  5: {
    id: 5,
    title: 'Loading Skeletons, Empty & Error Screens (4-State UI)',
    storyTitle: 'Restaurant Status Board (Cooking / Sold Out / Kitchen Down / Ready)',
    story:
      'Never show a blank white screen while waiting for data! Just like a good restaurant board tells you "Cooking...", "Sold Out", or "Food Ready", every React API screen has 4 clear states: Loading (grey skeleton boxes), Empty ("Nothing posted yet"), Error (red box + Retry button), and Success (actual cards).',
    deepDive:
      'Use ONE status variable: useState<"loading" | "empty" | "error" | "success">("loading"). Why? If you use separate booleans (isLoading && isError), bugs can show BOTH a spinner and an error message at the same time!',
    refFile: 'src/labs/Mod05_TriStateApp.tsx',
    whatToDo:
      'Click all 4 buttons: "1. Loading Skeleton", "2. Empty List", "3. Error + Retry", and "4. Load Success Data". Try clicking "Retry Now" on the error screen!',
    whatHappens:
      'Only ONE clean screen shows at a time. Loading shows grey placeholder cards, Empty shows a friendly icon, Error gives a Retry recovery button, and Success shows the real cards!',
    taskFile: 'src/labs/Mod05_StudentWorkspace.tsx',
    taskHint:
      'Open src/labs/Mod05_StudentWorkspace.tsx in VS Code and build a Scholarship Notice Viewer with all 4 UI states!',
    checklist: [
      '1. Create ONE status state: useState<"loading" | "empty" | "error" | "success">("success")',
      '2. Add 4 test buttons (Loading, Empty, Error, Success)',
      '3. Render grey skeleton boxes for loading, friendly text for empty, and cards for success',
      '4. On Error, show a "Retry" button that sets loading -> success'
    ],
    pillars: [
      { label: '1. LOADING SKELETON', color: '#2563eb', desc: 'Show grey placeholder boxes while waiting for the server.' },
      { label: '2. EMPTY STATE', color: '#16a34a', desc: 'Show a friendly message when the list has 0 items.' },
      { label: '3. ERROR + RETRY', color: '#7c3aed', desc: 'Always give the user a Retry button when something fails.' },
      { label: '4. ONE STATUS STATE', color: '#ea580c', desc: 'One status string prevents overlapping spinners and errors.' }
    ]
  },
  6: {
    id: 6,
    title: 'Custom Hooks: Reusable useFetch() Engine',
    storyTitle: 'Pre-Packaged Coffee Pod Machine (1 Machine -> 10 Cups)',
    story:
      'If 5 different pages all copy-paste the exact same loading, error, data, and useEffect fetch code, your project becomes messy! A Custom Hook (useFetch) puts that entire fetching engine inside ONE reusable function—so any page can fetch data in 1 single line!',
    deepDive:
      'Any reusable function starting with "use" (like useFetch(url)) can use useState and useEffect inside it, and return { data, loading, error, refetch } to any component that calls it.',
    refFile: 'src/labs/Mod06_UseFetchHookApp.tsx',
    whatToDo:
      'Click "🔄 Refetch" on Widget 1 and Widget 2, then click "Test Error" on Widget 1!',
    whatHappens:
      'Both widgets use the exact same 1-line useFetch() hook—zero copy-pasted fetch code, yet each widget tracks its own loading, error, and data!',
    taskFile: 'src/labs/Mod06_StudentWorkspace.tsx',
    taskHint:
      'Open src/labs/Mod06_StudentWorkspace.tsx in VS Code, write ONE useFetch(url) hook, and call it in TWO widgets!',
    checklist: [
      '1. Write function useFetch(url) with data, loading, error states + useEffect',
      '2. Return { data, loading, error, refetch } from useFetch',
      '3. Call useFetch("/api/books") in Widget 1 and useFetch("/api/clubs") in Widget 2',
      '4. Add a "🔄 Refetch" button on both widgets'
    ],
    pillars: [
      { label: '1. START WITH "use"', color: '#2563eb', desc: 'Custom hooks must start with "use" (useFetch, useAuth).' },
      { label: '2. WRITE ONCE, USE EVERYWHERE', color: '#16a34a', desc: 'Stop copy-pasting loading/error/useEffect across 10 files.' },
      { label: '3. RETURN { data, loading, error }', color: '#7c3aed', desc: 'Give components everything they need in one clean object.' },
      { label: '4. INCLUDE refetch()', color: '#ea580c', desc: 'Let users reload data anytime with a single button click.' }
    ]
  },
  7: {
    id: 7,
    title: 'Tailwind CSS Complete Masterclass (Real Utility Classes)',
    storyTitle: 'LEGO Bricks Instead of Custom-Carved Furniture',
    story:
      'Old CSS forces you to invent hundreds of class names (.my-card-box-2) in another file. Tailwind CSS gives you ready-made LEGO bricks right inside className: "p-6" (padding), "rounded-2xl" (round corners), "bg-slate-900" (dark background), and "flex items-center justify-between" (layout)!',
    deepDive:
      'Remember the 1 Golden Rule of Tailwind spacing: 1 unit = 4px! So p-2 = 8px, p-4 = 16px, p-6 = 24px, gap-3 = 12px. Combine Spacing + Flex/Grid + Colors + Corners/Shadows + hover: directly in className="..." (all enabled offline in src/index.css!).',
    refFile: 'src/labs/Mod07_TailwindBasicsApp.tsx',
    whatToDo:
      'Read the 4-box Tailwind Cheat-Sheet, click the 3 Presets, and even TYPE your own Tailwind classes (try changing p-6 to p-8 or bg-slate-900 to bg-emerald-600) in the dark input box!',
    whatHappens:
      'Real Tailwind CSS classes from src/index.css style the Profile Card immediately—no separate CSS file needed!',
    taskFile: 'src/labs/Mod07_StudentWorkspace.tsx',
    taskHint:
      'Open src/labs/Mod07_StudentWorkspace.tsx in VS Code and build a Pro Student Plan Card using REAL Tailwind className="..." classes!',
    checklist: [
      '1. Style the outer Card with className="p-6 rounded-2xl bg-slate-900 text-white shadow-xl"',
      '2. Add a Header row using className="flex items-center justify-between mb-4" + a rounded-full Badge',
      '3. Add a 3-column feature grid using className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mb-4"',
      '4. Add a full-width Button with hover:bg-blue-700 and transition'
    ],
    pillars: [
      { label: '1. SPACING (1 UNIT = 4px)', color: '#2563eb', desc: 'p-4 = 16px, px-6 = 24px left/right, gap-3 = 12px.' },
      { label: '2. FLEXBOX & GRID', color: '#16a34a', desc: 'flex items-center justify-between & grid grid-cols-3.' },
      { label: '3. COLORS & TEXT', color: '#7c3aed', desc: 'bg-slate-900, bg-blue-600, text-white, text-xl font-extrabold.' },
      { label: '4. CORNERS & HOVER', color: '#ea580c', desc: 'rounded-2xl, shadow-lg, border, hover:bg-blue-700.' }
    ]
  },
  8: {
    id: 8,
    title: 'Mobile-First Responsive Layouts (Phone -> Tablet -> Laptop)',
    storyTitle: 'Expandable Dining Table (1 Chair on Phone -> 3 on Laptop)',
    story:
      'More than 70% of students open apps on their phone! "Mobile-First" means you design for a small phone screen FIRST (grid-cols-1 = 1 column), and then add prefixes like md:grid-cols-2 (Tablet) and lg:grid-cols-3 (Laptop) so the table automatically expands on bigger screens!',
    deepDive:
      'Tailwind breakpoints work from small to large: unprefixed = Phone (0px+), md: = Tablet (768px+), lg: = Laptop (1024px+). You can also hide extra badges on small phones with "hidden md:inline"!',
    refFile: 'src/labs/Mod08_ResponsiveGridApp.tsx',
    whatToDo:
      'Click "📱 Phone", "📟 Tablet md:", and "💻 Laptop lg:" above the preview box and watch the columns and Desktop Badge change!',
    whatHappens:
      'On Phone, all 6 cards stack neatly in 1 column with no horizontal scrolling. On Tablet it becomes 2 columns, and on Laptop it expands to 3 columns!',
    taskFile: 'src/labs/Mod08_StudentWorkspace.tsx',
    taskHint:
      'Open src/labs/Mod08_StudentWorkspace.tsx in VS Code and build a Responsive Course Gallery with Phone (1 col), Tablet (2 cols), and Laptop (3 cols)!',
    checklist: [
      '1. Create state: useState<"phone" | "tablet" | "laptop">("phone")',
      '2. Add 3 device buttons (Phone, Tablet, Laptop) at the top',
      '3. Render 4 cards in a grid that switches between 1, 2, and 3 columns',
      '4. Hide an extra "Desktop Info" badge on Phone and show it on Tablet/Laptop'
    ],
    pillars: [
      { label: '1. PHONE FIRST (grid-cols-1)', color: '#2563eb', desc: 'Start with 1 clean column so phones never scroll sideways.' },
      { label: '2. md: & lg: BREAKPOINTS', color: '#16a34a', desc: 'Expand to 2 columns on Tablet and 3 columns on Laptop.' },
      { label: '3. HIDE ON PHONE', color: '#7c3aed', desc: 'Use hidden md:inline to hide extra clutter on small screens.' },
      { label: '4. FLEX-WRAP SAFETY', color: '#ea580c', desc: 'Always wrap button rows so they never overflow on narrow phones.' }
    ]
  },
  9: {
    id: 9,
    title: 'Reusable UI Components: Variant Badges, Cards & Modal',
    storyTitle: 'Modular Car Parts (1 Badge & 1 Popup Used Everywhere)',
    story:
      'Instead of styling 20 different colored pills or popup boxes from scratch, professional teams build ONE <Badge variant="success | warning | danger" /> and ONE <Modal isOpen={...} onClose={...} />. A great Modal always closes in 3 ways: clicking Close, clicking outside the box, or pressing the Escape key!',
    deepDive:
      'Use a style dictionary (Record<Variant, Style>) for Badges instead of messy if/else chains. For Modals, attach a window keydown listener for "Escape" inside useEffect and put e.stopPropagation() on the inner white box so clicking inside does not close it!',
    refFile: 'src/labs/Mod09_ProductionUiApp.tsx',
    whatToDo:
      'Click "Open Modal Details →" on any Issue Card, then test closing it in 3 ways: (1) Press Escape key, (2) Click dark background outside, (3) Click Close!',
    whatHappens:
      'All 3 badges come from ONE <Badge /> component using a variant map, and the <Modal /> safely closes on Escape, backdrop click, or Close button.',
    taskFile: 'src/labs/Mod09_StudentWorkspace.tsx',
    taskHint:
      'Open src/labs/Mod09_StudentWorkspace.tsx in VS Code and build a reusable <Badge /> + <Modal /> for a Library Book Borrow screen!',
    checklist: [
      '1. Create <Badge status="available" | "borrowed" /> using a color dictionary',
      '2. Render 2–3 book cards with a Badge and "Borrow Details" button',
      '3. Create <Modal isOpen onClose> that closes on Backdrop click (with e.stopPropagation() on inner box)',
      '4. Add Escape key support using useEffect + window.addEventListener("keydown", ...)'
    ],
    pillars: [
      { label: '1. VARIANT DICTIONARY', color: '#2563eb', desc: 'Map "success" / "warning" / "danger" to colors cleanly.' },
      { label: '2. ESCAPE KEY CLOSE', color: '#16a34a', desc: 'Listen for Escape in useEffect and clean up the listener!' },
      { label: '3. BACKDROP CLICK', color: '#7c3aed', desc: 'Click outside closes modal; e.stopPropagation() protects inner box.' },
      { label: '4. REUSE EVERYWHERE', color: '#ea580c', desc: 'Build once and reuse across every page in your project.' }
    ]
  },
  10: {
    id: 10,
    title: 'Grand Capstone: Multi-Page API App + Responsive UI',
    storyTitle: 'Complete Campus Directory App (All 9 Modules Working Together)',
    story:
      'Everything you learned today comes together in ONE complete app: Pages + Dynamic :id Details + URL Filters (Mod 1–3), Custom useFetch() Hook + Loading/Error/Empty Screens (Mod 4–6), and Responsive Cards + Colored Badges (Mod 7–9)!',
    deepDive:
      'Notice how clean the architecture is: your custom hook handles loading/error/data, your layout frame keeps the URL header fixed, and clicking any responsive card opens its :id detail page!',
    refFile: 'src/labs/Mod10_Day3CapstoneApp.tsx',
    whatToDo:
      'Search "Lab", click Lab/Club/Facility filter buttons, click any card to open /directory/:id, and test "💥 Simulate API Error"!',
    whatHappens:
      'All 9 Day 3 modules work seamlessly together: routing, custom hook, 4-state resilience, badges, and responsive grid!',
    taskFile: 'src/labs/Mod10_StudentWorkspace.tsx',
    taskHint:
      'Open src/labs/Mod10_StudentWorkspace.tsx in VS Code and build your own Mini Food or Movie Explorer combining all Day 3 skills!',
    checklist: [
      '1. Write a useFetch hook (or async loader) with loading, error, and success states',
      '2. Add a Search bar + Category filter buttons updating the URL bar',
      '3. Render responsive cards with a colored <Badge /> on each card',
      '4. Clicking any card opens its Detail View (/items/:id) with a "← Back" button'
    ],
    pillars: [
      { label: '1. ROUTING + :id (MOD 1–3)', color: '#2563eb', desc: 'List view + Detail view + URL filter bar.' },
      { label: '2. HOOK + 4-STATE (MOD 4–6)', color: '#16a34a', desc: 'Custom hook powers Loading, Error, Empty & Success.' },
      { label: '3. RESPONSIVE CARDS (MOD 7–9)', color: '#7c3aed', desc: 'Clean grid with colored variant Badges.' },
      { label: '4. READY FOR SPRINT', color: '#ea580c', desc: 'Exact blueprint for your Day 3 40-Team Pair Project!' }
    ]
  }
};

export const LabsShell: React.FC = () => {
  const [activeMod, setActiveMod] = useState<number>(1);
  const [activeStep, setActiveStep] = useState<'learn' | 'demo' | 'task'>('learn');
  const [unlockedUpTo, setUnlockedUpTo] = useState<number>(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null;
    const parsed = saved ? parseInt(saved, 10) : 1;
    return !isNaN(parsed) && parsed >= 1 ? parsed : 1;
  });

  const [showPinModal, setShowPinModal] = useState<boolean>(false);
  const [challengeCode, setChallengeCode] = useState<number>(() => generateChallenge());
  const [pinInput, setPinInput] = useState<string>('');
  const [pinError, setPinError] = useState<string>('');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, String(unlockedUpTo));
  }, [unlockedUpTo]);

  const handleTrainerVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const expectedPin = String(challengeCode * 2 + activeMod);
    if (pinInput.trim() === expectedPin) {
      const next = Math.max(unlockedUpTo, activeMod + 1);
      setUnlockedUpTo(next);
      setShowPinModal(false);
      setPinInput('');
      setPinError('');
    } else {
      setPinError(`❌ Incorrect code for Request #${challengeCode}. Call your trainer!`);
    }
  };

  const isCurrentVerified = unlockedUpTo > activeMod;
  const currentConfig = LAB_CONFIGS[activeMod];

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: '#f1f5f9',
        fontFamily: "'Segoe UI', system-ui, -apple-system, sans-serif",
        color: '#0f172a'
      }}
    >
      {/* Top Bar */}
      <div
        style={{
          backgroundColor: '#0f172a',
          color: '#ffffff',
          padding: '12px 28px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.12)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <img
              src={sjbitLogo}
              alt="SJBIT Logo"
              style={{ height: '56px', backgroundColor: '#ffffff', padding: '4px 8px', borderRadius: '10px', objectFit: 'contain' }}
            />
            <img
              src={parvamLogo}
              alt="ParvaM Logo"
              style={{ height: '56px', backgroundColor: '#ffffff', padding: '4px 10px', borderRadius: '10px', objectFit: 'contain' }}
            />
          </div>
          <div>
            <span style={{ fontSize: '11px', fontWeight: 800, color: '#38bdf8', textTransform: 'uppercase', letterSpacing: '0.8px' }}>
              SJBIT Day 3 • Routing, REST APIs &amp; Responsive UI
            </span>
            <h1 style={{ margin: '2px 0 0 0', fontSize: '18px', fontWeight: 800 }}>
              Module {String(activeMod).padStart(2, '0')}: {currentConfig?.title}
            </h1>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => {
            const isUnlocked = num <= unlockedUpTo;
            const isActive = num === activeMod;
            return (
              <button
                key={num}
                onClick={() => {
                  if (isUnlocked) {
                    setActiveMod(num);
                    setActiveStep('learn');
                  }
                }}
                disabled={!isUnlocked}
                title={isUnlocked ? `Open Module ${num}` : `Locked — Enter Module ${num - 1} Trainer PIN to unlock`}
                style={{
                  padding: '8px 13px',
                  borderRadius: '8px',
                  border: isActive ? '2px solid #38bdf8' : '1px solid #334155',
                  backgroundColor: isActive ? '#2563eb' : isUnlocked ? '#1e293b' : '#0f172a',
                  color: isUnlocked ? '#ffffff' : '#64748b',
                  fontWeight: 700,
                  fontSize: '12.5px',
                  cursor: isUnlocked ? 'pointer' : 'not-allowed',
                  opacity: isUnlocked ? 1 : 0.65
                }}
              >
                {isUnlocked ? (num < unlockedUpTo ? `✅ Mod ${num}` : `Mod ${num}`) : `🔒 Mod ${num}`}
              </button>
            );
          })}
        </div>
      </div>

      {/* Clean 3-Step Switcher Bar */}
      <div
        style={{
          backgroundColor: '#ffffff',
          borderBottom: '1px solid #e2e8f0',
          padding: '12px 28px'
        }}
      >
        <div
          style={{
            width: '100%',
            display: 'flex',
            gap: '10px',
            flexWrap: 'wrap'
          }}
        >
          {[
            { id: 'learn' as const, label: '1. Understand (Story & Idea)' },
            { id: 'demo' as const, label: '2. Try Working Example' },
            { id: 'task' as const, label: '3. Your Coding Task & Unlock' }
          ].map((step) => {
            const active = activeStep === step.id;
            return (
              <button
                key={step.id}
                onClick={() => setActiveStep(step.id)}
                style={{
                  padding: '10px 18px',
                  borderRadius: '10px',
                  border: active ? '2px solid #2563eb' : '1px solid #cbd5e1',
                  backgroundColor: active ? '#eff6ff' : '#f8fafc',
                  color: active ? '#1d4ed8' : '#475569',
                  fontWeight: 800,
                  fontSize: '13.5px',
                  cursor: 'pointer'
                }}
              >
                {step.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content (Full-Width, Fills Remaining Height) */}
      <div
        style={{
          flex: 1,
          width: '100%',
          boxSizing: 'border-box',
          padding: '20px 28px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '18px'
        }}
      >
        {currentConfig && activeStep === 'learn' && (
          <>
            <div
              style={{
                backgroundColor: '#ffffff',
                border: '1px solid #cbd5e1',
                borderRadius: '16px',
                padding: '24px 28px',
                boxShadow: '0 2px 10px rgba(0,0,0,0.03)'
              }}
            >
              <div style={{ fontSize: '12px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase', marginBottom: '6px' }}>
                💡 Real-World Story
              </div>
              <h2 style={{ margin: '0 0 10px 0', fontSize: '20px', fontWeight: 800 }}>
                {currentConfig.storyTitle}
              </h2>
              <p style={{ margin: '0 0 16px 0', fontSize: '15px', lineHeight: 1.65, color: '#334155' }}>
                {currentConfig.story}
              </p>
              <div style={{ backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '10px', padding: '14px 16px', fontSize: '14px', color: '#14532d', lineHeight: 1.6 }}>
                <strong>🔍 How it works in simple words:</strong> {currentConfig.deepDive}
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                gap: '14px'
              }}
            >
              {currentConfig.pillars.map((p, idx) => (
                <div
                  key={idx}
                  style={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #cbd5e1',
                    borderTop: `4px solid ${p.color}`,
                    borderRadius: '12px',
                    padding: '16px'
                  }}
                >
                  <div style={{ fontSize: '12px', fontWeight: 800, color: p.color, marginBottom: '6px' }}>
                    {p.label}
                  </div>
                  <div style={{ fontSize: '13.5px', color: '#334155', lineHeight: 1.5 }}>{p.desc}</div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button
                onClick={() => setActiveStep('demo')}
                style={{
                  backgroundColor: '#2563eb',
                  color: '#ffffff',
                  border: 'none',
                  padding: '12px 24px',
                  borderRadius: '10px',
                  fontWeight: 800,
                  fontSize: '14px',
                  cursor: 'pointer'
                }}
              >
                Next: Try Working Example →
              </button>
            </div>
          </>
        )}

        {currentConfig && activeStep === 'demo' && (
          <>
            <div
              style={{
                backgroundColor: '#ffffff',
                border: '1px solid #cbd5e1',
                borderRadius: '16px',
                padding: '24px 28px',
                boxShadow: '0 2px 10px rgba(0,0,0,0.03)'
              }}
            >
              <div
                style={{
                  backgroundColor: '#eff6ff',
                  border: '1px solid #bfdbfe',
                  borderRadius: '10px',
                  padding: '10px 14px',
                  marginBottom: '14px',
                  fontSize: '13.5px',
                  color: '#1e3a8a'
                }}
              >
                <strong>📂 File to Open &amp; Analyze in VS Code:</strong>{' '}
                <code>Day 3/student/{currentConfig.refFile}</code>
              </div>

              <h2 style={{ margin: '0 0 6px 0', fontSize: '18px', fontWeight: 800 }}>
                👀 Try This Working App First
              </h2>
              <p style={{ margin: '0 0 16px 0', fontSize: '14px', color: '#475569' }}>
                {currentConfig.whatToDo}
              </p>

              {activeMod === 1 && <Mod01_SpaRouterApp />}
              {activeMod === 2 && <Mod02_DynamicRoutesApp />}
              {activeMod === 3 && <Mod03_NestedLayoutApp />}
              {activeMod === 4 && <Mod04_RestApiApp />}
              {activeMod === 5 && <Mod05_TriStateApp />}
              {activeMod === 6 && <Mod06_UseFetchHookApp />}
              {activeMod === 7 && <Mod07_TailwindBasicsApp />}
              {activeMod === 8 && <Mod08_ResponsiveGridApp />}
              {activeMod === 9 && <Mod09_ProductionUiApp />}
              {activeMod === 10 && <Mod10_Day3CapstoneApp />}

              <div style={{ marginTop: '16px', backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '10px', padding: '12px 14px', fontSize: '13.5px', color: '#14532d' }}>
                <strong>⚙️ What you just saw:</strong> {currentConfig.whatHappens}
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
              <button
                onClick={() => setActiveStep('learn')}
                style={{
                  backgroundColor: '#ffffff',
                  color: '#334155',
                  border: '1px solid #cbd5e1',
                  padding: '10px 18px',
                  borderRadius: '10px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                ← Back to Story
              </button>
              <button
                onClick={() => setActiveStep('task')}
                style={{
                  backgroundColor: '#2563eb',
                  color: '#ffffff',
                  border: 'none',
                  padding: '12px 24px',
                  borderRadius: '10px',
                  fontWeight: 800,
                  fontSize: '14px',
                  cursor: 'pointer'
                }}
              >
                Next: Do Your Coding Task →
              </button>
            </div>
          </>
        )}

        {currentConfig && activeStep === 'task' && (
          <>
            <div
              style={{
                backgroundColor: '#ffffff',
                border: '2px solid #2563eb',
                borderRadius: '16px',
                padding: '24px 28px',
                boxShadow: '0 4px 14px rgba(37,99,235,0.08)'
              }}
            >
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                  gap: '10px',
                  marginBottom: '14px'
                }}
              >
                <div style={{ backgroundColor: '#fff7ed', border: '1px solid #fed7aa', borderRadius: '10px', padding: '10px 14px', fontSize: '13px', color: '#9a3412' }}>
                  <strong>✏️ File to Edit in VS Code:</strong><br />
                  <code>Day 3/student/{currentConfig.taskFile}</code>
                </div>
                <div style={{ backgroundColor: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '10px', padding: '10px 14px', fontSize: '13px', color: '#1e3a8a' }}>
                  <strong>📂 Reference File to Check &amp; Analyze:</strong><br />
                  <code>Day 3/student/{currentConfig.refFile}</code>
                </div>
              </div>

              <h2 style={{ margin: '0 0 6px 0', fontSize: '18px', fontWeight: 800 }}>
                💻 Your Coding Task (Save with <code>Ctrl + S</code>)
              </h2>
              <p style={{ margin: '0 0 12px 0', fontSize: '14px', color: '#475569' }}>
                {currentConfig.taskHint}
              </p>

              {currentConfig.checklist && currentConfig.checklist.length > 0 && (
                <div style={{ backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '12px 16px', marginBottom: '16px' }}>
                  <div style={{ fontSize: '12px', fontWeight: 800, color: '#0f172a', textTransform: 'uppercase', marginBottom: '6px' }}>
                    📋 What You Must Implement:
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '13.5px', color: '#334155', lineHeight: 1.6 }}>
                    {currentConfig.checklist.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {activeMod === 1 && <Mod01_StudentWorkspace />}
              {activeMod === 2 && <Mod02_StudentWorkspace />}
              {activeMod === 3 && <Mod03_StudentWorkspace />}
              {activeMod === 4 && <Mod04_StudentWorkspace />}
              {activeMod === 5 && <Mod05_StudentWorkspace />}
              {activeMod === 6 && <Mod06_StudentWorkspace />}
              {activeMod === 7 && <Mod07_StudentWorkspace />}
              {activeMod === 8 && <Mod08_StudentWorkspace />}
              {activeMod === 9 && <Mod09_StudentWorkspace />}
              {activeMod === 10 && <Mod10_StudentWorkspace />}
            </div>

            {/* Per-Module Trainer Verification Gate */}
            <div
              style={{
                backgroundColor: isCurrentVerified ? '#f0fdf4' : '#fffbeb',
                border: `2px solid ${isCurrentVerified ? '#16a34a' : '#f59e0b'}`,
                borderRadius: '14px',
                padding: '18px 24px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '16px'
              }}
            >
              <div>
                <h3 style={{ margin: '0 0 4px 0', fontSize: '16px', fontWeight: 800, color: isCurrentVerified ? '#15803d' : '#92400e' }}>
                  {isCurrentVerified
                    ? `✅ Module ${activeMod} Verified! ${activeMod < 10 ? `Module ${activeMod + 1} is Unlocked.` : 'All Day 3 Labs Complete!'}`
                    : `🔒 Done? Call Your Trainer to Unlock Module ${activeMod < 10 ? activeMod + 1 : 'Final'}`}
                </h3>
                <p style={{ margin: 0, fontSize: '13.5px', color: isCurrentVerified ? '#166534' : '#78350f' }}>
                  {isCurrentVerified
                    ? activeMod < 10
                      ? `Click "Next: Module ${activeMod + 1}" to continue.`
                      : 'Awesome job! You are ready for the Day 3 40-Team Sprint.'
                    : `Show your working output to your trainer. Your trainer will enter Module ${activeMod}'s PIN.`}
                </p>
              </div>

              {isCurrentVerified ? (
                activeMod < 10 && (
                  <button
                    onClick={() => {
                      setActiveMod(activeMod + 1);
                      setActiveStep('learn');
                    }}
                    style={{
                      backgroundColor: '#16a34a',
                      color: '#ffffff',
                      border: 'none',
                      padding: '12px 24px',
                      borderRadius: '10px',
                      fontWeight: 800,
                      fontSize: '14px',
                      cursor: 'pointer'
                    }}
                  >
                    Next: Module {activeMod + 1} →
                  </button>
                )
              ) : (
                <button
                  onClick={() => {
                    setChallengeCode(generateChallenge());
                    setPinInput('');
                    setShowPinModal(true);
                    setPinError('');
                  }}
                  style={{
                    backgroundColor: '#d97706',
                    color: '#ffffff',
                    border: 'none',
                    padding: '12px 24px',
                    borderRadius: '10px',
                    fontWeight: 800,
                    fontSize: '14px',
                    cursor: 'pointer'
                  }}
                >
                  🔐 Trainer Verify &amp; Unlock Mod {activeMod < 10 ? activeMod + 1 : 'Final'}
                </button>
              )}
            </div>
          </>
        )}
      </div>

      {/* Clean Anchored Footer */}
      <footer
        style={{
          backgroundColor: '#0f172a',
          color: '#94a3b8',
          padding: '10px 28px',
          fontSize: '12px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '8px'
        }}
      >
        <span>SJBIT Department of CSE × ParvaM Consul-tech Pvt. Ltd. • Day 3 Interactive React Labs</span>
        <span>Save your edits in VS Code with <strong>Ctrl + S</strong> to see live updates</span>
      </footer>

      {/* Trainer PIN Modal (Non-form + one-time-code prevents browser "Save Password" prompt) */}
      {showPinModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(15, 23, 42, 0.72)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 999
          }}
        >
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '14px',
              padding: '24px',
              width: '90%',
              maxWidth: '400px',
              boxShadow: '0 20px 50px rgba(0,0,0,0.3)'
            }}
          >
            <h3 style={{ margin: '0 0 6px 0', fontSize: '18px', fontWeight: 800 }}>
              🔐 Trainer Verification — Module {activeMod}
            </h3>
            <div
              style={{
                backgroundColor: '#eff6ff',
                border: '1px solid #bfdbfe',
                borderRadius: '8px',
                padding: '10px 14px',
                marginBottom: '14px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              <span style={{ fontSize: '13px', fontWeight: 700, color: '#1e3a8a' }}>Student Request Code:</span>
              <span style={{ fontFamily: 'Consolas, monospace', fontSize: '20px', fontWeight: 800, color: '#2563eb' }}>
                {challengeCode}
              </span>
            </div>
            <p style={{ margin: '0 0 12px 0', fontSize: '13px', color: '#475569' }}>
              Show Request Code <strong>{challengeCode}</strong> to your trainer to unlock {activeMod < 10 ? `Module ${activeMod + 1}` : 'completion'}.
            </p>
            <input
              type="text"
              autoComplete="one-time-code"
              data-lpignore="true"
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleTrainerVerify(e as unknown as React.FormEvent);
                }
              }}
              placeholder={`Enter Module ${activeMod} code...`}
              autoFocus
              style={{
                width: '100%',
                boxSizing: 'border-box',
                padding: '10px 14px',
                borderRadius: '8px',
                border: '1px solid #cbd5e1',
                fontSize: '16px',
                marginBottom: '10px',
                ...({ WebkitTextSecurity: 'disc' } as React.CSSProperties)
              }}
            />
            {pinError && (
              <div style={{ color: '#dc2626', fontSize: '12.5px', fontWeight: 600, marginBottom: '12px' }}>
                {pinError}
              </div>
            )}
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button
                type="button"
                onClick={() => setShowPinModal(false)}
                style={{
                  padding: '9px 16px',
                  borderRadius: '8px',
                  border: '1px solid #cbd5e1',
                  backgroundColor: '#ffffff',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={(e) => handleTrainerVerify(e as unknown as React.FormEvent)}
                style={{
                  padding: '9px 18px',
                  borderRadius: '8px',
                  border: 'none',
                  backgroundColor: '#2563eb',
                  color: '#ffffff',
                  fontWeight: 800,
                  cursor: 'pointer'
                }}
              >
                Unlock →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
