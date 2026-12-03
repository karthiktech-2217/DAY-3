import React, { useState } from 'react';

// ============================================================================
// DAY 3 • MODULE 07 STUDENT TASK — TAILWIND CSS PRO PLAN CARD & FEATURE GRID
// File: src/labs/Mod07_StudentWorkspace.tsx
// ============================================================================

interface PlanFeature {
  id: string;
  icon: string;
  title: string;
  description: string;
  tag: string;
}

const PRO_FEATURES: PlanFeature[] = [
  {
    id: 'cloud-ide',
    icon: '⚡',
    title: 'Unlimited Cloud Sandboxes',
    description: 'Spin up instant React, TypeScript & Node.js containers with zero local setup.',
    tag: '24/7 Uptime'
  },
  {
    id: 'ai-mentor',
    icon: '🧠',
    title: 'AI Code Review & Hints',
    description: 'Real-time AST static analysis, type-error explanations, and performance tips.',
    tag: 'GPT & Gemini'
  },
  {
    id: 'cert-track',
    icon: '🏆',
    title: 'Verified Capstone Badge',
    description: 'Cryptographically signed SJBIT & industry-recognized portfolio credentials.',
    tag: 'LinkedIn Ready'
  }
];

export const Mod07_StudentWorkspace: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'semester'>('semester');
  const [darkTheme, setDarkTheme] = useState<boolean>(true);
  const [upgraded, setUpgraded] = useState<boolean>(false);

  const price = billingCycle === 'monthly' ? '₹199' : '₹799';
  const periodLabel = billingCycle === 'monthly' ? '/ month' : '/ semester (Save 33%)';

  return (
    <div className="space-y-4">
      {/* Interactive Controls Bar (Theme + Billing Cycle Switcher) */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-slate-100 border border-slate-200">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Billing:
          </span>
          <div className="inline-flex rounded-lg bg-slate-200 p-1">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-3 py-1 rounded-md text-xs font-bold transition cursor-pointer ${billingCycle === 'monthly'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
                }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('semester')}
              className={`px-3 py-1 rounded-md text-xs font-bold transition cursor-pointer ${billingCycle === 'semester'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
                }`}
            >
              Semester Pass
            </button>
          </div>
        </div>

        <button
          onClick={() => setDarkTheme((prev) => !prev)}
          className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-xs font-bold text-slate-700 transition cursor-pointer"
        >
          {darkTheme ? '☀️ Switch to Light Card' : '🌙 Switch to Dark Card'}
        </button>
      </div>

      {/* Step 1: Main Pro Plan Card Container */}
      <div
        className={`p-6 rounded-2xl shadow-xl transition ${darkTheme
            ? 'bg-slate-900 text-white border border-slate-800'
            : 'bg-white text-slate-900 border border-slate-200'
          }`}
      >
        {/* Step 2: Header Row with Plan Name & Pill Badge */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="flex items-center gap-2.5">
              <h3 className="m-0 text-xl font-extrabold tracking-tight">Pro Plan</h3>
              <span className="rounded-full px-3 py-1 bg-blue-600 text-xs font-bold text-white">
                SJBIT STUDENT EDITION
              </span>
            </div>
            <p
              className={`m-0 mt-1 text-sm ${darkTheme ? 'text-slate-400' : 'text-slate-500'
                }`}
            >
              Everything you need to build, deploy, and ship full-stack React applications.
            </p>
          </div>

          <div className="text-right">
            <div className="text-3xl font-extrabold text-blue-500">{price}</div>
            <div
              className={`text-xs font-semibold ${darkTheme ? 'text-slate-400' : 'text-slate-500'
                }`}
            >
              {periodLabel}
            </div>
          </div>
        </div>

        {/* Step 3: Responsive 3-Column Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mb-4">
          {PRO_FEATURES.map((feature) => (
            <div
              key={feature.id}
              className={`p-4 rounded-xl border transition ${darkTheme
                  ? 'bg-slate-800/80 border-slate-700 hover:border-blue-500'
                  : 'bg-slate-50 border-slate-200 hover:border-blue-400'
                }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xl">{feature.icon}</span>
                <span
                  className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${darkTheme
                      ? 'bg-slate-700 text-blue-300'
                      : 'bg-blue-100 text-blue-700'
                    }`}
                >
                  {feature.tag}
                </span>
              </div>
              <div className="font-bold text-sm mb-1">{feature.title}</div>
              <p
                className={`m-0 text-xs leading-relaxed ${darkTheme ? 'text-slate-300' : 'text-slate-600'
                  }`}
              >
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Step 4: Full-Width CTA Button with Hover State */}
        <button
          onClick={() => setUpgraded((prev) => !prev)}
          className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold transition cursor-pointer"
        >
          {upgraded
            ? '✅ Student Pro Plan Activated — Launch Cloud Workspace →'
            : `🚀 Activate Student Pro Plan (${price})`}
        </button>

        {upgraded && (
          <div className="mt-3 p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-center text-xs font-bold text-emerald-400">
            🎉 Welcome to Pro! Your SJBIT institutional email perks are now unlocked.
          </div>
        )}
      </div>
    </div>
  );
};