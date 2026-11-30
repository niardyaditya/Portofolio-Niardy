import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer
      id="footer"
      className="bg-[#111111] text-white border-t-4 border-gray-950 py-8 sm:py-12 px-4 sm:px-6 relative overflow-hidden noise-overlay"
    >
      <div className="absolute right-4 top-4 w-44 h-44 halftone-dots opacity-15 pointer-events-none" />

      <div className="max-w-[98%] xl:max-w-[1500px] 2xl:max-w-[1700px] mx-auto relative z-10 space-y-8">
        {/* TOP HEADER */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-gray-800 pb-4 gap-4 font-mono text-xs uppercase font-bold text-gray-400">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 bg-[#22C55E] rounded-full animate-pulse" />
            <span className="text-white font-black">NIARDY ADITYA RACHMAN // PORTFOLIO</span>
          </div>
          <div className="h-4 w-36 bg-white/20 tech-barcode" />
        </div>

        {/* MAIN FOOTER CONTENT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          <div className="lg:col-span-7 space-y-2">
            <h2 className="font-oswald text-4xl sm:text-6xl md:text-7xl font-bold uppercase tracking-tighter text-white leading-none">
              NIARDY ADITYA <span className="text-[#FF4D8D]">RACHMAN</span>
            </h2>
            <p className="font-mono text-xs text-gray-400 uppercase tracking-wider font-medium max-w-xl">
              Cloud Developer • Web Developer • Video Editor — Bogor, Indonesia
            </p>
          </div>

          <nav aria-label="Footer quick links" className="lg:col-span-5">
            <ul className="flex flex-wrap gap-4 sm:gap-5 justify-start lg:justify-end">
              <li>
                <a
                  href="#works"
                  className="neo-press-btn font-mono text-xs sm:text-sm font-black uppercase bg-white text-gray-950 border-2 border-white px-5 py-2.5 rounded-full shadow-[4px_4px_0px_0px_rgba(0,56,255,1)] hover:bg-[#0038FF] hover:text-white hover:border-[#0038FF] inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>PROJECTS</span>
                  <span className="font-bold">[-&gt;]</span>
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="neo-press-btn font-mono text-xs sm:text-sm font-black uppercase bg-white text-gray-950 border-2 border-white px-5 py-2.5 rounded-full shadow-[4px_4px_0px_0px_rgba(255,77,141,1)] hover:bg-[#FF4D8D] hover:text-white hover:border-[#FF4D8D] inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>EMAIL</span>
                  <span className="font-bold">[-&gt;]</span>
                </a>
              </li>
            </ul>
          </nav>
        </div>

        {/* BOTTOM COPYRIGHT BAR */}
        <div className="pt-4 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-3 font-mono text-[10px] sm:text-xs text-gray-500 font-bold uppercase tracking-widest">
          <p>© 2024 - 2026 NIARDY ADITYA RACHMAN</p>
          <p>Bogor, Indonesia • Cloud, Web &amp; Video</p>
        </div>
      </div>
    </footer>
  );
};
