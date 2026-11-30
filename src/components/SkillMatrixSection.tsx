import React, { useEffect, useRef, useState } from 'react';

const KPI_DATA = [
  { target: 100, suffix: '+', isPlus: true, label: 'Projects Completed' },
  { target: 7, suffix: 'Years', isPlus: false, label: 'Years Of Experience' },
  { target: 32, suffix: '+', isPlus: true, label: 'Technologies & Tools' },
  { target: 8, suffix: 'Clouds', isPlus: false, label: 'Providers' },
];

const PROFICIENCY_BARS = [
  { label: 'Cloud Development', pct: 90 },
  { label: 'Web Development (React & Backend)', pct: 86 },
  { label: 'Video Editing & Motion Graphics', pct: 88 },
  { label: 'Linux & DevOps', pct: 85 },
  { label: 'Networking & VPN', pct: 82 },
];

const SERVICES = [
  'Cloud Architecture',
  'Web Development',
  'Video Editing & Motion',
  'DevOps & CI/CD',
  'Network & VPN',
  'Server Hardening',
];

const TOOLKIT_GROUPS = [
  {
    cat: 'lang',
    title: 'LANGUAGES',
    items: [
      { name: 'JavaScript', iconSrc: '/icons/toolkit/javascript.svg' },
      { name: 'TypeScript', iconSrc: '/icons/toolkit/typescript.svg' },
      { name: 'PHP', iconSrc: '/icons/toolkit/php.svg' },
      { name: 'Python', iconSrc: '/icons/toolkit/python.svg' },
    ],
  },
  {
    cat: 'fw',
    title: 'FRAMEWORKS & RUNTIME',
    items: [
      { name: 'React', iconSrc: '/icons/toolkit/react.svg' },
      { name: 'Next.js', iconSrc: '/icons/toolkit/nextjs.svg' },
      { name: 'Laravel', iconSrc: '/icons/toolkit/laravel.svg' },
      { name: 'Node.js', iconSrc: '/icons/toolkit/nodejs.svg' },
      { name: 'Express.js', iconSrc: '/icons/toolkit/expressjs.svg' },
    ],
  },
  {
    cat: 'infra',
    title: 'INFRA & DEVOPS',
    items: [
      { name: 'Docker', iconSrc: '/icons/toolkit/docker.svg' },
      { name: 'Linux', iconSrc: '/icons/toolkit/linux.svg' },
      { name: 'Nginx', iconSrc: '/icons/toolkit/nginx.svg' },
      { name: 'Apache', iconSrc: '/icons/toolkit/apache.svg' },
      { name: 'Cloudflare', iconSrc: '/icons/toolkit/cloudflare.svg' },
    ],
  },
  {
    cat: 'db',
    title: 'DATABASES',
    items: [
      { name: 'MySQL', iconSrc: '/icons/toolkit/mysql.svg' },
      { name: 'PostgreSQL', iconSrc: '/icons/toolkit/postgresql.svg' },
      { name: 'MariaDB', iconSrc: '/icons/toolkit/mariadb.svg' },
    ],
  },
  {
    cat: 'net',
    title: 'NETWORKING',
    items: [
      { name: 'OpenVPN', iconSrc: '/icons/toolkit/openvpn.svg' },
      { name: 'WireGuard', iconSrc: '/icons/toolkit/wireguard.svg' },
      { name: 'Cisco', iconSrc: '/icons/toolkit/cisco.svg' },
      { name: 'n8n', iconSrc: '/icons/toolkit/n8n.svg' },
      { name: 'ZeroTier', iconSrc: '/icons/toolkit/zerotier.svg' },
    ],
  },
  {
    cat: 'cloud',
    title: 'CLOUD PLATFORMS',
    items: [
      { name: 'AWS', iconSrc: '/icons/toolkit/aws.svg' },
      { name: 'Google Cloud', iconSrc: '/icons/toolkit/googlecloud.svg' },
      { name: 'Microsoft Azure', iconSrc: '/icons/toolkit/azure.svg' },
      { name: 'DigitalOcean', iconSrc: '/icons/toolkit/digitalocean.svg' },
      { name: 'Oracle Cloud', iconSrc: '/icons/toolkit/oracle.svg' },
      { name: 'Vultr', iconSrc: '/icons/toolkit/vultr.svg' },
      { name: 'Hetzner', iconSrc: '/icons/toolkit/hetzner.svg' },
      { name: 'Linode', iconSrc: '/icons/toolkit/linode.svg' },
    ],
  },
  {
    cat: 'video',
    title: 'VIDEO EDITING & VISUALS',
    items: [
      { name: 'Premiere Pro', iconSrc: '/icons/toolkit/premiere.svg' },
      { name: 'After Effects', iconSrc: '/icons/toolkit/aftereffects.svg' },
      { name: 'DaVinci Resolve', iconSrc: '/icons/toolkit/davinci.svg' },
      { name: 'CapCut Pro', iconSrc: '/icons/toolkit/capcut.svg' },
    ],
  },
];

