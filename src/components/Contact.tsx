'use client';

import { useTheme } from '@/context/ThemeContext';
import ScrollReveal from './ScrollReveal';
import StableSwap from './StableSwap';

const socials = [
  {
    label: 'Email',
    href: 'mailto:omverma0508@gmail.com',
    display: 'omverma0508@gmail.com',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/om-verma-a27089206/',
    display: 'linkedin.com/in/om-verma-a27089206',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/om-verma',
    display: 'github.com/om-verma',
  },
];

export default function Contact() {
  const { isGenZ } = useTheme();

  return (
    <section id="contact" className="py-24 px-6 bg-surface-alt">
      <div className="mx-auto max-w-3xl text-center">
        <ScrollReveal>
          <h2 className="text-3xl sm:text-4xl font-bold font-display tracking-tight mb-2">
            {isGenZ ? "let's connect" : 'Get in Touch'}
            <span className="text-accent">.</span>
          </h2>
          <div className="h-1 w-12 bg-accent rounded-full mb-8 mx-auto" />
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <div className="max-w-md mx-auto mb-10">
            <StableSwap
              minimal={
                <p className="text-muted leading-relaxed">
                  Interested in collaborating or have a question? Feel free to reach out through any of the channels below.
                </p>
              }
              bold={
                <p className="text-muted leading-relaxed">
                  slide into my inbox or hit me up anywhere below. i don&apos;t bite (usually).
                </p>
              }
            />
          </div>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="card neo-bg-yellow w-full sm:w-auto px-6 py-4 text-center
                           hover:scale-105 active:scale-95 transition-transform duration-150"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-muted">
                  {s.label}
                </p>
                <p className="text-sm font-medium mt-1 text-on-surface">{s.display}</p>
              </a>
            ))}
          </div>
        </ScrollReveal>

        {/* ── Footer ── */}
        <div className="mt-24 pt-8 border-t border-outline">
          <p className="text-xs text-muted">
            &copy; {new Date().getFullYear()} Om Verma.{' '}
            {isGenZ ? 'Made with chaos and caffeine.' : 'Built with Next.js & Tailwind CSS.'}
          </p>
        </div>
      </div>
    </section>
  );
}
