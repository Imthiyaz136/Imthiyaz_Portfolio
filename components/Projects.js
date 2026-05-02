'use client';

const projects = [
  {
    id: '01',
    name: 'Wall-to-Wall Audit Automation',
    tag: 'Featured · Playwright · JavaScript',
    status: 'Production',
    desc: 'End-to-end automated test suite for Tata 1mg\'s Wall-to-Wall audit platform — a location-based, blind SKU scanning system rolled out pan-India across 150+ retail stores.',
    impact: [
      '100% location-level audit completeness validated',
      '~20% audit efficiency improvement verified via E2E flows',
      'Covered CSV-based bulk location assignment, real-time scan validation, and post-audit summary flows',
    ],
    stack: ['Playwright', 'JavaScript', 'Node.js', 'API Testing', 'POM'],
    type: 'work',
  },
  {
    id: '02',
    name: 'Re-Audit Automation Framework',
    tag: 'Featured · Playwright · Parent-Child Architecture',
    status: 'Active',
    desc: 'Designed a scalable child repository (audit-automation) on top of the playwright-automation-core platform, implementing a 15-test suite across API, UI, and integrated layers for the re-audit domain.',
    impact: [
      '15 automated tests: RA-01 through RA-15',
      'API layer: queue management, task creation, trigger validation',
      'Integrated layer: hybrid API + UI E2E flows',
    ],
    stack: ['Playwright', 'JavaScript', 'Fixtures', 'POM', 'CI/CD'],
    type: 'work',
  },
  {
    id: '03',
    name: 'SCM Audit Test Coverage Initiative',
    tag: 'Java · Selenium · TestNG',
    status: 'Completed',
    desc: 'Built a comprehensive regression suite covering SKU prioritization logic, vendor dashboards, bulk approval flows, deviation workflows, and cross-system navigation in the retail SCM audit system.',
    impact: [
      '30%+ test coverage increase across SCM audit modules',
      '35% reduction in audit closure time via early defect detection',
      '99% accuracy in missing/excess/damaged SKU detection validated',
    ],
    stack: ['Java', 'Selenium', 'TestNG', 'JIRA', 'Postman'],
    type: 'work',
  },
  {
    id: '04',
    name: 'Crate Tracking Validation — ODIN',
    tag: 'API Testing · Integration · Regression',
    status: 'Completed',
    desc: 'Validated end-to-end crate inwarding and tracking flows replacing carton boxes for warehouse-to-store movement. Regression suite covered FC-to-retail consignment tracking, mandatory crate linking, and reusable box flows.',
    impact: [
      'Validated ₹8L/month savings in packaging costs across ~150 stores',
      'Regression coverage for mandatory crate/reusable box linking',
      'Scalable to 500 stores (projected ₹15-16L/month savings)',
    ],
    stack: ['API Testing', 'Postman', 'SQL', 'Regression', 'Integration'],
    type: 'work',
  },
];

function StatusBadge({ status }) {
  const colors = {
    Production: { bg: 'rgba(0,212,170,0.12)', border: 'rgba(0,212,170,0.3)', text: '#00d4aa' },
    Active: { bg: 'rgba(59,130,246,0.12)', border: 'rgba(59,130,246,0.3)', text: '#60a5fa' },
    Completed: { bg: 'rgba(148,163,184,0.1)', border: 'rgba(148,163,184,0.2)', text: '#94a3b8' },
  };
  const c = colors[status] || colors.Completed;
  return (
    <span
      className="font-mono text-xs px-2 py-1 rounded"
      style={{ background: c.bg, border: `1px solid ${c.border}`, color: c.text }}
    >
      ● {status}
    </span>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-28 px-6 relative">
      {/* Subtle divider */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-28 bg-gradient-to-b from-transparent to-border" />

      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <p className="section-label mb-4">02 // featured work</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-text" style={{ letterSpacing: '-0.02em' }}>
            Systems tested,<br />
            <span style={{ color: 'var(--accent)' }}>quality shipped</span>
          </h2>
        </div>

        <div className="space-y-6">
          {projects.map((proj, i) => (
            <div
              key={proj.id}
              className="group stat-card p-6 md:p-8 cursor-default"
            >
              <div className="flex flex-col md:flex-row md:items-start gap-6">
                {/* Number */}
                <div
                  className="font-display text-5xl font-bold flex-shrink-0 transition-colors duration-300"
                  style={{ color: 'rgba(0,212,170,0.15)' }}
                >
                  {proj.id}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <h3 className="font-display text-xl font-bold text-text group-hover:text-accent transition-colors duration-300">
                      {proj.name}
                    </h3>
                    <StatusBadge status={proj.status} />
                  </div>

                  <p className="font-mono text-xs text-muted mb-4">{proj.tag}</p>

                  <p className="text-text-dim leading-relaxed mb-5">{proj.desc}</p>

                  {/* Impact list */}
                  <div className="space-y-2 mb-5">
                    {proj.impact.map((item) => (
                      <div key={item} className="flex items-start gap-2">
                        <span className="text-accent mt-1 flex-shrink-0 font-mono text-xs">▸</span>
                        <span className="text-sm text-text-dim">{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* Stack */}
                  <div className="flex flex-wrap gap-2">
                    {proj.stack.map((s) => (
                      <span key={s} className="skill-pill">{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
