import React from 'react';
import { GraduationCap, Briefcase, Calendar, Building2, Layers } from 'lucide-react';

interface EducationItem {
  no: string;
  level: string;
  institution?: string;
  period: string;
  status: 'COMPLETED' | 'ONGOING';
  accent: string;
  logoSrc: string;
  logoAlt: string;
}

interface ExperienceItem {
  no: string;
  company: string;
  position: string;
  division: string;
  period: string;
  type: string;
  logoSrc: string;
  logoAlt: string;
}

const EDUCATION_LIST: EducationItem[] = [
  {
    no: 'EDU // 01',
    level: 'Elementary School (SD)',
    period: '2015 – 2021',
    status: 'COMPLETED',
    accent: 'border-l-[#0038FF]',
    logoSrc: '/assets/logos/tut-wuri.png',
    logoAlt: 'Logo Pendidikan Dasar Tut Wuri Handayani',
  },
  {
    no: 'EDU // 02',
    level: 'Junior High School (SMP)',
    institution: 'SMP AlHadiid Cileungsi',
    period: '2021 – 2024',
    status: 'COMPLETED',
    accent: 'border-l-[#FACC15]',
    logoSrc: '/assets/logos/smp-alhadiid.png',
    logoAlt: 'Logo SMP AlHadiid Cileungsi',
  },
  {
    no: 'EDU // 03',
    level: 'Vocational High School (SMK)',
    institution: 'SMK AlHadiid 1 Cileungsi',
    period: '2024 – 2027',
    status: 'ONGOING',
    accent: 'border-l-[#22C55E]',
    logoSrc: '/assets/logos/smk-alhadiid.png',
    logoAlt: 'Logo SMK AlHadiid 1 Cileungsi',
  },
];

const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    no: 'EXP // 01',
    company: 'PT Indocement',
    position: 'Internship Student',
    division: 'Technical Service Division',
    period: 'November 2025 – February 2026',
    type: 'Internship',
    logoSrc: '/assets/logos/indocement.svg',
    logoAlt: 'Logo PT Indocement',
  },
];

