'use client';

const experiences = [
  {
    role: 'SDET I',
    company: 'Tata 1mg',
    period: 'Jul 2025 – Present',
    location: 'Bangalore',
    highlights: [
      'Validate retail audit workflows covering 100% inventory through automated functional, API, and regression testing.',
      'Drove pushback rate on high-moving SKU audits from ~2% to near-zero through systematic edge-case coverage.',
      'Increased test coverage by 30%+ across SCM audit modules, enabling faster release cycles.',
      'Defect reporting with 95%+ reproduction accuracy via JIRA, cutting UAT turnaround by 20%.',
      'Designed Playwright automation framework (audit-automation) with parent-child architecture covering 15 re-audit test cases across API, UI, and integrated layers.',
    ],
    stack: ['Playwright', 'Java', 'Selenium', 'SQL', 'JIRA', 'Postman'],
  },
  {
    role: 'SDET Trainee',
    company: 'QSpiders',
    period: 'Sep 2024 – Jun 2025',
    location: 'Bangalore',
    highlights: [
      'Achieved 90%+ script reusability by implementing Page Object Model and modular design patterns.',
      'Reduced manual testing effort by 40% through building comprehensive automated regression suites.',
      'Eliminated flaky test incidents (0 failures) after stabilizing test cases on Jenkins CI pipeline.',
      'Improved API testing efficiency by 25% using Postman collections with reusable assertions.',
    ],
    stack: ['Java', 'Selenium', 'TestNG', 'Jenkins', 'Maven', 'Postman'],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-28 px-6 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-28 bg-gradient-to-b from-transparent to-border" />

      <div className="max-w-4xl mx-auto">
        <div className="mb-16">
          <p className="section-label mb-4">03 // experience</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-text" style={{ letterSpacing: '-0.02em' }}>
            Where I've<br />
            <span style={{ color: 'var(--accent)' }}>shipped quality</span>
          </h2>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div
            className="absolute left-4 top-0 bottom-0 w-px hidden md:block"
            style={{ background: 'linear-gradient(to bottom, var(--accent), transparent)' }}
          />

          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <div key={exp.company} className="md:pl-14 relative">
                {/* Timeline dot */}
                <div className="timeline-dot absolute left-0 top-1 hidden md:block" />

                <div className="stat-card p-6 md:p-8">
                  {/* Header */}
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-4">
                    <div>
                      <h3 className="font-display text-xl font-bold text-text">{exp.role}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-accent font-medium">{exp.company}</span>
                        <span className="text-border">·</span>
                        <span className="text-text-dim text-sm">{exp.location}</span>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-muted bg-surface border border-border px-3 py-1 rounded self-start">
                      {exp.period}
                    </span>
                  </div>

                  {/* Highlights */}
                  <ul className="space-y-3 mb-5">
                    {exp.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-3">
                        <span className="text-accent font-mono text-xs mt-0.5 flex-shrink-0">▸</span>
                        <span className="text-text-dim text-sm leading-relaxed">{h}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Stack */}
                  <div className="flex flex-wrap gap-2">
                    {exp.stack.map((s) => (
                      <span key={s} className="skill-pill">{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            {/* Education */}
            <div className="md:pl-14 relative">
              <div
                className="absolute left-0 top-1 w-2.5 h-2.5 rounded-full border-2 hidden md:block"
                style={{ borderColor: 'var(--accent)', background: 'var(--bg)' }}
              />
              <div className="stat-card p-6">
                <p className="font-mono text-xs text-muted mb-3">education</p>
                <div className="space-y-3">
                  <div>
                    <div className="text-text font-medium">B.Tech – Electrical & Electronics Engineering</div>
                    <div className="text-text-dim text-sm">Seshadri Rao Gudlavalleru Engineering College · CGPA: 8.61</div>
                    <div className="font-mono text-xs text-muted">Dec 2021 – Jul 2024</div>
                  </div>
                  <div className="border-t border-border pt-3">
                    <div className="text-text font-medium">Diploma – Electrical & Electronics Engineering</div>
                    <div className="text-text-dim text-sm">A.A.N.M & V.V.R.S.R Polytechnic · CGPA: 9.82</div>
                    <div className="font-mono text-xs text-muted">May 2018 – Oct 2021</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
