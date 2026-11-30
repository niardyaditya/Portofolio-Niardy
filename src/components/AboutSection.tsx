import React, { useEffect, useRef, useState } from 'react';
import { PixelCompanion } from './PixelPets';

const DINO_BODY = [
  '............########',
  '...........#########',
  '...........##.######',
  '...........#########',
  '...........#########',
  '...........#####....',
  '...........########.',
  '..........######....',
  '.#.......########...',
  '.#......###########.',
  '.##....############.',
  '.###..###########.#.',
  '.################...',
  '..##############....',
  '...############.....',
  '....##########......',
  '.....########.......',
  '......######........',
];

const LEGS = [
  ['......##..##........', '......##...#........', '......###..##.......'],
  ['......##...##.......', '......#....##.......', '......##...###......'],
  ['......##...##.......', '......##...##.......', '......###..###......'],
];

const CACTUS_SMALL = [
  '..##..',
  '..##..',
  '#.###.',
  '#####.',
  '#####.',
  '..##..',
  '..##..',
  '..##..',
  '..##..',
  '..##..',
];

const CACTUS_TALL = [
  '...##...',
  '...##...',
  '.#.##.#.',
  '.######.',
  '.######.',
  '...##...',
  '...##...',
  '...##...',
  '...##...',
  '...##...',
  '...##...',
  '...##...',
  '...##...',
];

