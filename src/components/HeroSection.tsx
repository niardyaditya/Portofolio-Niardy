import React, { useEffect, useState } from 'react';
import { PixelDog } from './PixelPets';

const BABEL_PHRASES = [
  { label: 'C', text: 'printf("Hello, World!");' },
  { label: 'IDN', text: 'Halo dari Bogor! 🚀' },
  { label: 'TS', text: 'const dev = "Niardy";' },
  { label: 'REACT', text: '<Portfolio role="Fullstack" />' },
  { label: 'CLOUD', text: '$ kubectl apply -f infra.yaml' },
  { label: 'VIDEO', text: '4K Timeline • 60fps Grade' },
  { label: 'GO', text: 'fmt.Println("Scalable Cloud")' },
  { label: 'GIT', text: '$ git commit -m "ship it"' },
  { label: 'SH', text: '$ chmod +x ./deploy.sh' },
  { label: 'JPN', text: 'ボゴール • クラウド開発者' },
  { label: 'SYS', text: 'exit code 0 (success)' },
  { label: 'VFX', text: 'Render complete // 100%' },
];

const TERMINAL_SEGMENTS: Array<[string, string]> = [
  ['tk-ok', '✓ '],
  ['tk-txt', 'Loading profile: Niardy Aditya Rachman\n'],
  ['tk-ok', '✓ '],
  ['tk-txt', 'Role: Cloud Developer, Web Developer & Video Editor.\n'],
  ['tk-ok', '✓ '],
  ['tk-txt', 'Location: Bogor, Indonesia.\n'],
  ['tk-ok', '✓ '],
  ['tk-txt', 'Building cloud, web apps & visual content.\n'],
  ['tk-ok', '✓ '],
  ['tk-done', 'Success! '],
  ['tk-bold', 'Ready to collaborate.'],
];