export const EducationExperienceSection: React.FC = () => {
  return (
    <section
      id="journey"
      className="py-16 md:py-24 bg-[#FAFAFA] dark:bg-[#0d1117] border-t-2 border-gray-950 dark:border-[#3d444d] overflow-hidden relative grid-blueprint-bg"
    >
      <div className="max-w-[98%] xl:max-w-[1500px] 2xl:max-w-[1700px] mx-auto px-2 sm:px-6 relative z-10">
        <div className="relative w-full bg-white dark:bg-[#161b22] border-2 border-gray-950 dark:border-[#3d444d] shadow-[12px_12px_0px_0px_rgba(0,0,0,0.95)] dark:shadow-[8px_8px_0px_0px_rgba(230,237,243,0.22)] p-5 sm:p-8 md:p-12 flex flex-col justify-between overflow-hidden noise-overlay">
          {/* TOP HEADER */}
          <div className="relative z-10 w-full pb-4 sm:pb-6 border-b-2 border-gray-950 dark:border-[#3d444d] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 font-mono text-xs uppercase font-black text-gray-950 dark:text-[#e6edf3]">
            <div className="flex items-center gap-3">
              <span className="bg-gray-950 dark:bg-[#21262d] text-white px-2.5 py-1 border border-gray-950 dark:border-[#3d444d] font-mono text-xs font-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                006 // EDUCATION &amp; EXPERIENCE
              </span>
            </div>
            <div className="text-left sm:text-right">
              <span className="bg-[#FACC15] text-gray-950 border border-gray-950 px-2.5 py-1 text-[9.5px] font-black uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] rotate-1 inline-block">
                ACADEMIC PATH &amp; INDUSTRY INTERNSHIP
              </span>
            </div>
          </div>

          {/* TITLE & CONTENT */}
          <div className="relative z-10 w-full my-6 sm:my-10 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b-2 border-gray-950 dark:border-[#3d444d] pb-6">
              <div>
                <h2 className="font-oswald text-4xl sm:text-6xl md:text-7xl font-bold uppercase tracking-tighter text-gray-950 dark:text-[#e6edf3] leading-none inline-block">
                  EDUCATION &amp; EXPERIENCE <span className="text-[#FF4D8D]">.</span>
                </h2>
                <p className="mt-3 font-mono text-xs sm:text-sm text-gray-800 dark:text-[#9aa7b4] leading-relaxed font-medium">
                  Academic milestones from elementary to vocational school and hands-on technical
                  field internship experience.
                </p>
              </div>
              <div className="shrink-0">
                <span className="font-mono text-[10px] font-black uppercase bg-[#A7F3D0] text-gray-950 border border-gray-950 px-3 py-1.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] -rotate-1 inline-block">
                  03 EDU • 01 EXP
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
              {/* LEFT: EDUCATION COLUMN */}
              <div className="lg:col-span-7 flex flex-col space-y-5">
                <div className="flex items-center justify-between gap-2 border-b-2 border-gray-950 dark:border-[#3d444d] pb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 bg-[#0038FF] text-white border-2 border-gray-950 rounded-lg flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                      <GraduationCap className="w-4 h-4" />
                    </span>
                    <h3 className="font-oswald text-2xl sm:text-3xl font-bold uppercase tracking-tight text-gray-950 dark:text-[#e6edf3]">
                      EDUCATION
                    </h3>
                  </div>
                  <span className="font-mono text-[9.5px] font-black uppercase bg-gray-950 dark:bg-[#21262d] text-white px-2.5 py-1 border border-gray-950 dark:border-[#3d444d]">
                    2015 – 2027
                  </span>
                </div>

                <div className="space-y-4">
                  {EDUCATION_LIST.map((edu) => (
                    <article
                      key={edu.no}
                      className={`bg-white dark:bg-[#1c232c] border-2 border-gray-950 dark:border-[#3d444d] border-l-8 ${edu.accent} rounded-2xl p-5 sm:p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:shadow-[5px_5px_0px_0px_rgba(230,237,243,0.2)] hover:-translate-y-0.5 transition-all relative overflow-hidden`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="font-mono text-[9.5px] font-black uppercase bg-[#F4F2EB] dark:bg-[#161b22] text-gray-950 dark:text-[#e6edf3] px-2.5 py-0.5 border border-gray-950 dark:border-[#3d444d]">
                          {edu.no}
                        </span>
                        <span
                          className={`font-mono text-[9px] font-black uppercase px-2.5 py-0.5 border border-gray-950 rounded-full shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] ${
                            edu.status === 'ONGOING'
                              ? 'bg-[#22C55E] text-gray-950'
                              : 'bg-[#FACC15] text-gray-950'
                          }`}
                        >
                          {edu.status}
                        </span>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 sm:w-16 sm:h-16 bg-white border-2 border-gray-950 rounded-xl p-1.5 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] shrink-0 flex items-center justify-center">
                          <img
                            src={edu.logoSrc}
                            alt={edu.logoAlt}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-oswald text-2xl sm:text-3xl font-bold uppercase tracking-tight text-gray-950 dark:text-[#e6edf3] leading-tight">
                            {edu.level}
                          </h4>
                          {edu.institution ? (
                            <div className="mt-1 flex items-center gap-1.5 font-mono text-xs font-bold text-gray-800 dark:text-[#e6edf3]">
                              <Building2 className="w-3.5 h-3.5 text-[#0038FF] dark:text-[#60a5fa] shrink-0" />
                              <span className="truncate">{edu.institution}</span>
                            </div>
                          ) : (
                            <span className="mt-1 block font-mono text-[11px] font-bold uppercase text-gray-500 dark:text-[#9aa7b4]">
                              Primary Education Foundation
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="mt-3 pt-3 border-t border-gray-200 dark:border-[#3d444d] flex items-center justify-between gap-2 font-mono text-xs">
                        <span className="text-[10px] font-bold uppercase text-gray-500 dark:text-[#9aa7b4]">
                          Academic Period
                        </span>
                        <div className="flex items-center gap-1.5 font-black text-gray-800 dark:text-[#c9d1d9] shrink-0">
                          <Calendar className="w-3.5 h-3.5 text-[#FF4D8D] shrink-0" />
                          <span>{edu.period}</span>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              {/* RIGHT: EXPERIENCE COLUMN */}
              <div className="lg:col-span-5 flex flex-col space-y-5">
                <div className="flex items-center justify-between gap-2 border-b-2 border-gray-950 dark:border-[#3d444d] pb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 bg-[#FF4D8D] text-white border-2 border-gray-950 rounded-lg flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                      <Briefcase className="w-4 h-4" />
                    </span>
                    <h3 className="font-oswald text-2xl sm:text-3xl font-bold uppercase tracking-tight text-gray-950 dark:text-[#e6edf3]">
                      EXPERIENCE
                    </h3>
                  </div>
                  <span className="font-mono text-[9.5px] font-black uppercase bg-[#FF4D8D] text-white px-2.5 py-1 border border-gray-950">
                    FIELD WORK
                  </span>
                </div>

                <div className="flex-1 flex flex-col gap-4">
                  {EXPERIENCE_LIST.map((exp) => (
                    <article
                      key={exp.no}
                      className="flex-1 bg-[#F4F2EB] dark:bg-[#1c232c] border-2 border-gray-950 dark:border-[#3d444d] border-l-8 border-l-[#FF4D8D] rounded-3xl p-6 sm:p-7 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[6px_6px_0px_0px_rgba(230,237,243,0.22)] hover:-translate-y-1 transition-all flex flex-col justify-between relative overflow-hidden"
                    >
                      <div className="absolute right-3 top-3 w-20 h-20 halftone-dots opacity-20 pointer-events-none" />
                      <div className="corner-ticks" />

                      <div className="relative z-10 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-[9.5px] font-black uppercase bg-gray-950 text-white px-2.5 py-1 border border-gray-950">
                            {exp.no}
                          </span>
                          <span className="font-mono text-[9.5px] font-black uppercase bg-[#FACC15] text-gray-950 px-3 py-1 rounded-full border border-gray-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                            {exp.type}
                          </span>
                        </div>

                        <div className="flex items-center gap-4">
                          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white border-2 border-gray-950 rounded-2xl p-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] shrink-0 flex items-center justify-center">
                            <img
                              src={exp.logoSrc}
                              alt={exp.logoAlt}
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="font-mono text-[10px] font-extrabold uppercase tracking-widest text-[#0038FF] dark:text-[#60a5fa] mb-1">
                              COMPANY
                            </p>
                            <h4 className="font-oswald text-3xl sm:text-4xl font-bold uppercase tracking-tight text-gray-950 dark:text-[#e6edf3] leading-none">
                              {exp.company}
                            </h4>
                          </div>
                        </div>

                        <div className="space-y-3 border-t-2 border-gray-950 dark:border-[#3d444d] pt-4 font-mono text-xs">
                          <div className="bg-white dark:bg-[#161b22] border-2 border-gray-950 dark:border-[#3d444d] rounded-xl p-3 flex items-start gap-2.5">
                            <Briefcase className="w-4 h-4 text-[#FF4D8D] shrink-0 mt-0.5" />
                            <div>
                              <span className="block text-[9px] font-extrabold uppercase text-gray-500 dark:text-[#9aa7b4]">
                                Position
                              </span>
                              <span className="font-black text-gray-950 dark:text-[#e6edf3]">
                                {exp.position}
                              </span>
                            </div>
                          </div>

                          <div className="bg-white dark:bg-[#161b22] border-2 border-gray-950 dark:border-[#3d444d] rounded-xl p-3 flex items-start gap-2.5">
                            <Layers className="w-4 h-4 text-[#0038FF] dark:text-[#60a5fa] shrink-0 mt-0.5" />
                            <div>
                              <span className="block text-[9px] font-extrabold uppercase text-gray-500 dark:text-[#9aa7b4]">
                                Division
                              </span>
                              <span className="font-black text-gray-950 dark:text-[#e6edf3]">
                                {exp.division}
                              </span>
                            </div>
                          </div>

                          <div className="bg-white dark:bg-[#161b22] border-2 border-gray-950 dark:border-[#3d444d] rounded-xl p-3 flex items-start gap-2.5">
                            <Calendar className="w-4 h-4 text-[#22C55E] shrink-0 mt-0.5" />
                            <div>
                              <span className="block text-[9px] font-extrabold uppercase text-gray-500 dark:text-[#9aa7b4]">
                                Period
                              </span>
                              <span className="font-black text-gray-950 dark:text-[#e6edf3]">
                                {exp.period}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="relative z-10 mt-6 pt-3 border-t-2 border-gray-950 dark:border-[#3d444d] flex justify-between items-center font-mono text-[9.5px] font-black uppercase text-gray-700 dark:text-[#9aa7b4]">
                        <span className="bg-[#A7F3D0] text-gray-950 px-2 py-0.5 border border-gray-950">
                          TECHNICAL SERVICE
                        </span>
                        <span className="text-gray-950 dark:text-[#e6edf3]">TYPE: {exp.type}</span>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* BOTTOM METADATA BAR */}
          <div className="relative z-10 w-full pt-4 mt-2 border-t-2 border-gray-950 dark:border-[#3d444d] flex flex-col sm:flex-row justify-between items-center gap-4 font-mono text-[10px] sm:text-xs font-black uppercase text-gray-950 dark:text-[#e6edf3]">
            <span className="bg-gray-950 dark:bg-[#21262d] text-white px-2.5 py-0.5 border border-gray-950 dark:border-[#3d444d]">
              006 // EDUCATION &amp; EXPERIENCE
            </span>
            <span>BOGOR, INDONESIA</span>
          </div>
        </div>
      </div>
    </section>
  );
};
