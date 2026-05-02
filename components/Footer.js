'use client';

export default function Footer() {
  return (
    <footer className="border-t py-8 px-6" style={{ borderColor: 'var(--border)' }}>
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="font-mono text-xs text-muted">
          © 2025 Imthiyaz Mohammad · Built with Next.js
        </span>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          <span className="font-mono text-xs text-muted">open to opportunities</span>
        </div>
      </div>
    </footer>
  );
}
