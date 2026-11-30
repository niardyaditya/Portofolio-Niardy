import React from 'react';

interface LogCard {
  badge: string;
  badgeColor: string;
  index: string;
  eyebrow: string;
  title: string;
  desc: string;
}

const LOG_CARDS: LogCard[] = [
  {
    badge: 'STUDY',
    badgeColor: 'bg-[#FF4D8D] text-white',
    index: '§01/04',
    eyebrow: 'Networking & Systems',
    title: 'Network Infrastructure',
    desc: 'Designing resilient network infrastructure, routing, VPN tunnels, firewall hardening, and scalable cloud automation.',
  },
  {
    badge: 'GAMING',
    badgeColor: 'bg-[#0038FF] text-white',
    index: '§02/04',
    eyebrow: 'Gaming',
    title: 'ML & Roblox',
    desc: 'Competitive Mobile Legends strategy, teamwork, and creative Roblox sessions to unwind and recharge.',
  },
  {
    badge: 'FILM',
    badgeColor: 'bg-[#22C55E] text-gray-950',
    index: '§03/04',
    eyebrow: 'Entertainment & Visuals',
    title: 'Cinema & Storytelling',
    desc: 'Exploring films, series, pacing, and color grading references that inspire my video editing projects.',
  },
  {
    badge: 'MUSIC',
    badgeColor: 'bg-[#FF5500] text-white',
    index: '§04/04',
    eyebrow: 'Music / Focus',
    title: 'Play Music',
    desc: 'Energetic EDM and synth playlists that keep momentum sharp while coding, deploying, and editing videos.',
  },
];

export const LifeLogsSection: React.FC = () => {
  return (
    <section
      id="lifelogs"
      className="py-16 md:py-24 bg-[#FAFAFA] dark:bg-[#0d1117] border-t-2 border-gray-950 dark:border-[#3d444d] overflow-hidden relative"
    >
      <div className="max-w-[98%] xl:max-w-[1500px] 2xl:max-w-[1700px] mx-auto px-2 sm:px-6 relative z-10">
        <div className="relative w-full bg-white dark:bg-[#161b22] border-2 border-gray-950 dark:border-[#3d444d] shadow-[12px_12px_0px_0px_rgba(0,0,0,0.95)] dark:shadow-[8px_8px_0px_0px_rgba(230,237,243,0.22)] p-5 sm:p-8 md:p-12 flex flex-col justify-between overflow-hidden noise-overlay">
          {/* TOP HEADER */}
          <div className="relative z-10 w-full pb-4 sm:pb-6 border-b-2 border-gray-950 dark:border-[#3d444d] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 font-mono text-xs uppercase font-black text-gray-950 dark:text-[#e6edf3]">
            <div className="flex items-center gap-3">
              <span className="bg-gray-950 dark:bg-[#21262d] text-white px-2.5 py-1 border border-gray-950 dark:border-[#3d444d] font-mono text-xs font-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                007 // PERSONAL INTERESTS
              </span>
            </div>
            <div className="text-left sm:text-right">
              <span className="bg-[#FACC15] text-gray-950 border border-gray-950 px-2.5 py-1 text-[9.5px] font-black uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] rotate-1 inline-block">
                CASUAL &amp; HOBBY INTERESTS
              </span>
            </div>
          </div>

          {/* TITLE & GRID */}
          <div className="relative z-10 w-full my-6 sm:my-10 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b-2 border-gray-950 dark:border-[#3d444d] pb-6">
              <div>
                <h2 className="neo-neon-glitch font-oswald text-5xl sm:text-7xl md:text-8xl font-bold uppercase tracking-tighter text-gray-950 dark:text-[#e6edf3] leading-none inline-block">
                  LIFE LOGS <span className="text-[#FF4D8D]">.</span>
                </h2>
              </div>
              <div className="font-mono text-xs text-gray-800 dark:text-[#9aa7b4] max-w-md">
                <p className="font-bold border-l-4 border-gray-900 dark:border-[#FF4D8D] pl-3 leading-relaxed">
                  A glimpse into my interests beyond software development &amp; video production.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {LOG_CARDS.map((card) => (
                <div
                  key={card.index}
                  className="bg-white dark:bg-[#1c232c] border-2 border-gray-950 dark:border-[#3d444d] rounded-3xl p-6 sm:p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[6px_6px_0px_0px_rgba(230,237,243,0.22)] hover:shadow-[14px_14px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-all flex flex-col justify-between relative overflow-hidden group"
                >
                  <div className="absolute right-4 top-4 w-16 h-16 halftone-dots opacity-20 pointer-events-none" />
                  <div className="corner-ticks" />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between border-b-2 border-gray-900 dark:border-[#3d444d] pb-3 mb-5">
                      <span
                        className={`font-mono text-[9.5px] font-black uppercase ${card.badgeColor} px-3 py-1 rounded-full border border-gray-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]`}
                      >
                        {card.badge}
                      </span>
                      <span className="font-mono text-xs font-black text-gray-900 dark:text-[#e6edf3] tracking-wider">
                        {card.index}
                      </span>
                    </div>

                    <p className="font-mono text-[9.5px] text-gray-500 dark:text-[#9aa7b4] font-bold uppercase tracking-wider mb-1">
                      {card.eyebrow}
                    </p>
                    <h3 className="font-oswald text-2xl sm:text-3xl font-bold text-gray-950 dark:text-[#e6edf3] uppercase tracking-tight mb-3">
                      {card.title}
                    </h3>
                    <p className="font-mono text-xs sm:text-sm text-gray-800 dark:text-[#c9d1d9] leading-relaxed font-medium">
                      {card.desc}
                    </p>
                  </div>

                  <div className="relative z-10 mt-6 pt-3 border-t-2 border-gray-950 dark:border-[#3d444d] flex justify-between items-center font-mono text-[9px] text-gray-600 dark:text-[#9aa7b4] font-bold uppercase">
                    <span className="bg-[#F4F2EB] dark:bg-[#161b22] px-2 py-0.5 border border-gray-300 dark:border-[#3d444d]">
                      LOGGED
                    </span>
                    <span className="text-gray-950 dark:text-[#e6edf3]">niardy//logs</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* BOTTOM METADATA BAR */}
          <div className="relative z-10 w-full pt-4 border-t-2 border-gray-950 dark:border-[#3d444d] flex flex-col sm:flex-row justify-between items-center gap-4 font-mono text-[10px] sm:text-xs font-black uppercase text-gray-950 dark:text-[#e6edf3]">
            <span className="bg-gray-950 dark:bg-[#21262d] text-white px-2.5 py-0.5 border border-gray-950 dark:border-[#3d444d]">
              007 // PERSONAL INTERESTS
            </span>
            <span>BOGOR, INDONESIA</span>
          </div>
        </div>
      </div>
    </section>
  );
};
