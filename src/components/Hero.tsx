'use client';

import { useTheme } from '@/context/ThemeContext';
import ScrollReveal from './ScrollReveal';
import StableSwap from './StableSwap';

export default function Hero() {
  const { isGenZ } = useTheme();

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 pt-16 overflow-hidden">
      {/* subtle grid background */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(var(--on-surface) 1px, transparent 1px), linear-gradient(90deg, var(--on-surface) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative max-w-3xl text-center">
        <ScrollReveal>
          <p className="text-sm font-medium tracking-widest uppercase text-muted mb-4">
            {isGenZ ? "what's up, i'm" : 'Hello, I am'}
          </p>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <h1 className="text-6xl sm:text-7xl md:text-8xl font-black tracking-tight font-display leading-[0.95]">
            OM
            <br />
            VERMA
            <span className="text-accent">.</span>
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <div className="mt-6 max-w-xl mx-auto">
            <StableSwap
              minimal={
                <p className="text-lg sm:text-xl text-muted leading-relaxed">
                  Technology professional specializing in AI/LLM integration and Identity &amp; Access Management for enterprise workflows.
                </p>
              }
              bold={
                <p className="text-lg sm:text-xl text-muted leading-relaxed">
                  building AI-powered identity stuff @ Accenture. i make machines do the boring work so humans can vibe.
                </p>
              }
            />
          </div>
        </ScrollReveal>

        <ScrollReveal delay={300}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#experience"
              className="card px-6 py-3 text-sm font-semibold bg-on-surface text-surface
                         hover:scale-105 active:scale-95 transition-transform duration-150"
              style={{
                backgroundColor: isGenZ ? 'var(--accent)' : 'var(--on-surface)',
                color: 'var(--surface)',
              }}
            >
              {isGenZ ? 'see what i do' : 'View My Work'}
            </a>
            <a
              href="#contact"
              className="card px-6 py-3 text-sm font-semibold text-on-surface
                         hover:scale-105 active:scale-95 transition-transform duration-150"
            >
              {isGenZ ? 'hit me up' : 'Get in Touch'}
            </a>
            <a
              href="/Om_Verma_Resume.docx"
              download
              className="text-sm font-medium text-muted underline underline-offset-4
                         hover:text-on-surface transition-colors duration-200"
            >
              {isGenZ ? 'grab my resume' : 'Download Resume'}
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
