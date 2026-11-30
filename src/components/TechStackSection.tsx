import React from 'react';
import { PixelFox } from './PixelPets';

interface MarqueeItem {
  name: string;
  iconSrc: string;
}

const ROW_ONE: MarqueeItem[] = [
  { name: 'React', iconSrc: '/icons/marquee/react.svg' },
  { name: 'Cloud / Go', iconSrc: '/icons/marquee/golang.svg' },
  { name: 'TypeScript', iconSrc: '/icons/marquee/typescript.svg' },
  { name: 'Rust', iconSrc: '/icons/marquee/rust.svg' },
  { name: 'C / C++', iconSrc: '/icons/marquee/cpp.svg' },
  { name: 'Docker', iconSrc: '/icons/marquee/docker.svg' },
  { name: 'PostgreSQL', iconSrc: '/icons/marquee/postgresql.svg' },
  { name: 'MongoDB', iconSrc: '/icons/marquee/mongodb.svg' },
  { name: 'Linux', iconSrc: '/icons/marquee/linux.svg' },
  { name: 'AWS', iconSrc: '/icons/marquee/aws.svg' },
];

const ROW_TWO: MarqueeItem[] = [
  { name: 'React', iconSrc: '/icons/marquee/react.svg' },
  { name: 'Bun', iconSrc: '/icons/marquee/bun.svg' },
  { name: 'Node.js', iconSrc: '/icons/marquee/nodejs.svg' },
  { name: 'Next.js', iconSrc: '/icons/marquee/nextjs.svg' },
  { name: 'Astro', iconSrc: '/icons/marquee/astro.svg' },
  { name: 'Elysia.js', iconSrc: '/icons/marquee/elysia.svg' },
  { name: 'Hono.js', iconSrc: '/icons/marquee/hono.svg' },
  { name: 'Tailwind CSS', iconSrc: '/icons/marquee/tailwindcss.svg' },
  { name: 'Cloudflare', iconSrc: '/icons/marquee/cloudflare.svg' },
  { name: 'Premiere Pro', iconSrc: '/icons/marquee/premiere.svg' },
  { name: 'After Effects', iconSrc: '/icons/marquee/aftereffects.svg' },
  { name: 'DaVinci Resolve', iconSrc: '/icons/marquee/davinci.svg' },
  { name: 'Git & GitHub', iconSrc: '/icons/marquee/github.svg' },
];

