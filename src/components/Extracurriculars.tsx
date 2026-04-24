'use client';

import { useState, useRef, useCallback } from 'react';
import { useTheme } from '@/context/ThemeContext';
import ScrollReveal from './ScrollReveal';

const extracurriculars = [
  /* 1 */ {
    role: 'Executive — Placement',
    org: 'MEA - NITC',
    period: 'May 2024 — May 2025',
    neoColor: 'neo-bg-pink',    /* pink */
    details: [
      'Coordinated and led initiatives to enhance student development',
      'Planned and conducted mock tests that boosted placement statistics for the graduating class',
    ],
    detailsBruh: [
      'led initiatives to boost student development',
      'ran mock tests that actually moved the needle on placement stats',
    ],
  },
  /* 6 */ {
    role: 'Executive — Workshop Committee',
    org: 'Ragam (Cultural Fest) - NITC',
    period: 'Dec 2022 — Mar 2023',
    neoColor: 'neo-bg-orange',    /* orange */
    details: [
      'Contributed to the successful execution of workshops during the event',
      'Acted as a POC between the food committee and workshop committee',
      'Ensured seamless communication and streamlined logistical arrangements',
    ],
    detailsBruh: [
      'helped execute workshops during the fest',
      'POC between food and workshop committees',
      'made sure everything ran smooth',
    ],
  },
  /* 7 */ {
    role: 'Junior Executive — Workshop Committee',
    org: 'Tathva (Tech Fest) - NITC',
    period: 'Aug 2022 — Oct 2022',
    neoColor: 'neo-bg-blue',    /* blue */
    details: [
      'Managed three workshops simultaneously, each with 100+ registrations',
      'Acted as a POC between the workshop committee and content creation team',
      'Organized workshops in real-time ensuring a productive learning experience',
    ],
    detailsBruh: [
      'managed 3 workshops with 100+ registrations each',
      'POC between workshop and content teams',
      'organized everything in real-time',
    ],
  },
  /* 3 */ {
    role: 'Senior Member',
    org: 'CPHub - NITC',
    period: 'Nov 2022 — May 2025',
    neoColor: 'neo-bg-lime',    /* lime */
    details: [
      'Part of NITC\'s competitive programming society',
      'Fostered coding excellence through workshops, contests, and practice sessions',
    ],
    detailsBruh: [
      'NITC\'s CP society',
      'workshops, contests, and grinding problems together',
    ],
  },
  /* 2 */ {
    role: 'Executive — CP Team',
    org: 'Google DSC - NITC',
    period: 'Nov 2022 — May 2025',
    neoColor: 'neo-bg-purple',    /* purple */
    details: [
      'Interviewed junior candidates for selection into the Competitive Programming (CP) team',
      'Assessed skills and potential, provided constructive feedback',
      'Contributed to team building',
    ],
    detailsBruh: [
      'interviewed juniors for the CP team',
      'assessed skills, gave feedback',
      'helped build the squad',
    ],
  },
  /* 4 */ {
    role: 'Junior Executive',
    org: 'MEA - NITC',
    period: 'Oct 2022 — Apr 2024',
    neoColor: 'neo-bg-yellow',    /* yellow */
    details: [
      'Co-editor for the Mechanical Department Newsletter (MechNews, 3rd edition)',
      'Demonstrated strong content creation and editing skills',
      'Contributed to showcasing departmental achievements',
    ],
    detailsBruh: [
      'co-edited the department newsletter (MechNews 3rd edition)',
      'content creation and editing for the whole department',
    ],
  },
  /* 5 */ {
    role: 'Senior Executive',
    org: 'Student Guidance Cell - NITC',
    period: 'Nov 2022 — May 2025',
    neoColor: 'neo-bg-blue',    /* blue */
    details: [
      'Conducted doubt-solving classes for juniors in Computer Programming',
      'Assisted students in understanding concepts and clarifying doubts',
      'Helped students prepare for exams',
    ],
    detailsBruh: [
      'taught juniors computer programming',
      'doubt-solving classes and exam prep',
    ],
  },
  /* 8 */ {
    role: 'Class Representative',
    org: 'NIT Calicut',
    period: 'Dec 2021 — Jul 2022',
    neoColor: 'neo-bg-orange',    /* orange */
    details: [
      'Represented a class of 108 students as a liaison between students and faculty',
      'Addressed student concerns and collected feedback',
      'Advocated for student interests and fostered a positive learning environment',
    ],
    detailsBruh: [
      'represented 108 students',
      'addressed concerns, collected feedback',
      'bridged the gap between students and faculty',
    ],
  },
  /* 9 */ {
    role: 'State Level Silver Medallist',
    org: 'Taekwondo',
    period: '',
    neoColor: 'neo-bg-pink',
    details: [
      'Won a silver medal at the state level championship',
      'Participated in state level Taekwondo tournaments twice',
    ],
    detailsBruh: [
      'silver medal at state level — kicks were on point',
      'participated in state level tournaments twice',
    ],
  },
  /* 10 */ {
    role: 'NCC A Certificate',
    org: 'National Cadet Corps',
    period: '',
    neoColor: 'neo-bg-purple',
    details: [
      'Completed NCC A certificate training with A grade',
    ],
    detailsBruh: [
      'completed NCC A cert with A grade — discipline and drills',
    ],
  },
];

function ExtracurricularCard({ ec, isGenZ }: { ec: typeof extracurriculars[0]; isGenZ: boolean }) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleEnter = useCallback(() => {
    if (closeTimer.current) { clearTimeout(closeTimer.current); closeTimer.current = null; }
    setOpen(true);
  }, []);

  const handleLeave = useCallback(() => {
    closeTimer.current = setTimeout(() => setOpen(false), 500);
  }, []);

  return (
    <div
      className={`card ${ec.neoColor} p-4 cursor-pointer select-none transition-all duration-200`}
      onClick={() => setOpen(!open)}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-sm font-semibold leading-snug">{ec.role}</p>
          <p className="text-xs text-muted mt-1">{ec.org}</p>
          <p className="text-[10px] text-muted mt-0.5">{ec.period}</p>
        </div>
        <span
          className="text-muted text-xs mt-0.5 shrink-0 transition-transform duration-200"
          style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }}
        >
          &#9662;
        </span>
      </div>
      <div
        className="overflow-hidden transition-all duration-300 ease-out"
        style={{ maxHeight: open ? '300px' : '0px', opacity: open ? 1 : 0 }}
      >
        <ul className="mt-3 pt-3 border-t border-outline space-y-1.5">
          {(isGenZ ? ec.detailsBruh : ec.details).map((point, i) => (
            <li key={i} className="flex gap-1.5 text-xs text-muted leading-relaxed">
              <span className="text-accent mt-0.5 shrink-0">&rsaquo;</span>
              {point}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Extracurriculars() {
  const { isGenZ } = useTheme();

  return (
    <section id="extracurriculars" className="py-24 px-6 bg-surface">
      <div className="mx-auto max-w-3xl">
        <ScrollReveal>
          <h2 className="text-3xl sm:text-4xl font-bold font-display tracking-tight mb-2">
            {isGenZ ? 'campus life' : 'Extracurriculars'}
            <span className="text-accent">.</span>
          </h2>
          <div className="h-1 w-12 bg-accent rounded-full mb-12" />
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {extracurriculars.map((ec, i) => (
              <ExtracurricularCard key={i} ec={ec} isGenZ={isGenZ} />
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
