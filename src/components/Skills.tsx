'use client';

import { useTheme } from '@/context/ThemeContext';
import ScrollReveal from './ScrollReveal';

const skillGroups = [
  {
    title: 'Languages',
    neoColor: 'neo-bg-orange',
    chipColor: '#ffedd5',
    skills: ['C++', 'Python', 'Java', 'SQL'],
  },
  {
    title: 'AI / ML',
    neoColor: 'neo-bg-purple',
    chipColor: '#f3e8ff',
    skills: ['LangChain', 'LLM Integration', 'Prompt Engineering', 'Claude Opus', 'GPT', 'Windsurf'],
  },
  {
    title: 'IAM & Cloud',
    neoColor: 'neo-bg-blue',
    chipColor: '#7fdbff',
    skills: ['PingAM', 'PingIDM', 'PingOne Identity Cloud', 'PlainID', 'Azure', 'Render'],
  },
  {
    title: 'Other',
    neoColor: 'neo-bg-lime',
    chipColor: '#ecfccb',
    skills: ['Power BI', 'Data Structures', 'Algorithms', 'Low-Level Design'],
  },
];

export default function Skills() {
  const { isGenZ } = useTheme();

  return (
    <section id="skills" className="py-24 px-6 bg-surface-alt">
      <div className="mx-auto max-w-3xl">
        <ScrollReveal>
          <h2 className="text-3xl sm:text-4xl font-bold font-display tracking-tight mb-2">
            {isGenZ ? 'my toolkit' : 'Skills'}
            <span className="text-accent">.</span>
          </h2>
          <div className="h-1 w-12 bg-accent rounded-full mb-12" />
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 gap-6">
          {skillGroups.map((group, i) => (
            <ScrollReveal key={group.title} delay={i * 100}>
              <div className={`card ${group.neoColor} p-6 h-full`}>
                <h3 className="text-sm font-bold uppercase tracking-wider text-muted mb-4">
                  {group.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="neo-chip inline-block rounded-full px-3 py-1 text-sm
                                 bg-surface text-on-surface border border-outline"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
