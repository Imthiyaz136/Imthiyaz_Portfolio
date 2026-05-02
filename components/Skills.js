'use client';

const skillGroups = [
  {
    label: 'automation_frameworks',
    icon: '⚙',
    skills: ['Playwright', 'Selenium WebDriver', 'TestNG', 'Page Object Model', 'Hybrid Framework', 'Data-Driven Framework'],
  },
  {
    label: 'languages',
    icon: '</>',
    skills: ['Java', 'JavaScript', 'Python', 'SQL', 'HTML', 'CSS'],
  },
  {
    label: 'api_&_integration',
    icon: '⇄',
    skills: ['Postman', 'REST API Testing', 'API Automation', 'Contract Testing', 'Assertion Libraries'],
  },
  {
    label: 'ci_cd_&_devops',
    icon: '↻',
    skills: ['Jenkins', 'GitHub Actions', 'Git', 'Maven', 'npm', 'CI/CD Pipelines'],
  },
  {
    label: 'test_methodology',
    icon: '✓',
    skills: ['Functional Testing', 'Regression Testing', 'Smoke Testing', 'UAT', 'Exploratory Testing', 'Integration Testing', 'E2E Testing'],
  },
  {
    label: 'tools_&_platforms',
    icon: '◈',
    skills: ['JIRA', 'Eclipse IDE', 'MySQL', 'Playwright Reporter', 'Allure'],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-28 px-6 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-28 bg-gradient-to-b from-transparent to-border" />

      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <p className="section-label mb-4">04 // skills</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-text" style={{ letterSpacing: '-0.02em' }}>
            The toolkit that<br />
            <span style={{ color: 'var(--accent)' }}>makes it work</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {skillGroups.map((group) => (
            <div key={group.label} className="stat-card p-5">
              <div className="flex items-center gap-3 mb-4">
                <span className="font-mono text-accent text-lg">{group.icon}</span>
                <span className="font-mono text-xs text-muted">{group.label}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill} className="skill-pill">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Proficiency visual */}
        <div className="mt-10 stat-card p-6">
          <p className="font-mono text-xs text-muted mb-6">proficiency_levels</p>
          <div className="space-y-4">
            {[
              { name: 'API & Functional Testing', pct: 92 },
              { name: 'Selenium / Java Automation', pct: 85 },
              { name: 'Playwright / JavaScript', pct: 78 },
              { name: 'SQL & Data Validation', pct: 75 },
              { name: 'CI/CD (Jenkins, GitHub Actions)', pct: 68 },
            ].map((item) => (
              <div key={item.name}>
                <div className="flex justify-between mb-1">
                  <span className="font-mono text-xs text-text-dim">{item.name}</span>
                  <span className="font-mono text-xs text-accent">{item.pct}%</span>
                </div>
                <div className="h-1 rounded-full" style={{ background: 'var(--border)' }}>
                  <div
                    className="h-1 rounded-full transition-all duration-1000"
                    style={{
                      width: `${item.pct}%`,
                      background: 'linear-gradient(90deg, var(--accent-dim), var(--accent))',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