export const HeroSection: React.FC = () => {
  const [babelIdx, setBabelIdx] = useState(0);
  const [babelFade, setBabelFade] = useState(false);
  const [typedCount, setTypedCount] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);

  // Rotating Babel widget
  useEffect(() => {
    let fadeTimeout: ReturnType<typeof setTimeout> | null = null;
    const interval = setInterval(() => {
      setBabelFade(true);
      if (fadeTimeout) clearTimeout(fadeTimeout);
      fadeTimeout = setTimeout(() => {
        setBabelIdx((prev) => (prev + 1) % BABEL_PHRASES.length);
        setBabelFade(false);
      }, 220);
    }, 2200);
    return () => {
      clearInterval(interval);
      if (fadeTimeout) clearTimeout(fadeTimeout);
    };
  }, []);

  // Typewriter terminal animation (deterministic character index to preserve all spaces & newlines)
  useEffect(() => {
    const totalChars = TERMINAL_SEGMENTS.reduce((sum, [, txt]) => sum + txt.length, 0);
    const speed = Math.max(25, Math.floor(8500 / totalChars));
    let count = 0;
    let cancelled = false;
    let timeoutId: ReturnType<typeof setTimeout>;

    const tick = () => {
      if (cancelled) return;
      if (count >= totalChars) {
        timeoutId = setTimeout(() => {
          if (cancelled) return;
          count = 0;
          setTypedCount(0);
          tick();
        }, 4500);
        return;
      }

      count += 1;
      setTypedCount(count);
      timeoutId = setTimeout(tick, speed);
    };

    tick();
    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
    };
  }, []);

  const typedSegments = React.useMemo(() => {
    let remaining = typedCount;
    const result: Array<{ cls: string; text: string }> = [];
    for (const [cls, fullTxt] of TERMINAL_SEGMENTS) {
      if (remaining <= 0) break;
      const sliceLen = Math.min(remaining, fullTxt.length);
      result.push({ cls, text: fullTxt.slice(0, sliceLen) });
      remaining -= sliceLen;
    }
    return result;
  }, [typedCount]);

  const currentBabel = BABEL_PHRASES[babelIdx];

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-20 md:pt-24 pb-8 md:pb-12 px-2 sm:px-6 lg:px-8 flex items-center justify-center overflow-hidden grid-blueprint-bg bg-[#FAFAFA] dark:bg-[#0d1117]"
    >
      {/* Y2K SPARKLES */}
      <svg
        className="sparkle absolute top-28 right-5 w-6 h-6 text-[#FF4D8D] hidden md:block"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12 0c.9 6.4 3.6 9.1 12 12-8.4 2.9-11.1 5.6-12 12-.9-6.4-3.6-9.1-12-12C8.4 9.1 11.1 6.4 12 0z" />
      </svg>
      <svg
        className="sparkle absolute bottom-28 left-5 w-5 h-5 text-[#0038FF] hidden md:block"
        style={{ animationDelay: '-0.9s' }}
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12 0c.9 6.4 3.6 9.1 12 12-8.4 2.9-11.1 5.6-12 12-.9-6.4-3.6-9.1-12-12C8.4 9.1 11.1 6.4 12 0z" />
      </svg>

      {/* Main Poster Frame with Neo-Brutalist Theme */}
      <div className="relative w-full max-w-[98%] xl:max-w-[1500px] 2xl:max-w-[1700px] bg-white dark:bg-[#161b22] border-2 border-gray-950 dark:border-[#3d444d] shadow-[12px_12px_0px_0px_rgba(0,0,0,0.95)] dark:shadow-[8px_8px_0px_0px_rgba(230,237,243,0.22)] p-5 sm:p-8 md:p-12 flex flex-col justify-between overflow-hidden noise-overlay">
        {/* LINE GRID OVERLAY */}
        <div className="absolute inset-0 kanjut-grid pointer-events-none z-0" aria-hidden="true" />

        {/* TOP HEADER GRID METADATA BAR */}
        <div className="relative z-20 w-full pb-3 sm:pb-6 border-b-2 border-gray-950 dark:border-[#3d444d] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 font-mono text-xs uppercase font-black text-gray-950 dark:text-[#e6edf3]">
          <div className="flex items-center gap-2">
            <span className="bg-gray-950 dark:bg-[#21262d] text-white px-2 sm:px-2.5 py-1 border border-gray-950 dark:border-[#3d444d] font-mono text-[10px] sm:text-xs font-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              NIARDY ADITYA RACHMAN // PORTFOLIO
            </span>
          </div>
          <div className="text-left sm:text-right">
            <span className="bg-[#FACC15] text-gray-950 border border-gray-950 px-2 sm:px-2.5 py-1 text-[8.5px] sm:text-[9.5px] font-black uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] rotate-1 inline-block">
              CLOUD DEVELOPER • WEB DEVELOPER • VIDEO EDITOR
            </span>
          </div>
        </div>

        {/* CENTER MAIN CONTENT LAYOUT */}
        <div className="w-full my-5 sm:my-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center z-20 relative">
          {/* LEFT SIDE: MEDIA CARD & FLOATING WIDGETS */}
          <div className="lg:col-span-5 flex flex-col space-y-5">
            <div className="hero-media relative w-full h-[220px] sm:h-[260px] md:h-[270px] bg-gray-950 rounded-2xl p-2.5 border-2 border-gray-950 dark:border-[#3d444d] shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[6px_6px_0px_0px_rgba(230,237,243,0.22)] group">
              {/* ANIMATED PIXEL DOG ON LEDGE */}
              <div className="absolute -top-[34px] left-12 z-50 hover:scale-125 transition-transform cursor-pointer">
                <PixelDog />
              </div>

              {/* HALFTONE ACCENT */}
              <div className="absolute right-2 top-2 w-20 h-20 halftone-dots opacity-30 z-10 pointer-events-none" />

              {/* MINI QR MATRIX BADGE (TOP-RIGHT CORNER) */}
              <a
                href="#contact"
                title="Connect with Niardy Aditya Rachman"
                className="absolute top-4 right-4 z-30 bg-white p-1.5 rounded border border-gray-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex flex-col items-center hover:scale-110 transition-transform"
              >
                <svg viewBox="0 0 21 21" className="w-8 h-8 text-gray-950" fill="currentColor" aria-hidden="true">
                  <path d="M1 1h7v7H1V1zm2 2v3h3V3H3zm10-2h7v7h-7V1zm2 2v3h3V3h-3zM1 13h7v7H1v-7zm2 2v3h3v-3H3zm7-12h2v2h-2V3zm0 4h2v2h-2V7zm-2 4h2v2H8v-2zm4 0h2v2h-2v-2zm2-2h2v2h-2V9zm2 4h4v2h-4v-2zm-4 2h2v4h-2v-4zm4 2h2v2h-2v-2zm-6-2h2v2h-2v-2z" />
                </svg>
                <span className="font-mono text-[6.5px] font-black text-gray-950 mt-0.5">NR-QR</span>
              </a>

              {/* CORNER FRAME TICKS */}
              <div className="corner-ticks z-20" />

              {/* INNER IMAGE WRAPPER */}
              <div className="relative w-full h-full rounded-xl overflow-hidden bg-gray-900 flex items-center justify-center">
                {!imgFailed ? (
                  <img
                    src="/assets/aistudio/WhatsApp_Image_2026-11-20_at_12.51.39_3a5dc8e5.jpeg"
                    alt="Niardy Aditya Rachman Profile"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover object-[50%_38%] grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#0d1520] via-[#1c232c] to-[#0038FF]/40 flex flex-col items-center justify-center p-4 text-center">
                    <span className="font-oswald text-2xl font-bold text-white uppercase tracking-tight">
                      NIARDY ADITYA RACHMAN
                    </span>
                    <span className="font-mono text-[10px] text-[#FACC15] mt-1">
                      CLOUD • WEB • VIDEO
                    </span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none" />
              </div>

              {/* FLOATING TOP-LEFT BABEL WIDGET */}
              <div className="absolute -top-4 left-3 sm:left-6 z-40 bg-[#FF4D8D] text-white border-2 border-gray-950 p-2 sm:p-2.5 rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] w-[170px] sm:w-[205px] h-[72px] sm:h-[76px] flex flex-col justify-between rotate-2 group-hover:rotate-0 transition-transform duration-300">
                <div className="flex items-center justify-between shrink-0 mb-1">
                  <span className="font-mono text-[7px] font-black uppercase tracking-wider bg-black text-white px-1 py-0.5 rounded">
                    NR-BABEL
                  </span>
                  <span className="font-mono text-[7.5px] bg-white text-gray-950 px-1.5 py-0.5 rounded font-black border border-gray-950 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
                    {currentBabel.label}
                  </span>
                </div>
                <div className="flex-1 flex items-center overflow-hidden bg-white text-gray-950 border border-gray-950 px-2 py-1 rounded-lg shadow-inner">
                  <p
                    className={`font-mono text-[8.5px] leading-tight font-black transition-opacity duration-200 truncate w-full ${
                      babelFade ? 'opacity-0' : 'opacity-100'
                    }`}
                  >
                    {currentBabel.text}
                  </p>
                </div>
              </div>

              {/* FLOATING BOTTOM-RIGHT NOTE CARD */}
              <div className="absolute -bottom-5 right-2 sm:right-6 bg-[#FACC15] text-gray-950 border-2 border-gray-950 p-2 sm:p-3 rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] max-w-[180px] sm:max-w-[235px] rotate-2 group-hover:rotate-0 transition-transform duration-300 z-30">
                <div className="flex items-center justify-between mb-1 gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 bg-[#FF5500] border border-gray-950 rounded-full animate-ping" />
                    <span className="font-mono text-[8px] font-black uppercase text-gray-950">
                      NIARDY / NOTE
                    </span>
                  </div>
                  <span className="font-mono text-[7px] bg-black text-white px-1 py-0.5 rounded">0x7F</span>
                </div>
                <p className="font-mono text-[8.5px] text-gray-900 leading-tight font-bold">
                  Cloud, Web Apps &amp; Video Editing.
                </p>
              </div>
            </div>

            {/* ACTION BUTTONS & COMMITS TAG */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3">
              <div className="flex items-center gap-2 sm:gap-3">
                <a
                  href="#about"
                  className="bg-white dark:bg-[#1c232c] text-gray-950 dark:text-[#e6edf3] border-2 border-gray-950 dark:border-[#3d444d] px-3.5 py-1.5 sm:px-4 rounded-full font-oswald text-xs font-bold uppercase shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:bg-gray-100 dark:hover:bg-[#2a3340] transition-all whitespace-nowrap shrink-0"
                >
                  ABOUT ME
                </a>
                <a
                  href="#skills"
                  className="bg-[#FF5500] text-white border-2 border-gray-950 px-3.5 py-1.5 sm:px-4 rounded-full font-oswald text-xs font-bold uppercase shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:bg-gray-950 transition-all whitespace-nowrap shrink-0"
                >
                  TECH STACK
                </a>
              </div>
              <div className="bg-[#A7F3D0] text-gray-950 px-3 py-1 rounded-full border-[1.5px] border-gray-950 font-mono text-[9px] font-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center gap-1.5 whitespace-nowrap shrink-0">
                <span className="w-2 h-2 bg-emerald-600 border border-gray-950 rounded-full" />
                <span>01 • BOGOR, ID</span>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: STAGGERED DISPLAY TYPOGRAPHY & TERMINAL WINDOW */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-5 lg:pl-4 relative">
            <div className="absolute right-0 top-0 w-28 h-28 halftone-dots opacity-25 pointer-events-none" />

            <div className="relative z-10">
              {/* TOP STICKER BADGES */}
              <div className="flex items-center gap-2 mb-3 flex-wrap">
                <span className="bg-[#FF4D8D] text-white font-mono text-[9px] font-black uppercase px-2.5 py-1 border border-gray-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] -rotate-2">
                  NIARDY ADITYA RACHMAN // PROFILE
                </span>
                <span className="bg-[#F4F2EB] dark:bg-[#1c232c] text-gray-950 dark:text-[#e6edf3] font-[Noto_Sans_JP] text-[8.5px] font-bold px-2 py-0.5 border border-gray-950 dark:border-[#3d444d] shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
                  ボゴール • INDONESIA
                </span>
                <span className="w-2.5 h-2.5 bg-[#FF5500] border border-gray-950 rounded-full inline-block" />
              </div>

              {/* STAGGERED TYPOGRAPHY: BUILDING CLOUD / DEVELOPING WEB / CREATING VISUALS. */}
              <div className="flex flex-col space-y-2 mb-4">
                {/* LINE 1 */}
                <div className="flex items-center gap-3">
                  <h1
                    data-text="BUILDING CLOUD"
                    className="glitch-title font-oswald text-4xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-bold leading-[0.88] tracking-tighter text-gray-950 dark:text-[#e6edf3] uppercase"
                  >
                    BUILDING CLOUD
                  </h1>
                </div>

                {/* LINE 2 (YELLOW BADGE) */}
                <div className="flex justify-start sm:pl-6">
                  <span className="bg-[#FACC15] text-gray-950 font-oswald text-3xl sm:text-5xl md:text-6xl lg:text-[4.5rem] font-bold uppercase px-3 py-0.5 sm:px-4 sm:py-1 border-2 border-gray-950 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] sm:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] -rotate-1 inline-block">
                    DEVELOPING WEB
                  </span>
                </div>

                {/* LINE 3 (PINK BADGE + DISPLAY TEXT) */}
                <div className="flex items-center gap-2 sm:gap-3 pt-1 flex-wrap">
                  <span className="bg-[#FF4D8D] text-white font-oswald text-3xl sm:text-5xl md:text-6xl lg:text-[4.5rem] font-bold uppercase px-3 py-0.5 sm:px-4 sm:py-1 border-2 border-gray-950 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] sm:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rotate-2 inline-block">
                    CREATING
                  </span>
                  <span className="font-oswald text-4xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-bold tracking-tighter text-gray-950 dark:text-[#e6edf3] uppercase">
                    VISUALS
                    <span className="text-[#FF5500] animate-pulse">.</span>
                  </span>
                </div>
              </div>

              {/* MICRO STRIP */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-b border-gray-300 dark:border-[#3d444d] py-2.5 mb-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[8.5px] sm:text-[9px] font-extrabold uppercase bg-[#F4F2EB] dark:bg-[#1c232c] text-gray-950 dark:text-[#e6edf3] px-2 py-0.5 border border-gray-950 dark:border-[#3d444d] shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
                    LOC: BOGOR, ID
                  </span>
                  <span className="font-mono text-[8.5px] sm:text-[9px] font-extrabold uppercase bg-[#A7F3D0] text-gray-950 px-2 py-0.5 border border-gray-950 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
                    ROLE TAG: CLOUD DEVELOPER • WEB DEVELOPER • VIDEO EDITOR
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[8px] font-black uppercase bg-black text-white px-2 py-0.5 border border-gray-950">
                    0x7F
                  </span>
                  <div className="h-3.5 w-14 bg-gray-900 tech-barcode hidden sm:block" />
                </div>
              </div>
            </div>

            {/* CODE WINDOW / TERMINAL BIO (MATCHING ATTACHED SCREENSHOT) */}
            <div className="pt-3 border-t-2 border-gray-950 dark:border-[#3d444d] relative">
              <div className="code-window">
                <div className="code-window__bar">
                  <span className="code-window__dots">
                    <i style={{ background: '#ff5f57' }} />
                    <i style={{ background: '#febc2e' }} />
                    <i style={{ background: '#28c840' }} />
                  </span>
                  <span className="code-window__title">
                    <span className="tk-user">hi@niardy</span>
                    <span className="tk-pun">: $ </span>
                    ./deploy
                  </span>
                </div>
                <pre className="code-window__body">
                  <code>
                    {typedSegments.map((seg, i) => (
                      <span key={i} className={seg.cls}>
                        {seg.text}
                      </span>
                    ))}
                  </code>
                  <span className="code-caret" />
                </pre>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM METADATA BAR */}
        <div className="relative z-20 w-full pt-4 border-t-2 border-gray-950 dark:border-[#3d444d] flex flex-col sm:flex-row justify-between items-center gap-4 font-mono text-[10px] sm:text-xs font-black uppercase text-gray-950 dark:text-[#e6edf3]">
          <span className="bg-gray-950 dark:bg-[#21262d] text-white px-2.5 py-0.5 border border-gray-950 dark:border-[#3d444d]">
            001 // PORTFOLIO
          </span>
          <span>BOGOR, INDONESIA • [0x7F]</span>
        </div>
      </div>
    </section>
  );
};
