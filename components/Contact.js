'use client';

export default function Contact() {
  return (
    <section id="contact" className="py-28 px-6 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-28 bg-gradient-to-b from-transparent to-border" />

      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 700px 500px at 50% 50%, rgba(0,212,170,0.04) 0%, transparent 70%)' }}
      />

      <div className="max-w-4xl mx-auto text-center relative">
        <p className="section-label mb-4">05 // contact</p>
        <h2
          className="font-display text-4xl md:text-6xl font-bold text-text mb-6"
          style={{ letterSpacing: '-0.02em' }}
        >
          Let's build something<br />
          <span style={{ color: 'var(--accent)' }}>worth testing</span>
        </h2>

        <p className="text-text-dim text-lg max-w-xl mx-auto mb-12 leading-relaxed">
          I'm actively exploring SDET and automation engineering roles. If you're building 
          reliable systems and need someone who cares deeply about quality — let's talk.
        </p>

        {/* Contact cards */}
        <div className="grid md:grid-cols-3 gap-4 mb-12">
          {[
            {
              label: 'email',
              value: 'mohammadrimthiyaz@gmail.com',
              href: 'mailto:mohammadrimthiyaz@gmail.com',
              icon: (
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              ),
            },
            {
              label: 'linkedin',
              value: 'imthiyaz-r-mohammad',
              href: 'https://www.linkedin.com/in/imthiyaz-r-mohammad-145b82267',
              icon: (
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              ),
            },
            {
              label: 'phone',
              value: '+91 9000200946',
              href: 'tel:+919000200946',
              icon: (
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.29 10a19.79 19.79 0 01-3-8.63A2 2 0 012.23 1.27h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 9a16 16 0 006.29 6.29l1.1-1.1a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0121.99 16.92z" />
                </svg>
              ),
            },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.href.startsWith('http') ? '_blank' : undefined}
              rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="stat-card p-5 flex flex-col items-center gap-3 group"
            >
              <span className="text-accent group-hover:scale-110 transition-transform duration-200">
                {item.icon}
              </span>
              <div>
                <div className="font-mono text-xs text-muted mb-1">{item.label}</div>
                <div className="text-text-dim text-sm group-hover:text-accent transition-colors duration-200 break-all">
                  {item.value}
                </div>
              </div>
            </a>
          ))}
        </div>

        <a href="mailto:mohammadrimthiyaz@gmail.com" className="btn-primary text-base">
          Start a Conversation →
        </a>
      </div>
    </section>
  );
}