export const AboutSection: React.FC = () => {
  const dinoCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [dinoNight, setDinoNight] = useState(false);
  const [dinoMinimized, setDinoMinimized] = useState(false);
  const jumpTriggerRef = useRef<(() => void) | null>(null);

  const matrixWrapperRef = useRef<HTMLDivElement | null>(null);
  const [matrixCols, setMatrixCols] = useState(40);
  const [tileSize, setTileSize] = useState(14);
  const [eatenCount, setEatenCount] = useState(0);
  const [matrixTiles, setMatrixTiles] = useState<
    Array<{ level: number; eaten: boolean }>
  >([]);
  const [snakeCoords, setSnakeCoords] = useState<Array<{ x: number; y: number }>>([]);

  // Dino Runner Canvas Game Loop
  useEffect(() => {
    if (dinoMinimized) return;
    const canvas = dinoCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = canvas.width;
    const H = canvas.height;
    const PX = 2;
    const groundY = H - 26;
    const dinoX = 34;

    let frame = 0;
    let score = 0;
    let hi = 240;
    const speed = 4.2;
    let jumping = false;
    let dinoY = 0;
    let vy = 0;
    let lastNight = false;
    setDinoNight(false);
    const GRAV = 0.62;
    const JUMP = 10.6;

    interface Obstacle {
      x: number;
      rows: string[];
      w: number;
      h: number;
    }

    const obstacles: Obstacle[] = [];
    const bumps = Array.from({ length: 18 }, (_, i) => ({
      x: i * 36 + Math.random() * 20,
      w: 2 + Math.floor(Math.random() * 6),
      o: Math.floor(Math.random() * 5),
    }));

    const spawn = () => {
      const rows = Math.random() > 0.45 ? CACTUS_TALL : CACTUS_SMALL;
      obstacles.push({
        x: W + 20,
        rows,
        w: rows[0].length * PX,
        h: rows.length * PX,
      });
    };

    const blit = (rows: string[], x: number, y: number, px: number, color: string) => {
      ctx.fillStyle = color;
      for (let r = 0; r < rows.length; r++) {
        const line = rows[r];
        for (let c = 0; c < line.length; c++) {
          if (line[c] === '#') {
            ctx.fillRect(Math.round(x + c * px), Math.round(y + r * px), px, px);
          }
        }
      }
    };

    const pad = (n: number) => String(Math.floor(n)).padStart(5, '0');

    jumpTriggerRef.current = () => {
      if (!jumping) {
        jumping = true;
        vy = JUMP;
      }
    };

    const step = () => {
      frame++;
      if (frame % 5 === 0) {
        score += 1;
        if (score > hi) hi = score;
      }

      const night = Math.floor(score / 120) % 2 === 1;
      if (night !== lastNight) {
        lastNight = night;
        setDinoNight(night);
      }
      const T = night
        ? { bg: '#0d1520', fg: '#e2e8f0', dim: '#475569', score: '#FACC15' }
        : { bg: '#ffffff', fg: '#111827', dim: '#9ca3af', score: '#111827' };

      ctx.fillStyle = T.bg;
      ctx.fillRect(0, 0, W, H);

      // Ground line
      ctx.fillStyle = T.fg;
      ctx.fillRect(0, groundY + 2, W, 2);

      for (let i = 0; i < bumps.length; i++) {
        const bp = bumps[i];
        bp.x -= speed;
        if (bp.x < -12) bp.x = W + Math.random() * 30;
        ctx.fillStyle = T.dim;
        ctx.fillRect(bp.x, groundY + 6 + bp.o, bp.w, 2);
      }

      for (let i = obstacles.length - 1; i >= 0; i--) {
        const ob = obstacles[i];
        ob.x -= speed;
        blit(ob.rows, ob.x, groundY + 2 - ob.h, PX, T.fg);
        if (ob.x + ob.w < -10) obstacles.splice(i, 1);
      }

      const last = obstacles[obstacles.length - 1];
      if (!last || last.x < W - (170 + Math.random() * 190)) {
        spawn();
      }

      if (!jumping) {
        for (let i = 0; i < obstacles.length; i++) {
          const d = obstacles[i].x - (dinoX + 20 * PX);
          if (d > 0 && d < 34 + speed * 9) {
            jumping = true;
            vy = JUMP;
            break;
          }
        }
      }

      if (jumping) {
        dinoY += vy;
        vy -= GRAV;
        if (dinoY <= 0) {
          dinoY = 0;
          vy = 0;
          jumping = false;
        }
      }

      const bodyH = DINO_BODY.length * PX;
      const legsH = LEGS[0].length * PX;
      const dy = groundY + 2 - (bodyH + legsH) - dinoY;
      blit(DINO_BODY, dinoX, dy, PX, T.fg);
      const legFrame = jumping ? 2 : Math.floor(frame / 6) % 2;
      blit(LEGS[legFrame], dinoX, dy + bodyH, PX, T.fg);

      // Eye
      ctx.fillStyle = T.bg;
      ctx.fillRect(dinoX + 15 * PX, dy + 2 * PX, PX, PX);

      // Score
      ctx.fillStyle = T.score;
      ctx.font =
        'bold 13px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';
      ctx.textAlign = 'right';
      ctx.fillText(`HI ${pad(hi)}  ${pad(score)}`, W - 16, 26);
      ctx.textAlign = 'left';
    };

    let rafId = 0;
    let lastT = 0;
    let accT = 0;
    const STEP = 1000 / 60;

    const loop = (now: number) => {
      if (!lastT) lastT = now;
      let dt = now - lastT;
      lastT = now;
      if (dt > 200) dt = 200;
      accT += dt;
      let guard = 0;
      while (accT >= STEP && guard < 5) {
        step();
        accT -= STEP;
        guard++;
      }
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [dinoMinimized]);

  // GitHub Activity Matrix + Snake Setup
  useEffect(() => {
    const computeSize = () => {
      const wrap = matrixWrapperRef.current;
      if (!wrap) return;
      const avail = Math.max(180, wrap.clientWidth - 16);
      const cols = Math.max(14, Math.min(52, Math.floor(avail / 16)));
      const tile = Math.max(8, Math.min(16, Math.floor((avail - (cols - 1) * 2) / cols)));
      setMatrixCols(cols);
      setTileSize(tile);
    };

    computeSize();
    window.addEventListener('resize', computeSize);
    return () => window.removeEventListener('resize', computeSize);
  }, []);

  useEffect(() => {
    const rows = 7;
    const total = matrixCols * rows;
    const initialTiles = Array.from({ length: total }, () => {
      const r = Math.random();
      const level = r > 0.92 ? 4 : r > 0.78 ? 3 : r > 0.55 ? 2 : r > 0.25 ? 1 : 0;
      return { level, eaten: false };
    });

    const initialSnake = Array.from({ length: 6 }, (_, i) => ({
      x: Math.max(0, Math.floor(matrixCols / 4) - i),
      y: 3,
    }));

    setMatrixTiles(initialTiles);
    setSnakeCoords(initialSnake);
    setEatenCount(0);

    let currentSnake = initialSnake;
    const currentTiles = initialTiles.map((t) => ({ ...t }));
    const DIRS = [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ];

    const timer = setInterval(() => {
      const head = currentSnake[0];
      const neck = currentSnake[1];
      const tail = currentSnake[currentSnake.length - 1];

      const options = DIRS.filter(([dx, dy]) => {
        const nx = head.x + dx;
        const ny = head.y + dy;
        if (
          (neck && nx === neck.x && ny === neck.y) ||
          nx < 0 ||
          ny < 0 ||
          nx >= matrixCols ||
          ny >= rows
        ) {
          return false;
        }
        const hitsBody = currentSnake.some(
          (seg, idx) => idx < currentSnake.length - 1 && seg.x === nx && seg.y === ny
        );
        return !hitsBody || (nx === tail.x && ny === tail.y);
      });

      if (!options.length) {
        currentSnake = Array.from({ length: 6 }, (_, i) => ({
          x: Math.max(0, Math.floor(matrixCols / 4) - i),
          y: 3,
        }));
        currentTiles.forEach((t) => (t.eaten = false));
        setMatrixTiles(currentTiles.map((t) => ({ ...t })));
        setSnakeCoords(currentSnake);
        setEatenCount(0);
        return;
      }

      const pick = options[Math.floor(Math.random() * options.length)];
      const nx = head.x + pick[0];
      const ny = head.y + pick[1];
      const ni = ny * matrixCols + nx;

      if (currentTiles[ni] && !currentTiles[ni].eaten) {
        currentTiles[ni].eaten = true;
        setEatenCount((c) => c + 1);
        setMatrixTiles(currentTiles.map((t) => ({ ...t })));
      }

      currentSnake = [{ x: nx, y: ny }, ...currentSnake.slice(0, -1)];
      setSnakeCoords([...currentSnake]);
    }, 115);

    return () => clearInterval(timer);
  }, [matrixCols]);

  const LEVEL_COLORS = ['#ebedf0', '#9be9a8', '#40c463', '#30a14e', '#216e39'];

  return (
    <section
      id="about"
      className="py-16 md:py-24 bg-[#FAFAFA] dark:bg-[#0d1117] border-t-2 border-gray-950 dark:border-[#3d444d] relative overflow-hidden grid-blueprint-bg"
    >
      <div className="max-w-[98%] xl:max-w-[1500px] 2xl:max-w-[1700px] mx-auto px-2 sm:px-6 relative z-10">
        {/* MAIN POSTER FRAME CONTAINER */}
        <div className="relative w-full bg-white dark:bg-[#161b22] border-2 border-gray-950 dark:border-[#3d444d] shadow-[12px_12px_0px_0px_rgba(0,0,0,0.95)] dark:shadow-[8px_8px_0px_0px_rgba(230,237,243,0.22)] p-5 sm:p-8 md:p-12 flex flex-col justify-between overflow-hidden noise-overlay">
          {/* TOP HEADER GRID METADATA BAR */}
          <div className="relative z-10 w-full pb-4 sm:pb-6 border-b-2 border-gray-950 dark:border-[#3d444d] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 font-mono text-xs uppercase font-black text-gray-950 dark:text-[#e6edf3]">
            <div className="flex items-center gap-3">
              <span className="bg-gray-950 dark:bg-[#21262d] text-white px-2.5 py-1 border border-gray-950 dark:border-[#3d444d] font-mono text-xs font-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                SYSTEM // OVERVIEW
              </span>
            </div>
            <div className="text-left sm:text-right">
              <span className="bg-[#FACC15] text-gray-950 border border-gray-950 px-2.5 py-1 text-[9.5px] font-black uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] rotate-1 inline-block">
                PROFILE &amp; EXPERIMENTS
              </span>
            </div>
          </div>

          <div className="relative z-10 w-full my-6 sm:my-10 space-y-6 sm:space-y-8">
            {/* TOP FULL-WIDTH HERO BIO BANNER */}
            <div className="w-full bg-[#F4F2EB] dark:bg-[#1c232c] border-2 border-gray-950 dark:border-[#3d444d] border-l-8 border-l-[#FACC15] rounded-3xl p-6 sm:p-10 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[6px_6px_0px_0px_rgba(230,237,243,0.22)] hover:shadow-[14px_14px_0px_0px_rgba(0,0,0,1)] transition-all relative overflow-visible">
              {/* ANIMATED PET ON LEDGE */}
              <div className="absolute -top-[30px] right-12 z-30 hover:scale-125 transition-transform cursor-pointer">
                <PixelCompanion />
              </div>

              {/* HALFTONE DOT MATRIX ACCENT */}
              <div className="absolute right-4 top-4 w-32 h-32 halftone-dots opacity-20 pointer-events-none overflow-hidden rounded-3xl" />

              {/* CORNER FRAME TICKS */}
              <div className="corner-ticks z-10" />

              <div className="space-y-4 relative z-10">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="bg-[#0038FF] text-white font-mono text-[9.5px] font-black uppercase px-2.5 py-0.5 border border-gray-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                    002 // ABOUT ME
                  </span>
                  <span className="bg-white dark:bg-[#161b22] text-gray-950 dark:text-[#e6edf3] font-mono text-[9.5px] font-bold uppercase px-2.5 py-0.5 border border-gray-950 dark:border-[#3d444d]">
                    BOGOR, INDONESIA
                  </span>
                </div>

                <h3 className="font-oswald text-3xl sm:text-5xl md:text-6xl font-bold uppercase tracking-tight text-gray-950 dark:text-[#e6edf3] leading-none">
                  NIARDY ADITYA RACHMAN
                  <span className="font-mono text-xl sm:text-2xl text-[#FF4D8D] font-bold ml-2">
                    .dev
                  </span>
                </h3>

                {/* EXACT ABOUT ME BIO COPY REQUESTED */}
                <p className="font-mono text-xs sm:text-sm text-gray-900 dark:text-[#c9d1d9] leading-relaxed font-medium max-w-4xl">
                  <strong className="font-black text-gray-950 dark:text-white">
                    Cloud Developer, Web Developer &amp; Video Editor
                  </strong>{' '}
                  focused on building{' '}
                  <strong className="bg-[#A7F3D0] border border-gray-950 px-1.5 py-0.5 text-gray-950 font-bold">
                    scalable cloud infrastructure
                  </strong>
                  , developing{' '}
                  <strong className="text-[#0038FF] dark:text-[#60a5fa] font-bold">
                    modern and responsive web applications
                  </strong>
                  , creating reliable backend systems, and producing engaging visual content through{' '}
                  <strong className="bg-[#FACC15] border border-gray-950 px-1.5 py-0.5 text-gray-950 font-bold">
                    professional video editing
                  </strong>
                  .
                </p>
              </div>
            </div>

            {/* MIDDLE ROW: DINO GAME (SPAN 5) + PINK CALLOUT CARD (SPAN 7) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
              {/* PANEL 1: RETRO DINO RUNNER */}
              <div className="lg:col-span-5 bg-white dark:bg-[#161b22] border-2 border-gray-950 dark:border-[#3d444d] border-t-4 border-t-[#22C55E] rounded-3xl p-5 sm:p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[6px_6px_0px_0px_rgba(230,237,243,0.22)] hover:-translate-y-1 transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between border-b-2 border-gray-900 dark:border-[#3d444d] pb-2 mb-3">
                    <span className="font-mono text-[9px] font-black text-gray-950 dark:text-[#e6edf3] uppercase">
                      [01] DINO_GAME.EXE
                    </span>
                    <span className="font-mono text-[9px] font-bold text-gray-500 dark:text-[#9aa7b4]">
                      AUTOPLAY · TAP TO JUMP
                    </span>
                  </div>

                  <div className="relative bg-white dark:bg-[#0d1117] border-2 border-gray-950 dark:border-[#3d444d] rounded-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] select-none overflow-hidden">
                    {/* RETRO WINDOW TITLE BAR */}
                    <div className="bg-gray-950 text-white px-3 py-2 border-b-2 border-gray-950 flex items-center justify-between font-mono text-xs font-bold uppercase">
                      <span className="text-white font-mono text-[11px] font-black tracking-wider">
                        dino_runner.exe
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setDinoMinimized((m) => !m)}
                          aria-label="Minimize"
                          className="w-5 h-5 bg-[#F4F2EB] text-gray-950 border border-gray-950 font-mono text-[10px] font-black flex items-center justify-center rounded hover:bg-gray-200 cursor-pointer"
                        >
                          _
                        </button>
                        <button
                          type="button"
                          onClick={() => setDinoMinimized(false)}
                          aria-label="Maximize"
                          className="w-5 h-5 bg-[#F4F2EB] text-gray-950 border border-gray-950 font-mono text-[10px] font-black flex items-center justify-center rounded hover:bg-gray-200 cursor-pointer"
                        >
                          □
                        </button>
                        <button
                          type="button"
                          onClick={() => setDinoMinimized((m) => !m)}
                          aria-label="Close"
                          className="w-5 h-5 bg-[#FF4D8D] text-white border border-gray-950 font-mono text-[10px] font-black flex items-center justify-center rounded hover:bg-red-600 cursor-pointer"
                        >
                          ✕
                        </button>
                      </div>
                    </div>

                    {!dinoMinimized ? (
                      <div className="p-3 sm:p-4 bg-white dark:bg-[#161b22]">
                        <div className="flex flex-wrap justify-between items-center border-b-2 border-gray-950 dark:border-[#3d444d] pb-2 mb-3 font-mono text-[10px] font-black uppercase gap-2">
                          <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse" />
                            <span className="text-gray-950 dark:text-[#e6edf3]">
                              DINO_RUNNER // AUTO_PILOT
                            </span>
                          </div>
                          <span className="bg-gray-950 text-white px-2 py-0.5 text-[8.5px] font-bold tracking-wider rounded border border-gray-950">
                            {dinoNight ? 'NIGHT_MODE' : 'DAY_MODE'}
                          </span>
                        </div>

                        <div
                          onClick={() => jumpTriggerRef.current?.()}
                          className="relative w-full h-40 sm:h-44 border-2 border-gray-950 dark:border-[#3d444d] rounded-xl overflow-hidden bg-[#F4F2EB] p-1 shadow-inner cursor-pointer"
                          title="Click to jump!"
                        >
                          <div className="w-full h-full rounded-lg overflow-hidden relative bg-white border border-gray-950">
                            <canvas
                              ref={dinoCanvasRef}
                              className="w-full h-full block"
                              width={540}
                              height={172}
                            />
                          </div>
                        </div>

                        <div className="mt-3 flex flex-wrap justify-between items-center font-mono text-[9px] text-gray-900 dark:text-[#9aa7b4] font-bold uppercase border-t-2 border-gray-950 dark:border-[#3d444d] pt-2 gap-2">
                          <span>SYS_STATUS: 200 OK</span>
                          <span className="bg-[#0038FF] text-white px-2.5 py-0.5 font-black rounded border border-gray-950 shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)]">
                            AUTO_PILOT // ACTIVE
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className="p-6 text-center font-mono text-xs text-gray-600 dark:text-[#9aa7b4]">
                        Window minimized. Click □ to restore dino_runner.exe.
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* PANEL 2: PINK CALLOUT CARD */}
              <div className="lg:col-span-7 bg-[#FF4D8D] text-white border-2 border-gray-950 rounded-3xl p-5 sm:p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[6px_6px_0px_0px_rgba(230,237,243,0.22)] hover:-translate-y-1 transition-all flex flex-col justify-between relative overflow-hidden">
                <div className="absolute right-2 top-2 w-28 h-28 halftone-dots opacity-20 pointer-events-none" />
                <div className="corner-ticks z-10" />

                <div className="relative z-10">
                  <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
                    <span className="font-mono text-[9px] font-black uppercase tracking-widest bg-black text-white px-2.5 py-0.5 border border-white/30">
                      STATUS // OPPORTUNITIES
                    </span>
                    <span className="bg-[#FACC15] text-gray-950 font-oswald text-[9.5px] sm:text-xs font-black uppercase px-2.5 py-0.5 sm:px-3 sm:py-1 border-[1.5px] border-gray-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] rotate-3">
                      GROW WITH ME!
                    </span>
                  </div>

                  <h4 className="font-oswald text-2xl sm:text-4xl md:text-5xl font-bold uppercase tracking-tight mt-2 mb-3 text-white">
                    OPEN FOR FREELANCE &amp; PROJECTS
                  </h4>

                  <p className="font-mono text-xs sm:text-sm text-white/95 leading-relaxed font-bold max-w-xl">
                    Available for freelance opportunities, cloud development, web development, video
                    editing, and creative digital projects. Open to collaborations and innovative
                    ideas. Let&apos;s build and create something exceptional together!
                  </p>
                </div>

                <div className="relative z-10 mt-6 pt-4 border-t-2 border-white/30 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                  <div className="relative group cursor-pointer w-full sm:w-auto text-center">
                    <div className="bg-[#22C55E] text-gray-950 border-2 border-gray-950 px-3.5 py-2 rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] -rotate-1 sm:-rotate-3 group-hover:rotate-0 transition-all flex items-center justify-center">
                      <span className="font-oswald text-xs sm:text-sm font-black uppercase tracking-wider text-gray-950">
                        AVAILABLE FOR HIRE
                      </span>
                    </div>
                  </div>
                  <a
                    href="#contact"
                    className="font-mono text-xs sm:text-sm font-bold bg-white text-gray-950 border-2 border-gray-950 px-6 py-2.5 rounded-full shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:bg-black hover:text-white transition-all inline-flex items-center justify-center gap-2 w-full sm:w-auto text-center whitespace-nowrap"
                  >
                    <span>LET&apos;S CONNECT</span>
                    <span>[-&gt;]</span>
                  </a>
                </div>
              </div>
            </div>

            {/* BOTTOM FULL-WIDTH ROW: GITHUB SNAKE EATER MATRIX */}
            <div className="w-full bg-white dark:bg-[#161b22] border-2 border-gray-950 dark:border-[#3d444d] border-t-4 border-t-[#0038FF] rounded-3xl p-4 sm:p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[6px_6px_0px_0px_rgba(230,237,243,0.22)] hover:-translate-y-1 transition-all">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-gray-900 dark:border-[#3d444d] pb-3 mb-4">
                <span className="font-mono text-[9.5px] sm:text-[10px] font-black text-gray-950 dark:text-[#e6edf3] uppercase tracking-wider">
                  [02] GITHUB_ACTIVITY_MATRIX
                </span>
                <span className="font-mono text-[9px] font-bold bg-[#0038FF] text-white px-2 py-0.5 border border-gray-950 shrink-0">
                  52_WEEKS
                </span>
              </div>

              <div className="bg-white dark:bg-[#0d1117] border-2 border-gray-900 dark:border-[#3d444d] p-2.5 sm:p-4 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] select-none relative overflow-hidden">
                <div className="flex flex-wrap justify-between items-center border-b-2 border-gray-900 dark:border-[#3d444d] pb-2 mb-3 font-mono text-[9.5px] sm:text-[10px] font-black uppercase gap-1.5">
                  <div className="flex items-center gap-1.5 overflow-hidden">
                    <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse shrink-0" />
                    <span className="text-gray-950 dark:text-[#e6edf3] truncate">
                      GITHUB.MATRIX // SNAKE
                    </span>
                  </div>
                  <span className="bg-gray-950 text-white px-2 py-0.5 text-[8px] sm:text-[8.5px] font-bold tracking-wider shrink-0">
                    EATING_DOTS
                  </span>
                </div>

                <div
                  ref={matrixWrapperRef}
                  className="relative w-full border-2 border-gray-900 dark:border-[#3d444d] p-2 sm:p-3 bg-[#F4F2EB] dark:bg-[#161b22] overflow-hidden flex justify-center items-center"
                >
                  <div
                    className="inline-grid relative"
                    style={{
                      gridTemplateColumns: `repeat(${matrixCols}, ${tileSize}px)`,
                      gap: '2px',
                    }}
                  >
                    {matrixTiles.map((tile, idx) => {
                      const x = idx % matrixCols;
                      const y = Math.floor(idx / matrixCols);
                      const snakePos = snakeCoords.findIndex((s) => s.x === x && s.y === y);
                      let bg = tile.eaten ? LEVEL_COLORS[0] : LEVEL_COLORS[tile.level];
                      let opacity = tile.eaten ? 0.45 : 1;
                      let scale = '';
                      if (snakePos === 0) {
                        bg = '#FF4D8D';
                        opacity = 1;
                        scale = 'scale(1.15)';
                      } else if (snakePos > 0) {
                        bg = '#0038FF';
                        opacity = 1;
                      }
                      return (
                        <div
                          key={idx}
                          style={{
                            width: `${tileSize}px`,
                            height: `${tileSize}px`,
                            background: bg,
                            opacity,
                            transform: scale,
                            borderRadius: '2px',
                            transition: 'background-color 120ms ease',
                          }}
                        />
                      );
                    })}
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap justify-between items-center font-mono text-[9px] font-bold uppercase text-gray-800 dark:text-[#9aa7b4]">
                  <span>CONTRIBUTION FEED // NIARDY</span>
                  <span className="text-emerald-700 dark:text-emerald-400 font-black tabular-nums">
                    {String(eatenCount).padStart(3, '0')} DOTS
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* BOTTOM METADATA BAR */}
          <div className="relative z-10 w-full pt-4 border-t-2 border-gray-950 dark:border-[#3d444d] flex flex-col sm:flex-row justify-between items-center gap-4 font-mono text-[10px] sm:text-xs font-black uppercase text-gray-950 dark:text-[#e6edf3]">
            <span className="bg-gray-950 dark:bg-[#21262d] text-white px-2.5 py-0.5 border border-gray-950 dark:border-[#3d444d]">
              002 // ABOUT SPEC
            </span>
            <span>BOGOR, INDONESIA</span>
          </div>
        </div>
      </div>
    </section>
  );
};
