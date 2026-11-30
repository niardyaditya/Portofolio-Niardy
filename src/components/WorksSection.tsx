import React, { useState } from 'react';

interface WorkItem {
  id: string;
  no: string;
  flag: string;
  flagType: 'live' | 'soon';
  kind: string;
  name: string;
  desc: string;
  tags: string[];
  urlLabel: string;
  liveUrl: string;
  image: string;
  overlayArt?: {
    planet: string;
    mascot: string;
    sparkles: string;
  };
  highlights: string[];
}

const WORKS: WorkItem[] = [
  {
    id: 'jalanyuk-travel',
    no: '01',
    flag: 'LIVE',
    flagType: 'live',
    kind: 'Platform Perjalanan & Ekspedisi Alam',
    name: 'JALANYUK',
    desc: 'Platform kurasi perjalanan alam autentik, eco-luxury tour, dan petualangan Phinisi liveaboard ke destinasi ikonik seperti Raja Ampat, Labuan Bajo, Bromo, hingga Sumba dengan dukungan dark mode.',
    tags: ['React', 'Tailwind CSS', 'Dark Mode', 'Travel Web'],
    urlLabel: 'jalanyuk-travel.vercel.app',
    liveUrl: 'https://jalanyuk-travel.vercel.app',
    image: '/assets/projects/jalanyuk-cover.jpg',
    highlights: [
      'Kurasi destinasi alam unggulan Indonesia & mancanegara: Raja Ampat Misool & Pianemo, Labuan Bajo, Bromo, Sumba, Bali, Dolomites, hingga Kyoto',
      'Halaman detail ekspedisi lengkap dengan galeri spot wisata, durasi trip, tipe perjalanan (Phinisi Liveaboard), dan estimasi biaya per orang',
      'Desain responsif dengan animasi interaktif, dukungan tema Light & Dark Mode persisten, serta performa tinggi',
    ],
  },
  {
    id: 'codeplanet-kids',
    no: '02',
    flag: 'LIVE',
    flagType: 'live',
    kind: 'EdTech Petualangan Coding Anak SD',
    name: 'CODEPLANET KIDS',
    desc: 'Platform belajar coding interaktif berbahasa Indonesia untuk anak SD. Siswa menjelajahi planet digital, menyusun blok perintah Coding Quest, mengumpulkan XP & badge, dan dibantu Bito si robot mentor AI.',
    tags: ['Next.js', 'React', 'AI Mentor', 'Gamified Learning'],
    urlLabel: 'codeplanet-kids.vercel.app',
    liveUrl: 'https://codeplanet-kids.vercel.app',
    image: '/assets/projects/codeplanet-bg.webp',
    overlayArt: {
      planet: '/assets/projects/codeplanet-planet.svg',
      mascot: '/assets/projects/codeplanet-bito.svg',
      sparkles: '/assets/projects/codeplanet-sparkles.svg',
    },
    highlights: [
      'Bito AI Mentor: membantu anak belajar berpikir logis dengan memberi petunjuk bertahap, bukan langsung memberi jawaban akhir',
      'Coding Quest & Peta Planet Digital (Planet Urutan, Planet Loop, dan misi luar angkasa) dengan blok perintah visual interaktif',
      'Sistem gamifikasi anak lengkap: Level & XP tracker, pilihan karakter Explorer, koleksi bintang, badge, serta sertifikat pencapaian',
    ],
  },
];

