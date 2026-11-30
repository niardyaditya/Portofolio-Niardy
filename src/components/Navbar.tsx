import React, { useState, useEffect } from 'react';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

const NAV_ITEMS = [
  { label: 'Home', href: '#hero', hoverClass: 'hover:bg-gray-950 hover:text-white' },
  { label: 'About', href: '#about', hoverClass: 'hover:bg-[#FF4D8D] hover:text-white' },
  { label: 'Skill', href: '#skills', hoverClass: 'hover:bg-[#0038FF] hover:text-white' },
  { label: 'Projects', href: '#works', hoverClass: 'hover:bg-[#FACC15] hover:text-gray-950' },
  { label: 'Edu & Exp', href: '#journey', hoverClass: 'hover:bg-[#22C55E] hover:text-gray-950' },
  { label: 'Logs', href: '#lifelogs', hoverClass: 'hover:bg-[#FACC15] hover:text-gray-950' },
  { label: 'Contact', href: '#contact', hoverClass: 'hover:bg-[#FF4D8D] hover:text-white' },
];

export const Navbar: React.FC<NavbarProps> = ({ isDark, onToggleTheme }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <nav className="fixed w-full top-0 z-50 px-3 sm:px-6 py-2.5 sm:py-3 bg-[#FAFAFA]/90 dark:bg-[#0d1117]/90 backdrop-blur-md border-b-2 border-gray-950 dark:border-[#3d444d]">
        <div className="max-w-[98%] xl:max-w-[1500px] 2xl:max-w-[1700px] mx-auto flex justify-between items-center gap-3">
          {/* BRAND / LOGO */}
          <a
            href="#hero"
            className="flex items-center gap-2 font-oswald text-xs sm:text-xl lg:text-2xl font-bold tracking-tighter text-gray-950 dark:text-[#e6edf3] hover:text-[#FF4D8D] transition-colors whitespace-nowrap min-w-0 flex-1 sm:flex-initial"
          >
            <span className="w-3 h-3 bg-[#FF4D8D] border border-gray-950 dark:border-[#e6edf3] inline-block shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] shrink-0" />
            <span className="truncate">root@NIARDYADITYARACHMAN:~#</span>
            <span className="text-[#0038FF] shrink-0">.</span>
          </a>

          <div className="flex items-center gap-2 md:ml-auto shrink-0">
            {/* DESKTOP NAV LINKS */}
            <ul className="hidden lg:flex items-center gap-1.5 xl:gap-2.5 mr-2 font-mono text-xs font-bold uppercase tracking-wider text-gray-950 dark:text-[#e6edf3]">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={`px-2.5 py-1 rounded-md border border-transparent hover:border-gray-950 dark:hover:border-[#3d444d] ${item.hoverClass} transition-all shadow-none hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] whitespace-nowrap shrink-0`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* THEME TOGGLE */}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle dark mode"
              aria-pressed={isDark}
              className="font-mono text-xs font-black uppercase bg-white dark:bg-[#161b22] text-gray-950 dark:text-[#e6edf3] border-2 border-gray-950 dark:border-[#3d444d] px-2.5 py-1 rounded-lg shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] dark:shadow-[3px_3px_0px_0px_rgba(230,237,243,0.28)] active:translate-x-0.5 active:translate-y-0.5 flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              <span className="text-sm leading-none">{isDark ? '☀️' : '🌙'}</span>
              <span className="hidden sm:inline">{isDark ? 'LIGHT' : 'DARK'}</span>
            </button>

            {/* MOBILE HAMBURGER BUTTON */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Toggle menu"
              className="lg:hidden font-mono text-xs font-black uppercase bg-[#FACC15] text-gray-950 border-2 border-gray-950 px-3 py-1 rounded-lg shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              <span className="w-2 h-2 bg-emerald-500 rounded-full border border-gray-950" />
              <span>MENU</span>
              <span className="font-bold text-sm">☰</span>
            </button>
          </div>
        </div>
      </nav>

      {/* NEO-BRUTALIST MOBILE OVERLAY DRAWER */}
      {mobileOpen && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileOpen(false);
          }}
          className="fixed inset-0 bg-gray-950/70 backdrop-blur-sm z-50 lg:hidden flex items-start justify-end p-4 pt-16"
        >
          <div className="w-full max-w-xs sm:max-w-sm bg-white dark:bg-[#161b22] border-2 border-gray-950 dark:border-[#3d444d] rounded-3xl p-6 shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] space-y-6 relative noise-overlay">
            <div className="flex items-center justify-between border-b-2 border-gray-950 dark:border-[#3d444d] pb-4 relative z-10">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-[#FF4D8D] border border-gray-950 inline-block shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]" />
                <span className="font-oswald text-xl font-bold tracking-tight text-gray-950 dark:text-[#e6edf3]">
                  NAVIGATION
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="font-mono text-xs font-black uppercase bg-[#FF4D8D] text-white border-2 border-gray-950 px-2.5 py-1 rounded-md shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] cursor-pointer"
              >
                ✕ CLOSE
              </button>
            </div>

            <ul className="space-y-2.5 font-oswald text-xl sm:text-2xl font-bold uppercase tracking-tight relative z-10">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block bg-[#F4F2EB] dark:bg-[#1c232c] hover:bg-[#FACC15] hover:text-gray-950 text-gray-950 dark:text-[#e6edf3] border-2 border-gray-950 dark:border-[#3d444d] px-4 py-2.5 rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-all flex items-center justify-between"
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs opacity-60">→</span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="pt-2 border-t-2 border-gray-950 dark:border-[#3d444d] font-mono text-[10px] text-gray-600 dark:text-[#9aa7b4] uppercase flex justify-between relative z-10">
              <span>BOGOR, INDONESIA</span>
              <span>NIARDY // DEV</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
