'use client';

import { useState, useRef, useCallback } from 'react';
import { useTheme } from '@/context/ThemeContext';
import ScrollReveal from './ScrollReveal';
import StableSwap from './StableSwap';

const experiences = [
  {
    title: 'Application Development Analyst',
    company: 'Accenture Technology Centre India',
    location: 'Bangalore',
    period: 'Aug 2025 — Present',
    neoColor: 'neo-bg-pink',
    bullets: [
      'Automated user journey testing using LLMs, reducing manual QA effort and accelerating release cycles.',
      'Developed a proof of concept integrating LangChain with PlainID for policy-driven access management powered by LLMs.',
      'Worked on IAM solutions leveraging PingOne Advanced Identity Cloud, PingAM, and PingIDM for enterprise clients.',
      'Built and deployed a client-facing demo application on Render, enabling stakeholders to interact with a live proof of concept.',
    ],
    bulletsBruh: [
      'automated user journey testing with LLMs so we don\'t have to click buttons all day',
      'cooked up a LangChain + PlainID proof of concept — AI-powered access management',
      'building IAM solutions with PingOne, PingAM & PingIDM for big enterprise clients',
      'shipped a live demo app on Render so stakeholders could actually see the thing work',
    ],
  },
  {
    title: 'Advanced Applications Engineering Analyst — Intern',
    company: 'Accenture Technology Centre India',
    location: 'Mumbai',
    period: 'May 2024 — Jul 2024',
    neoColor: 'neo-bg-yellow',
    bullets: [
      'Spearheaded automation of unit test case generation for white-box testing using GPT-4.0 on SAP ABAP code for a Japanese project team.',
      'Integrated ChatGPT 4.0 into the SDLC to generate structured test conditions in a hierarchical tabular format as internally required.',
      'Reduced test-condition drafting time from 1–2 days (team effort) to ~10 minutes (single person), achieving ~85% accuracy on deliverables.',
    ],
    bulletsBruh: [
      'led automating unit test generation for SAP ABAP code with GPT-4.0 — for a Japanese project team',
      'plugged ChatGPT into the dev lifecycle to auto-generate structured test conditions in the exact format the team needed',
      'turned a 2-day team grind into a 10-minute solo task — ~85% accuracy on deliverables',
    ],
  },
];

function ExperienceCard({ exp, isGenZ }: { exp: typeof experiences[0]; isGenZ: boolean }) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleEnter = useCallback(() => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setOpen(true);
  }, []);

  const handleLeave = useCallback(() => {
    closeTimer.current = setTimeout(() => setOpen(false), 500);
  }, []);

  return (
    <div
      className={`card ${exp.neoColor} p-6 cursor-pointer select-none`}
      onClick={() => setOpen(!open)}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-xs font-medium text-muted tracking-wide uppercase">
            {exp.period}
          </p>
          <h3 className="text-lg font-bold mt-1">{exp.title}</h3>
          <p className="text-sm text-muted">
            {exp.company} &middot; {exp.location}
          </p>
        </div>
        <span
          className="text-muted text-base mt-1 shrink-0 transition-transform duration-200"
          style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }}
        >
          &#9662;
        </span>
      </div>

      <div
        className="overflow-hidden transition-all duration-300 ease-out"
        style={{ maxHeight: open ? '600px' : '0px', opacity: open ? 1 : 0 }}
      >
        <div className="mt-4 pt-4 border-t border-outline">
          <StableSwap
            minimal={
              <ul className="space-y-2">
                {exp.bullets.map((b, j) => (
                  <li key={j} className="flex gap-2 text-sm text-muted leading-relaxed">
                    <span className="text-accent mt-1 shrink-0">&rsaquo;</span>
                    {b}
                  </li>
                ))}
              </ul>
            }
            bold={
              <ul className="space-y-2">
                {exp.bulletsBruh.map((b, j) => (
                  <li key={j} className="flex gap-2 text-sm text-muted leading-relaxed">
                    <span className="text-accent mt-1 shrink-0">&rsaquo;</span>
                    {b}
                  </li>
                ))}
              </ul>
            }
          />
        </div>
      </div>
    </div>
  );
}

export default function Experience() {
  const { isGenZ } = useTheme();

  return (
    <section id="experience" className="py-24 px-6 bg-surface">
      <div className="mx-auto max-w-3xl">
        <ScrollReveal>
          <h2 className="text-3xl sm:text-4xl font-bold font-display tracking-tight mb-2">
            {isGenZ ? 'the grind' : 'Experience'}
            <span className="text-accent">.</span>
          </h2>
          <div className="h-1 w-12 bg-accent rounded-full mb-12" />
        </ScrollReveal>

        {/* ── Timeline ── */}
        <div className="relative">
          {/* vertical line */}
          <div className="absolute left-4 top-0 bottom-0 w-px bg-outline hidden sm:block" />

          <div className="space-y-10">
            {experiences.map((exp, i) => (
              <ScrollReveal key={i} delay={i * 120}>
                <div className="sm:pl-12 relative">
                  {/* dot on the line */}
                  <div
                    className="hidden sm:block absolute left-2.5 top-2 h-3 w-3 rounded-full border-2 border-accent bg-surface"
                  />
                  <ExperienceCard exp={exp} isGenZ={isGenZ} />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
