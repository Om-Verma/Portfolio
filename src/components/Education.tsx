'use client';

import { useState, useRef, useCallback } from 'react';
import Image from 'next/image';
import { useTheme } from '@/context/ThemeContext';
import ScrollReveal from './ScrollReveal';
import StableSwap from './StableSwap';

const academics = [
  {
    title: 'B.Tech — Mechanical Engineering',
    institution: 'National Institute of Technology Calicut',
    location: 'Kerala, India',
    period: 'Dec 2021 — May 2025',
    score: 'CGPA: 8.19',
    neoColor: 'neo-bg-lime',
    coursework: [
      'Supply Chain Management',
      'Management of Lean Production Systems',
      'Operations Research',
      'Management of Production Systems',
      'Humanitarian Logistics',
      'Essentials of Management',
      'Professional Communication',
    ],
    projectTitle: 'Final Year Project',
    projectDesc: 'Real-Time Rainfall-Adjusted Flood Safety Assessment for Emergency Shelter Planning (Kozhikode) — identified safe public spaces for flood relief shelters using ML, ArcGIS Pro, HDBSCAN clustering, and live rainfall data via OpenWeatherMap API.',
    projectDescBruh: 'built a real-time flood safety model for Kozhikode — ML + ArcGIS + live rainfall data to find the safest shelters during floods',
    bullets: [],
    bulletsBruh: [],
    expandable: true,
  },
  {
    title: 'Higher Secondary Education',
    institution: 'Lucknow Public School, Gomti Nagar',
    location: 'Lucknow, Uttar Pradesh',
    period: 'Jun 2018 — Mar 2020',
    score: 'Percentage: 94%',
    neoColor: 'neo-bg-yellow',
    coursework: ['Physics', 'Chemistry', 'Maths', 'English', 'Computer Science'],
    projectTitle: '',
    projectDesc: '',
    projectDescBruh: '',
    bullets: [],
    bulletsBruh: [],
    expandable: false,
  },
];

function AcademicCard({ edu, isGenZ }: { edu: typeof academics[0]; isGenZ: boolean }) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleEnter = useCallback(() => {
    if (!edu.expandable) return;
    if (closeTimer.current) { clearTimeout(closeTimer.current); closeTimer.current = null; }
    setOpen(true);
  }, [edu.expandable]);

  const handleLeave = useCallback(() => {
    if (!edu.expandable) return;
    closeTimer.current = setTimeout(() => setOpen(false), 500);
  }, [edu.expandable]);

  return (
    <div
      className={`card ${edu.neoColor} p-6 ${edu.expandable ? 'cursor-pointer select-none' : ''}`}
      onClick={() => edu.expandable && setOpen(!open)}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1">
        <div>
          <h3 className="text-lg font-bold">{edu.title}</h3>
          <p className="text-sm text-muted">
            {edu.institution} &middot; {edu.location}
          </p>
        </div>
        <div className="flex items-start gap-2 sm:text-right shrink-0">
          <div>
            <p className="text-xs font-medium text-muted tracking-wide uppercase">
              {edu.period}
            </p>
            <p className="text-sm font-semibold text-accent mt-0.5">{edu.score}</p>
          </div>
          {edu.expandable && (
            <span
              className="text-muted text-base mt-1 shrink-0 transition-transform duration-200"
              style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }}
            >
              &#9662;
            </span>
          )}
        </div>
      </div>

      {edu.coursework.length > 0 && (
        <div className="mt-4">
          <p className="text-sm font-bold mb-3">Relevant Coursework</p>
          <div className="flex flex-wrap gap-2">
            {edu.coursework.map((subject, j) => (
              <span
                key={j}
                className="neo-chip inline-block px-3 py-1 text-xs bg-surface text-on-surface border border-outline"
                style={{
                  backgroundColor: `var(--neo-bg-${['pink','yellow','blue','orange','purple','pink','blue'][j % 7]})`,
                }}
              >
                {subject}
              </span>
            ))}
          </div>
        </div>
      )}

      {edu.projectTitle && (
        <div className="mt-4">
          <p className="text-sm font-bold mb-2">{edu.projectTitle}</p>
          <StableSwap
            minimal={
              <p className="text-sm text-muted leading-relaxed">{edu.projectDesc}</p>
            }
            bold={
              <p className="text-sm text-muted leading-relaxed">{edu.projectDescBruh}</p>
            }
          />
        </div>
      )}

      {edu.expandable && (
        <div
          className="overflow-hidden transition-all duration-300 ease-out"
          style={{ maxHeight: open ? '600px' : '0px', opacity: open ? 1 : 0 }}
        >
          <div className="mt-4 pt-4 border-t border-outline">
            <p className="text-xs font-semibold text-muted uppercase tracking-wide mb-3">
              {isGenZ ? 'project flowchart' : 'Project Architecture'}
            </p>
            <Image
              src="/flood-project.png"
              alt="Flood Safety Assessment Project Architecture"
              width={800}
              height={450}
              className="w-full rounded-sm border border-outline"
              style={{ borderWidth: 'var(--border-w)' }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default function Education() {
  const { isGenZ } = useTheme();

  return (
    <section id="education" className="py-24 px-6" style={{ backgroundColor: 'var(--education-bg)' }}>
      <div className="mx-auto max-w-3xl">
        <ScrollReveal>
          <h2 className="text-3xl sm:text-4xl font-bold font-display tracking-tight mb-2">
            {isGenZ ? 'the lore' : 'Education'}
            <span className="text-accent">.</span>
          </h2>
          <div className="h-1 w-12 bg-accent rounded-full mb-12" />
        </ScrollReveal>

        <div className="space-y-6">
          {academics.map((edu, i) => (
            <ScrollReveal key={i} delay={i * 120}>
              <AcademicCard edu={edu} isGenZ={isGenZ} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
