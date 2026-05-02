'use client';

export default function About() {
  return (
    <section id="about" className="py-28 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div>
            <p className="section-label mb-4">01 // about</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-text mb-6" style={{ letterSpacing: '-0.02em' }}>
              Wired for quality,<br />
              <span style={{ color: 'var(--accent)' }}>built for scale</span>
            </h2>
            <div className="space-y-4 text-text-dim leading-relaxed">
              <p>
                I'm an SDET at <span className="text-text font-medium">Tata 1mg</span>, where I design 
                and maintain automated test systems for high-stakes retail supply chain workflows. 
                My work directly impacts inventory accuracy across thousands of SKUs and 
                hundreds of retail stores.
              </p>
              <p>
                I specialize in end-to-end automation — from API contract testing to UI regression 
                suites to integrated E2E flows. I recently built a Playwright automation framework 
                for the audit domain, covering Wall-to-Wall audit, re-audit, and SKU-level 
                discrepancy workflows.
              </p>
              <p>
                My engineering background (B.Tech EEE) gives me a systems-thinking edge: I don't 
                just write tests, I reason about failure modes, edge cases, and test architecture.
              </p>
            </div>

            {/* Quick facts */}
            <div className="mt-8 grid grid-cols-2 gap-3">
              {[
                { key: 'current_role', value: 'SDET @ Tata 1mg' },
                { key: 'location', value: 'Bangalore, IN' },
                { key: 'domain', value: 'Retail SCM / Audit' },
                { key: 'primary_stack', value: 'Java · Playwright · SQL' },
              ].map((fact) => (
                <div key={fact.key} className="stat-card p-3">
                  <div className="font-mono text-xs text-muted mb-1">{fact.key}</div>
                  <div className="font-mono text-xs text-accent">{fact.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Visual terminal card */}
          <div className="relative">
            {/* Glow */}
            <div
              className="absolute inset-0 rounded-xl pointer-events-none"
              style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(0,212,170,0.08) 0%, transparent 70%)' }}
            />

            <div
              className="rounded-xl border overflow-hidden"
              style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}
            >
              {/* Terminal bar */}
              <div
                className="flex items-center gap-2 px-4 py-3 border-b"
                style={{ borderColor: 'var(--border)', background: 'rgba(0,0,0,0.3)' }}
              >
                <span className="w-3 h-3 rounded-full bg-red-500 opacity-70" />
                <span className="w-3 h-3 rounded-full bg-yellow-500 opacity-70" />
                <span className="w-3 h-3 rounded-full bg-green-500 opacity-70" />
                <span className="font-mono text-xs text-muted ml-2">imthiyaz.profile.json</span>
              </div>

              {/* Content */}
              <div className="p-6 font-mono text-sm space-y-2">
                <div><span className="text-text-dim">{'{'}</span></div>
                {[
                  { k: '"name"', v: '"Imthiyaz R Mohammad"' },
                  { k: '"role"', v: '"SDET I"' },
                  { k: '"company"', v: '"Tata 1mg"' },
                  { k: '"exp"', v: '"1.5+ years"' },
                  { k: '"automation"', v: '["Playwright", "Selenium", "TestNG"]' },
                  { k: '"languages"', v: '["Java", "Python", "SQL"]' },
                  { k: '"domain"', v: '"Retail SCM & Audit"' },
                  { k: '"open_to"', v: '"new opportunities"' },
                ].map((item) => (
                  <div key={item.k} className="pl-4">
                    <span className="text-accent">{item.k}</span>
                    <span className="text-text-dim">: </span>
                    <span className="text-text">{item.v}</span>
                    <span className="text-text-dim">,</span>
                  </div>
                ))}
                <div><span className="text-text-dim">{'}'}</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
