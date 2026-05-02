'use client';
import { useEffect, useState } from 'react';

const roles = ['SDET', 'Automation Engineer', 'API Test Architect', 'Quality Engineer'];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIdx];
    let timeout;

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2200);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 45);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setRoleIdx((i) => (i + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIdx]);

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 800px 600px at 50% 40%, rgba(0,212,170,0.06) 0%, transparent 70%)',
        }}
      />

      {/* Corner accents */}
      <div className="absolute top-24 left-6 font-mono text-xs text-muted opacity-40 hidden lg:block">
        <div>// quality_engineer.init()</div>
        <div className="mt-1">// version: 1.5yrs_exp</div>
      </div>
      <div className="absolute top-24 right-6 font-mono text-xs text-muted opacity-40 hidden lg:block text-right">
        <div>status: <span className="text-accent">active</span></div>
        <div className="mt-1">location: bangalore.in</div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 mb-8 opacity-0 animate-fade-up"
          style={{ animationFillMode: 'forwards' }}
        >
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse-accent" />
          <span className="code-tag">Available for opportunities</span>
        </div>

        {/* Name */}
        <h1
          className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-text mb-4 opacity-0 animate-fade-up delay-100"
          style={{ animationFillMode: 'forwards', letterSpacing: '-0.02em' }}
        >
          Imthiyaz
          <br />
          <span style={{ color: 'var(--accent)' }}>Mohammad</span>
        </h1>

        {/* Typewriter */}
        <div
          className="font-mono text-xl md:text-2xl text-text-dim mb-6 h-8 flex items-center justify-center gap-1 opacity-0 animate-fade-up delay-200"
          style={{ animationFillMode: 'forwards' }}
        >
          <span className="text-accent">$</span>
          <span className="ml-2">{displayed}</span>
          <span className="text-accent animate-blink">▋</span>
        </div>

        {/* Tagline */}
        <p
          className="text-lg md:text-xl text-text-dim max-w-2xl mx-auto leading-relaxed mb-10 opacity-0 animate-fade-up delay-300"
          style={{ animationFillMode: 'forwards' }}
        >
          I break systems so your users don't have to. Building resilient test automation for 
          retail SCM at{' '}
          <span className="text-text font-medium">Tata 1mg</span> — catching defects before they 
          catch your customers.
        </p>

        {/* CTAs */}
        <div
          className="flex flex-wrap items-center justify-center gap-4 mb-16 opacity-0 animate-fade-up delay-400"
          style={{ animationFillMode: 'forwards' }}
        >
          <a href="#projects" className="btn-primary">View My Work</a>
          <a href="#contact" className="btn-outline">Let's Connect</a>
        </div>

        {/* Stats row */}
        <div
          className="grid grid-cols-3 gap-4 max-w-lg mx-auto opacity-0 animate-fade-up delay-500"
          style={{ animationFillMode: 'forwards' }}
        >
          {[
            { value: '30%+', label: 'Test Coverage Increase' },
            { value: '40%', label: 'Manual Effort Reduced' },
            { value: '95%+', label: 'Defect Reproducibility' },
          ].map((stat) => (
            <div key={stat.label} className="stat-card p-4 text-center">
              <div className="font-display text-2xl font-bold text-accent">{stat.value}</div>
              <div className="font-mono text-xs text-text-dim mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <span className="font-mono text-xs text-muted">scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-accent to-transparent" />
      </div>
    </section>
  );
}