export const TechStackSection: React.FC = () => {
  return (
    <section
      id="skills"
      className="py-16 md:py-24 bg-[#FAFAFA] dark:bg-[#0d1117] border-t-2 border-gray-950 dark:border-[#3d444d] overflow-hidden relative"
    >
      <div className="max-w-[98%] xl:max-w-[1500px] 2xl:max-w-[1700px] mx-auto px-2 sm:px-6 relative z-10">
        {/* MAIN POSTER FRAME CONTAINER */}
        <div className="relative w-full bg-white dark:bg-[#161b22] border-2 border-gray-950 dark:border-[#3d444d] shadow-[12px_12px_0px_0px_rgba(0,0,0,0.95)] dark:shadow-[8px_8px_0px_0px_rgba(230,237,243,0.22)] p-5 sm:p-8 md:p-12 flex flex-col justify-between overflow-hidden noise-overlay">
          {/* TOP HEADER GRID METADATA BAR */}
          <div className="relative z-10 w-full pb-4 sm:pb-6 border-b-2 border-gray-950 dark:border-[#3d444d] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 font-mono text-xs uppercase font-black text-gray-950 dark:text-[#e6edf3]">
            <div className="flex items-center gap-3">
              <span className="bg-gray-950 dark:bg-[#21262d] text-white px-2.5 py-1 border border-gray-950 dark:border-[#3d444d] font-mono text-xs font-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                003 // TECH ARSENAL
              </span>
            </div>
            <div className="text-left sm:text-right">
              <span className="bg-[#FACC15] text-gray-950 border border-gray-950 px-2.5 py-1 text-[9.5px] font-black uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] rotate-1 inline-block">
                LANGUAGES, FRAMEWORKS &amp; VIDEO SUITE
              </span>
            </div>
          </div>

          {/* TITLE & MARQUEE SECTION */}
          <div className="relative z-10 w-full my-6 sm:my-10 space-y-8">
            <div>
              <h2 className="neo-neon-glitch font-oswald text-4xl sm:text-6xl md:text-7xl font-bold uppercase tracking-tight text-gray-950 dark:text-[#e6edf3] leading-none inline-block">
                TECH STACK <span className="text-[#0038FF]">.</span>
              </h2>
              <p className="font-mono text-xs sm:text-sm text-gray-600 dark:text-[#9aa7b4] font-medium mt-2">
                Hover over an icon to pause the animation and reveal its original colors.
              </p>
            </div>

            {/* MARQUEE STREAMS CONTAINER */}
            <div className="space-y-5 sm:space-y-6 border-2 border-gray-950 dark:border-[#3d444d] bg-[#F4F2EB] dark:bg-[#1c232c] px-3 py-6 sm:px-6 sm:py-8 md:px-8 md:py-10 rounded-3xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:shadow-[6px_6px_0px_0px_rgba(230,237,243,0.22)] relative overflow-visible">
              {/* PIXEL FOX ON TOP LEDGE */}
              <div className="absolute -top-[28px] right-10 z-30 hover:scale-125 transition-transform cursor-pointer">
                <PixelFox />
              </div>

              <div className="corner-ticks z-10 pointer-events-none" />

              {/* MARQUEE ROW 1 (LEFT) */}
              <div className="w-full overflow-hidden flex whitespace-nowrap py-2.5 sm:py-3 marquee-row">
                <div className="flex items-center gap-4 md:gap-6 pr-4 md:pr-6 w-max animate-marquee-left">
                  {[...ROW_ONE, ...ROW_ONE].map((item, idx) => (
                    <div
                      key={`r1-${idx}`}
                      className="flex-shrink-0 flex items-center gap-3 bg-white dark:bg-[#161b22] border-2 border-gray-950 dark:border-[#3d444d] px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:border-[#0038FF] hover:shadow-[6px_6px_0px_0px_rgba(0,56,255,1)] hover:-translate-y-1 transition-all cursor-pointer group"
                    >
                      <img
                        src={item.iconSrc}
                        alt={item.name}
                        className="w-6 h-6 md:w-8 md:h-8 grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-300 object-contain"
                      />
                      <span className="font-oswald text-xl md:text-2xl font-bold uppercase tracking-tight text-gray-950 dark:text-[#e6edf3] group-hover:text-[#0038FF] dark:group-hover:text-[#60a5fa]">
                        {item.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* MARQUEE ROW 2 (RIGHT) */}
              <div className="w-full overflow-hidden flex whitespace-nowrap py-2.5 sm:py-3 marquee-row">
                <div className="flex items-center gap-4 md:gap-6 pr-4 md:pr-6 w-max animate-marquee-right">
                  {[...ROW_TWO, ...ROW_TWO].map((item, idx) => (
                    <div
                      key={`r2-${idx}`}
                      className="flex-shrink-0 flex items-center gap-3 bg-gray-950 dark:bg-[#0d1117] border-2 border-gray-950 dark:border-[#3d444d] px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:border-[#FF5500] hover:shadow-[6px_6px_0px_0px_rgba(255,85,0,1)] hover:-translate-y-1 transition-all cursor-pointer group"
                    >
                      <img
                        src={item.iconSrc}
                        alt={item.name}
                        className="w-6 h-6 md:w-8 md:h-8 grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-300 object-contain"
                      />
                      <span className="font-oswald text-xl md:text-2xl font-bold uppercase tracking-tight text-white group-hover:text-[#FACC15]">
                        {item.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* BOTTOM METADATA BAR */}
          <div className="relative z-10 w-full pt-4 border-t-2 border-gray-950 dark:border-[#3d444d] flex flex-col sm:flex-row justify-between items-center gap-4 font-mono text-[10px] sm:text-xs font-black uppercase text-gray-950 dark:text-[#e6edf3]">
            <span className="bg-gray-950 dark:bg-[#21262d] text-white px-2.5 py-0.5 border border-gray-950 dark:border-[#3d444d]">
              003 // TECH ARSENAL
            </span>
            <span>BOGOR, INDONESIA</span>
          </div>
        </div>
      </div>
    </section>
  );
};