export const WorksSection: React.FC = () => {
  const [selectedWork, setSelectedWork] = useState<WorkItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  React.useEffect(() => {
    if (!selectedWork) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedWork(null);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [selectedWork]);

  return (
    <section
      id="works"
      className="py-16 md:py-24 bg-[#FAFAFA] dark:bg-[#0d1117] border-t-2 border-gray-950 dark:border-[#3d444d] overflow-hidden relative grid-blueprint-bg"
    >
      <div className="max-w-[98%] xl:max-w-[1500px] 2xl:max-w-[1700px] mx-auto px-2 sm:px-6 relative z-10">
        <div className="relative w-full bg-white dark:bg-[#161b22] border-2 border-gray-950 dark:border-[#3d444d] shadow-[12px_12px_0px_0px_rgba(0,0,0,0.95)] dark:shadow-[8px_8px_0px_0px_rgba(230,237,243,0.22)] p-5 sm:p-8 md:p-12 flex flex-col justify-between overflow-hidden noise-overlay">
          {/* TOP HEADER */}
          <div className="relative z-10 w-full pb-4 sm:pb-6 border-b-2 border-gray-950 dark:border-[#3d444d] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 font-mono text-xs uppercase font-black text-gray-950 dark:text-[#e6edf3]">
            <div className="flex items-center gap-3">
              <span className="bg-gray-950 dark:bg-[#21262d] text-white px-2.5 py-1 border border-gray-950 dark:border-[#3d444d] font-mono text-xs font-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                005 // PROJECTS
              </span>
            </div>
            <div className="text-left sm:text-right">
              <span className="bg-[#0038FF] text-white border border-gray-950 px-2.5 py-1 text-[9.5px] font-black uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] -rotate-1 inline-block">
                LIVE DEPLOYED WEB APPS
              </span>
            </div>
          </div>

          {/* TITLE + GRID */}
          <div className="relative z-10 w-full my-6 sm:my-10 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b-2 border-gray-950 dark:border-[#3d444d] pb-6">
              <div>
                <h2 className="font-oswald text-5xl sm:text-7xl md:text-8xl font-bold uppercase tracking-tighter text-gray-950 dark:text-[#e6edf3] leading-none inline-block">
                  PROJECT<span className="text-[#0038FF]">.</span>
                </h2>
                <p className="mt-3 font-mono text-xs sm:text-sm text-gray-800 dark:text-[#9aa7b4] leading-relaxed font-medium">
                  Live web applications I built and deployed &mdash; click Inspect to explore
                  features or open the live site directly via View.
                </p>
              </div>
              <div className="shrink-0">
                <span className="font-mono text-[10px] font-black uppercase bg-[#FACC15] text-gray-950 border border-gray-950 px-3 py-1.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] rotate-1 inline-block">
                  02 ENTRIES
                </span>
              </div>
            </div>

            <div className="ax-works__grid">
              {WORKS.map((work) => (
                <article key={work.id} className="ax-work">
                  <button
                    type="button"
                    onClick={() => setSelectedWork(work)}
                    className="ax-work__thumb group text-left w-full cursor-pointer"
                    aria-label={`Inspect ${work.name}`}
                  >
                    {!failedImages[work.id] ? (
                      <div className="relative w-full h-[220px] sm:h-[250px] overflow-hidden">
                        <img
                          className="ax-work__shot !h-full"
                          src={work.image}
                          alt={work.name}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [work.id]: true }))
                          }
                        />
                        {work.overlayArt && (
                          <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                            <img
                              src={work.overlayArt.planet}
                              alt=""
                              className="absolute left-5 bottom-4 w-20 h-20 sm:w-24 sm:h-24 opacity-95 drop-shadow-[0_6px_14px_rgba(0,0,0,0.45)]"
                            />
                            <img
                              src={work.overlayArt.mascot}
                              alt="Bito AI Robot"
                              className="relative z-10 h-[78%] w-auto object-contain drop-shadow-[0_10px_24px_rgba(0,0,0,0.55)] group-hover:scale-105 transition-transform"
                            />
                            <img
                              src={work.overlayArt.sparkles}
                              alt=""
                              className="absolute right-8 top-8 w-10 h-10 opacity-95"
                            />
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="ax-work__shot bg-gradient-to-br from-[#0d1520] to-[#0038FF] flex items-center justify-center">
                        <span className="font-oswald text-2xl font-bold text-white uppercase">
                          {work.name}
                        </span>
                      </div>
                    )}
                    <span
                      className={`ax-work__flag ${
                        work.flagType === 'live' ? 'ax-work__flag--live' : 'ax-work__flag--soon'
                      }`}
                    >
                      {work.flag}
                    </span>
                    <span className="ax-work__no">{work.no}</span>
                  </button>

                  <div className="ax-work__body">
                    <div>
                      <p className="ax-work__kind">{work.kind}</p>
                      <h3 className="ax-work__name">{work.name}</h3>
                      <p className="ax-work__desc">{work.desc}</p>
                      <div className="ax-work__tags">
                        {work.tags.map((tag) => (
                          <span key={tag} className="ax-work__tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="ax-work__foot">
                      <a
                        href={work.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ax-work__url hover:text-[#0038FF] dark:hover:text-[#60a5fa] transition-colors"
                      >
                        {work.urlLabel} ↗
                      </a>
                      <button
                        type="button"
                        onClick={() => setSelectedWork(work)}
                        className="ax-work__cta"
                      >
                        Inspect ↗
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* FOOTER BAR */}
          <div className="relative z-10 w-full pt-4 mt-8 border-t-2 border-gray-950 dark:border-[#3d444d] flex flex-col sm:flex-row justify-between items-center gap-4 font-mono text-[10px] sm:text-xs font-black uppercase text-gray-950 dark:text-[#e6edf3]">
            <span className="bg-gray-950 dark:bg-[#21262d] text-white px-2.5 py-0.5 border border-gray-950 dark:border-[#3d444d]">
              005 // PROJECTS
            </span>
            <span>BOGOR, INDONESIA</span>
          </div>
        </div>
      </div>

      {/* PROJECT DETAIL MODAL */}
      {selectedWork && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedWork(null);
          }}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div className="w-full max-w-2xl max-h-[90vh] flex flex-col bg-white dark:bg-[#161b22] border-2 border-gray-950 dark:border-[#3d444d] rounded-3xl shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
            <div className="bg-gray-950 text-white px-4 sm:px-5 py-3 flex items-center justify-between gap-2 border-b-2 border-gray-950 shrink-0">
              <span className="font-mono text-[11px] sm:text-xs font-black uppercase truncate">
                PROJECT_{selectedWork.no} // {selectedWork.kind}
              </span>
              <button
                type="button"
                onClick={() => setSelectedWork(null)}
                className="bg-[#FF4D8D] text-white font-mono text-xs font-black px-2.5 py-1 rounded border border-white/20 cursor-pointer shrink-0"
              >
                ✕ CLOSE
              </button>
            </div>
            <div className="p-5 sm:p-7 space-y-5 overflow-y-auto">
              <div className="relative rounded-2xl overflow-hidden border-2 border-gray-950 dark:border-[#3d444d] h-52 sm:h-64 bg-gray-900">
                {!failedImages[selectedWork.id] ? (
                  <>
                    <img
                      src={selectedWork.image}
                      alt={selectedWork.name}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [selectedWork.id]: true }))
                      }
                      className="w-full h-full object-cover"
                    />
                    {selectedWork.overlayArt && (
                      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                        <img
                          src={selectedWork.overlayArt.planet}
                          alt=""
                          className="absolute left-6 bottom-4 w-20 h-20 sm:w-28 sm:h-28 opacity-95 drop-shadow-[0_6px_14px_rgba(0,0,0,0.45)]"
                        />
                        <img
                          src={selectedWork.overlayArt.mascot}
                          alt="Bito AI Robot"
                          className="relative z-10 h-[82%] w-auto object-contain drop-shadow-[0_10px_24px_rgba(0,0,0,0.55)]"
                        />
                        <img
                          src={selectedWork.overlayArt.sparkles}
                          alt=""
                          className="absolute right-8 top-6 w-10 h-10 sm:w-12 sm:h-12 opacity-95"
                        />
                      </div>
                    )}
                  </>
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#0d1520] to-[#0038FF] flex items-center justify-center">
                    <span className="font-oswald text-2xl font-bold text-white uppercase">
                      {selectedWork.name}
                    </span>
                  </div>
                )}
              </div>
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3
                    id="project-modal-title"
                    className="font-oswald text-3xl font-bold uppercase text-gray-950 dark:text-[#e6edf3]"
                  >
                    {selectedWork.name}
                  </h3>
                  <span className="font-mono text-[10px] font-black uppercase bg-[#22C55E] text-gray-950 border border-gray-950 px-2.5 py-0.5 rounded-full">
                    {selectedWork.urlLabel}
                  </span>
                </div>
                <p className="font-mono text-xs sm:text-sm text-gray-700 dark:text-[#c9d1d9] mt-2 leading-relaxed">
                  {selectedWork.desc}
                </p>
              </div>
              <ul className="space-y-2 border-t-2 border-gray-950 dark:border-[#3d444d] pt-4">
                {selectedWork.highlights.map((item) => (
                  <li
                    key={item}
                    className="font-mono text-xs text-gray-900 dark:text-[#e6edf3] flex items-start gap-2"
                  >
                    <span className="text-[#22C55E] font-black">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t-2 border-gray-950/15 dark:border-[#3d444d]/60">
                <div className="flex flex-wrap gap-2">
                  {selectedWork.tags.map((t) => (
                    <span key={t} className="ax-work__tag">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto justify-end">
                  <a
                    href="#contact"
                    onClick={() => setSelectedWork(null)}
                    className="font-mono text-xs font-black uppercase bg-white dark:bg-[#1c232c] text-gray-950 dark:text-[#e6edf3] border-2 border-gray-950 dark:border-[#3d444d] rounded-[10px] px-4 py-2.5 shadow-[3px_3px_0_0_#0a0a0a] dark:shadow-[3px_3px_0_0_rgba(230,237,243,0.25)] hover:bg-gray-100 dark:hover:bg-[#2a3340] transition-all"
                  >
                    Collaborate
                  </a>
                  <a
                    href={selectedWork.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ax-btn !bg-[#0038FF] !text-white hover:!bg-[#FF4D8D]"
                  >
                    <span>View</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
