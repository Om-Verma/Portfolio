'use client';

import { useTheme } from '@/context/ThemeContext';
import ScrollReveal from './ScrollReveal';
import StableSwap from './StableSwap';

export default function About() {
  const { isGenZ } = useTheme();

  return (
    <section id="about" className="py-24 px-6" style={{ backgroundColor: 'var(--about-bg)' }}>
      <div className="mx-auto max-w-3xl">
        <ScrollReveal>
          <h2 className="text-3xl sm:text-4xl font-bold font-display tracking-tight mb-2">
            {isGenZ ? 'who am i tho?' : 'About'}
            <span className="text-accent">.</span>
          </h2>
          <div className="h-1 w-12 bg-accent rounded-full mb-8" />
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <div className="card neo-bg-blue p-6 sm:p-8">
            <StableSwap
              minimal={
                <p className="text-muted leading-relaxed text-base sm:text-lg">
                  Technology professional and engineering graduate from NIT Calicut,
                  with experience in AI/LLM integration and Identity &amp; Access Management (IAM).
                  Skilled at applying large language models to streamline processes — from
                  automating white-box testing to building proof-of-concept solutions with LangChain.
                </p>
              }
              bold={
                <p className="text-muted leading-relaxed text-base sm:text-lg">
                  engineering grad from NIT Calicut turned AI-powered identity
                  solutions builder — because why not? i work with{' '}
                  <span className="font-semibold text-on-surface">
                    PingOne, PingAM &amp; PingIDM
                  </span>{' '}
                  for IAM, slap{' '}
                  <span className="font-semibold text-on-surface">LangChain &amp; GPT-4</span>{' '}
                  into enterprise workflows, and automate everything that moves. currently
                  vibing at Accenture, Bangalore.
                </p>
              }
            />
          </div>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            {[
              { value: 'NIT', label: 'Calicut' },
              { value: '8.19', label: 'CGPA' },
              { value: 'IAM', label: 'Specialist' },
              { value: 'AI/LLM', label: 'Integrator' },
            ].map((stat, i) => (
              <div
                key={stat.label}
                className={`card p-4 ${
                  ['neo-bg-pink', 'neo-bg-yellow', 'neo-bg-lime', 'neo-bg-purple'][i]
                }`}
              >
                <p className="text-2xl font-bold font-display">{stat.value}</p>
                <p className="text-xs text-muted mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