export const SkillMatrixSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activated, setActivated] = useState(false);
  const [counts, setCounts] = useState<number[]>(KPI_DATA.map(() => 0));

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const triggerAnimation = () => {
      setActivated(true);
      const dur = 1200;
      const start = performance.now();
      const step = (now: number) => {
        const p = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        setCounts(KPI_DATA.map((k) => Math.round(k.target * eased)));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    if (!('IntersectionObserver' in window)) {
      triggerAnimation();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          triggerAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);

    const fallback = setTimeout(() => {
      setActivated((prev) => {
        if (!prev) {
          setCounts(KPI_DATA.map((k) => k.target));
        }
        return true;
      });
    }, 3000);

    return () => {
      observer.disconnect();
      clearTimeout(fallback);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="py-16 md:py-24 bg-[#FAFAFA] dark:bg-[#0d1117] border-t-2 border-gray-950 dark:border-[#3d444d] overflow-hidden relative grid-blueprint-bg"
    >
      <div className="max-w-[98%] xl:max-w-[1500px] 2xl:max-w-[1700px] mx-auto px-2 sm:px-6 relative z-10">
        <div className="relative w-full bg-white dark:bg-[#161b22] border-2 border-gray-950 dark:border-[#3d444d] shadow-[12px_12px_0px_0px_rgba(0,0,0,0.95)] dark:shadow-[8px_8px_0px_0px_rgba(230,237,243,0.22)] p-5 sm:p-8 md:p-12 flex flex-col justify-between overflow-hidden noise-overlay">
          {/* TOP HEADER */}
          <div className="relative z-10 w-full pb-4 sm:pb-6 border-b-2 border-gray-950 dark:border-[#3d444d] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 font-mono text-xs uppercase font-black text-gray-950 dark:text-[#e6edf3]">
            <div className="flex items-center gap-3">
              <span className="bg-gray-950 dark:bg-[#21262d] text-white px-2.5 py-1 border border-gray-950 dark:border-[#3d444d] font-mono text-xs font-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                004 // SKILL MATRIX
              </span>
            </div>
            <div className="text-left sm:text-right">
              <span className="bg-[#FACC15] text-gray-950 border border-gray-950 px-2.5 py-1 text-[9.5px] font-black uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] rotate-1 inline-block">
                CLOUD • WEB • VIDEO EDITING
              </span>
            </div>
          </div>

          {/* INTRO */}
          <div className="relative z-10 ax-sm__intro">
            <h2 className="ax-sm__title">
              SKILL <span>MATRIX</span> .
            </h2>
            <span className="ax-sm__rule" aria-hidden="true" />
            <p className="ax-sm__sub">
              A snapshot of the languages, frameworks, cloud platforms, and creative editing tools I
              use to design, ship, and produce work.
            </p>
          </div>

          {/* KPI STRIP */}
          <div className="relative z-10 ax-kpis">
            {KPI_DATA.map((kpi, idx) => (
              <article key={kpi.label} className="ax-stat">
                <div className="ax-stat__value">
                  <span className="ax-stat__num">{counts[idx]}</span>
                  <span className={kpi.isPlus ? 'ax-stat__plus' : 'ax-stat__unit'}>
                    {kpi.suffix}
                  </span>
                </div>
                <h3 className="ax-stat__title">{kpi.label}</h3>
              </article>
            ))}
          </div>

          {/* MAIN 2-COLUMN MATRIX */}
          <div className="relative z-10 ax-sm__main">
            {/* LEFT: DEPTH / CORE EXPERTISE */}
            <div className="ax-sm__col">
              <p className="ax-sm__eyebrow">Depth</p>
              <h3 className="ax-sm__h3">Core Expertise</h3>
              <span className="ax-sm__h3-rule" aria-hidden="true" />
              <p className="ax-sm__desc">
                I build modern cloud &amp; web systems end to end &mdash; combining scalable
                backend infrastructure, responsive React front-ends, and compelling visual
                storytelling through video editing.
              </p>

              <div className="ax-bars">
                {PROFICIENCY_BARS.map((bar) => (
                  <div key={bar.label} className="ax-bar">
                    <div className="ax-bar__head">
                      <span>{bar.label}</span>
                      <b>{bar.pct}%</b>
                    </div>
                    <div
                      className="ax-bar__track"
                      role="progressbar"
                      aria-valuenow={bar.pct}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={bar.label}
                    >
                      <span
                        className="ax-bar__fill"
                        style={{ width: activated ? `${bar.pct}%` : '0%' }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="ax-sm__sub2">
                <p className="ax-sm__eyebrow">Services</p>
                <div className="ax-tags">
                  {SERVICES.map((svc) => (
                    <span key={svc} className="ax-tag">
                      {svc}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT: STACK / TOOLKIT */}
            <div className="ax-sm__col">
              <p className="ax-sm__eyebrow">Stack</p>
              <h3 className="ax-sm__h3">Toolkit</h3>
              <span className="ax-sm__h3-rule" aria-hidden="true" />

              <div className="ax-stack">
                {TOOLKIT_GROUPS.map((group) => (
                  <div key={group.cat} className="ax-stack__group" data-cat={group.cat}>
                    <span className="ax-stack__cat">{group.title}</span>
                    <ul className="tech tech--icons">
                      {group.items.map((item) => (
                        <li key={item.name} className="tech__item group">
                          <img
                            src={item.iconSrc}
                            alt=""
                            aria-hidden="true"
                            className="tech__icon dark:invert group-hover:dark:invert-0 object-contain"
                          />
                          <span>{item.name}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* BOTTOM METADATA BAR */}
          <div className="relative z-10 w-full pt-4 mt-8 border-t-2 border-gray-950 dark:border-[#3d444d] flex flex-col sm:flex-row justify-between items-center gap-4 font-mono text-[10px] sm:text-xs font-black uppercase text-gray-950 dark:text-[#e6edf3]">
            <span className="bg-gray-950 dark:bg-[#21262d] text-white px-2.5 py-0.5 border border-gray-950 dark:border-[#3d444d]">
              004 // SKILL MATRIX
            </span>
            <span>BOGOR, INDONESIA</span>
          </div>
        </div>
      </div>
    </section>
  );
};
