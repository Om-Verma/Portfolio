'use client';

import { useTheme } from '@/context/ThemeContext';
import ScrollReveal from './ScrollReveal';

const certs = [
  {
    title: 'PingOne Advanced Identity Cloud: Access Management — Enhancing Intelligent Access',
    issuer: 'Ping Identity',
    date: 'Mar 2026',
    neoColor: 'neo-bg-pink',
    link: 'https://www.credly.com/badges/de25a8f5-3f0e-4a1f-8ea4-3050ed3c5943/linked_in_profile',
  },
  {
    title: 'PingAM Learner',
    issuer: 'Ping Identity',
    date: 'Jan 2026',
    neoColor: 'neo-bg-yellow',
    link: 'https://www.credly.com/badges/8a0421e1-c738-46bd-b42c-1d5fe8b09625/linked_in_profile',
  },
  {
    title: 'PingIDM Product Knowledge',
    issuer: 'Ping Identity',
    date: 'Jan 2026',
    neoColor: 'neo-bg-orange',
    link: 'https://www.credly.com/badges/05aed0b9-34c1-4cdb-8cd4-eab7da8ce7ab/linked_in_profile',
  },
  {
    title: 'IAM Fundamentals Foundation',
    issuer: 'Ping Identity',
    date: 'Jan 2026',
    neoColor: 'neo-bg-blue',
    link: 'https://www.credly.com/badges/6410f885-ebbf-49c3-b84f-2bce9cc58261/linked_in_profile',
  },
  {
    title: 'Identity and Access Management (IAM)',
    issuer: 'Skillsoft',
    date: 'Jan 2026',
    neoColor: 'neo-bg-purple',
    link: 'https://skillsoft.digitalbadges.skillsoft.com/c45d118b-d7a1-47c3-b500-6cbdf30a7480',
  },
  {
    title: 'Integrated Risk and Compliance Services for ATCI Stream',
    issuer: 'Udacity',
    date: '2025',
    neoColor: 'neo-bg-lime',
    link: 'https://www.udacity.com/certificate/e/e4db784e-bf62-11f0-adee-3b38a723dac5',
  },
  {
    title: 'Primer App Dev Essentials for ATCI',
    issuer: 'Udacity',
    date: '2025',
    neoColor: 'neo-bg-orange',
    link: 'https://www.udacity.com/certificate/e/d57f1354-739c-11f0-8a20-5f981efeabcc',
  },
  {
    title: 'Programming with Python Fluency',
    issuer: 'Udacity',
    date: '2025',
    neoColor: 'neo-bg-pink',
    link: 'https://www.udacity.com/certificate/e/e94336a2-768c-11f0-bcb6-53e0046138aa',
  },
  {
    title: 'Azure Applications for ATCI',
    issuer: 'Udacity',
    date: '2025',
    neoColor: 'neo-bg-blue',
    link: 'https://www.udacity.com/certificate/e/15a2daf4-768d-11f0-9004-0b7cc05dc3be',
  },
  {
    title: 'Data Modeling Fluency',
    issuer: 'Udacity',
    date: '2025',
    neoColor: 'neo-bg-lime',
    link: 'https://www.udacity.com/certificate/e/d1ba414e-739c-11f0-9e3b-d3a762d253ac',
  },
  {
    title: 'SQL Fluency',
    issuer: 'Udacity',
    date: '2025',
    neoColor: 'neo-bg-purple',
    link: 'https://www.udacity.com/certificate/e/d38a65c6-739c-11f0-b078-77bf76c6a97f',
  },
  {
    title: 'Data Structures in C++ (Excellence) | Introduction to C++ (Excellence)',
    issuer: 'Coding Ninjas',
    date: '',
    neoColor: 'neo-bg-yellow',
    link: '',
  },
];

export default function Certifications() {
  const { isGenZ } = useTheme();

  return (
    <section id="certifications" className="py-24 px-6 bg-surface">
      <div className="mx-auto max-w-3xl">
        <ScrollReveal>
          <h2 className="text-3xl sm:text-4xl font-bold font-display tracking-tight mb-2">
            {isGenZ ? 'proof i know stuff' : 'Certifications'}
            <span className="text-accent">.</span>
          </h2>
          <div className="h-1 w-12 bg-accent rounded-full mb-12" />
        </ScrollReveal>

        <div className="space-y-4">
          {certs.map((cert, i) => {
            const Wrapper = cert.link ? 'a' : 'div';
            const linkProps = cert.link
              ? { href: cert.link, target: '_blank' as const, rel: 'noopener noreferrer' }
              : {};
            return (
              <ScrollReveal key={i} delay={i * 80}>
                <Wrapper
                  {...linkProps}
                  className={`card ${cert.neoColor} p-5 flex items-start justify-between gap-4 ${
                    cert.link ? 'hover:scale-[1.02] active:scale-[0.98] transition-transform duration-150 cursor-pointer' : ''
                  }`}
                >
                  <div>
                    <h3 className="text-sm font-semibold leading-snug">
                      {cert.title}
                      {cert.link && (
                        <span className="inline-block ml-1.5 text-accent text-xs">&#8599;</span>
                      )}
                    </h3>
                    <p className="text-xs text-muted mt-1">{cert.issuer}</p>
                  </div>
                  {cert.date && (
                    <span className="neo-chip shrink-0 rounded-full bg-surface border border-outline px-2.5 py-0.5 text-xs font-medium text-muted">
                      {cert.date}
                    </span>
                  )}
                </Wrapper>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
