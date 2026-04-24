'use client';

import { useState } from 'react';
import { useTheme } from '@/context/ThemeContext';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const { intensity, setIntensity, snapIntensity } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav
      className="fixed top-0 inset-x-0 z-50 border-b border-outline backdrop-blur-md"
      style={{ backgroundColor: 'color-mix(in srgb, var(--surface) 85%, transparent)' }}
    >
      <div className="mx-auto max-w-5xl flex items-center justify-between px-6 h-16">
        {/* ── Logo ── */}
        <a href="#" className="text-xl font-bold tracking-tight font-display text-on-surface">
          OM<span className="text-accent">.</span>
        </a>

        {/* ── Desktop links ── */}
        <ul className="hidden md:flex items-center gap-8 text-sm font-medium">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-muted hover:text-on-surface transition-colors duration-200"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          {/* ── Intensity slider ── */}
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-semibold tracking-wide text-muted uppercase select-none">
              BW
            </span>
            <div className="relative">
              <input
                type="range"
                min="0"
                max="100"
                value={intensity}
                onChange={(e) => setIntensity(Number(e.target.value))}
                onPointerUp={snapIntensity}
                onTouchEnd={snapIntensity}
                className="theme-slider w-20 sm:w-28"
              />
              {/* snap-point tick at 50% */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-0.5 h-2.5 rounded-full pointer-events-none"
                   style={{ backgroundColor: 'var(--muted)', opacity: 0.35 }}
              />
            </div>
            <span className="text-[10px] font-semibold tracking-wide text-muted uppercase select-none">
              Bold
            </span>
          </div>

          {/* ── Mobile hamburger ── */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-1"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span
              className={`block h-0.5 w-5 bg-on-surface transition-transform duration-200 ${
                mobileOpen ? 'rotate-45 translate-y-2' : ''
              }`}
            />
            <span
              className={`block h-0.5 w-5 bg-on-surface transition-opacity duration-200 ${
                mobileOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block h-0.5 w-5 bg-on-surface transition-transform duration-200 ${
                mobileOpen ? '-rotate-45 -translate-y-2' : ''
              }`}
            />
          </button>
        </div>
      </div>

      {/* ── Mobile menu ── */}
      {mobileOpen && (
        <div className="md:hidden border-t border-outline bg-surface px-6 py-4 space-y-4">
          <ul className="space-y-3 text-sm font-medium">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block text-muted hover:text-on-surface transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          {/* slider in mobile menu too */}
          <div className="flex items-center gap-2 pt-2 border-t border-outline">
            <span className="text-[10px] font-semibold text-muted uppercase">BW</span>
            <input
              type="range"
              min="0"
              max="100"
              value={intensity}
              onChange={(e) => setIntensity(Number(e.target.value))}
              onPointerUp={snapIntensity}
              onTouchEnd={snapIntensity}
              className="theme-slider flex-1"
            />
            <span className="text-[10px] font-semibold text-muted uppercase">Bold</span>
          </div>
        </div>
      )}
    </nav>
  );
}
